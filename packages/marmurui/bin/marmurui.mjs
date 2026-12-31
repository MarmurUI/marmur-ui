#!/usr/bin/env node
/* npx marmurui add button: copies Marmur components into a React project.
   No questions, so a coding agent can run it. Never overwrites a file it did not write or that was edited. */
import { spawnSync } from "node:child_process"
import { createHash } from "node:crypto"
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { dirname, join, posix, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { parseArgs } from "node:util"

const home = join(dirname(fileURLToPath(import.meta.url)), "..")
const read = (path) => readFileSync(path, "utf8").replace(/^\uFEFF/, "").replaceAll("\r\n", "\n")
const json = (path) => JSON.parse(read(path))
const slash = (path) => path.replaceAll("\\", "/")
const version = json(join(home, "package.json")).version
const list = json(join(home, "registry/index.json"))

class Stop extends Error {}
const stop = (text) => { throw new Stop(text) }

const help = `marmurui ${version}: Marmur UI components for React

  npx marmurui init                 Set up the styles (add does it by itself)
  npx marmurui add button input     Add components and everything they need
  npx marmurui add --all            Add every component
  npx marmurui list                 Show all components
  npx marmurui docs button          Print examples, props and keyboard keys

Options
  --path <folder>    Where components go, src/components by default
  --css <file>       The CSS file with @import "tailwindcss", found by itself
  --cwd <folder>     The project, the current folder by default
  --overwrite        Replace files that are already there
  --no-install       Do not install packages, print the command
  --dry-run          Show what would happen and change nothing

Needs React and Tailwind CSS 4. Docs: https://marmurui.com`

/* ---------- The project ---------- */
const skip = new Set(["node_modules", "dist", "build", "out", "coverage", "public"])
function cssFiles(dir, depth = 0) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith(".") || skip.has(e.name)) return []
    const path = join(dir, e.name)
    if (e.isDirectory()) return depth < 6 ? cssFiles(path, depth + 1) : []
    return e.name.endsWith(".css") ? [path] : []
  })
}
/* The whole line, with what may follow the address: layer(), source(), prefix() */
const tailwindImport = /^[ \t]*@import\s+(?:url\()?["']tailwindcss["'][^;\n]*;?/m

const setUpTailwind = (deps) => {
  const steps = deps.next
    ? `  npm install tailwindcss @tailwindcss/postcss
  postcss.config.mjs:  export default { plugins: { "@tailwindcss/postcss": {} } }
  app/globals.css:     @import "tailwindcss";`
    : `  npm install tailwindcss @tailwindcss/vite
  vite.config:    import tailwindcss from "@tailwindcss/vite" and add tailwindcss() to plugins
  src/index.css:  @import "tailwindcss";`
  return `${steps}\n\nThen run this command again. Guide: https://tailwindcss.com/docs/installation`
}

function readProject(cwd, options) {
  const file = join(cwd, "package.json")
  if (!existsSync(file)) stop(`There is no package.json in ${cwd}. Run this in the root of your project.`)
  const pkg = json(file), deps = { ...pkg.peerDependencies, ...pkg.devDependencies, ...pkg.dependencies }
  if (!deps.react) stop("Marmur UI needs React, and this project does not have it.\nStart one with: npm create vite@latest my-app -- --template react-ts")

  const settingsFile = join(cwd, "marmur.json")
  let settings = {}
  if (existsSync(settingsFile)) try { settings = json(settingsFile) } catch { stop("marmur.json is not valid JSON. Fix it, or delete it to start over.") }

  const base = existsSync(join(cwd, "src")) ? "src" : "."
  let css = options.css ?? settings.css
  if (css) {
    if (!existsSync(resolve(cwd, css))) stop(`There is no file ${css}. Pass the right one with --css.`)
    if (!tailwindImport.test(read(resolve(cwd, css)))) stop(`${css} has no @import "tailwindcss". Marmur UI needs Tailwind CSS 4 there.`)
  } else {
    const all = cssFiles(cwd), found = all.filter((path) => tailwindImport.test(read(path)))
    if (!found.length) stop(all.some((path) => /^\s*@tailwind /m.test(read(path)))
      ? "This project uses Tailwind CSS 3, and Marmur UI needs version 4.\nUpgrade with: npx @tailwindcss/upgrade"
      : `Marmur UI needs Tailwind CSS 4, and no CSS file here has @import "tailwindcss".\n\n${setUpTailwind(deps)}`)
    if (found.length > 1) stop(`Several CSS files import Tailwind. Pick one with --css:\n${found.map((path) => "  --css " + slash(relative(cwd, path))).join("\n")}`)
    css = relative(cwd, found[0])
  }
  css = slash(relative(cwd, resolve(cwd, css)))
  const major = +(deps.tailwindcss?.match(/\d+/)?.[0] ?? 4)
  if (major < 4) stop("This project uses Tailwind CSS 3, and Marmur UI needs version 4.\nUpgrade with: npx @tailwindcss/upgrade")

  const wanted = options.path && slash(relative(cwd, resolve(cwd, options.path))) || undefined
  if (wanted?.startsWith("..")) stop("--path must be a folder inside the project.")
  if (wanted && settings.components && wanted !== settings.components) stop(`Marmur components of this project are in ${settings.components}. To move them, move the files and change "components" in marmur.json.`)
  return {
    cwd, deps, css, settingsFile,
    components: settings.components ?? wanted ?? posix.join(base, "components"),
    styles: settings.styles ?? posix.join(base, "styles/marmur"),
    files: settings.files ?? {},
  }
}

function packageManager(cwd) {
  const locks = { "pnpm-lock.yaml": "pnpm", "yarn.lock": "yarn", "bun.lock": "bun", "bun.lockb": "bun", "package-lock.json": "npm" }
  for (let dir = cwd; ; dir = dirname(dir)) {
    for (const lock in locks) if (existsSync(join(dir, lock))) return locks[lock]
    if (dir === dirname(dir)) return process.env.npm_config_user_agent?.match(/^(pnpm|yarn|bun)/)?.[1] ?? "npm"
  }
}

/** "src/components" → "@/components", when the project has such an alias */
function importPath(project, file) {
  for (const name of ["tsconfig.json", "tsconfig.app.json", "jsconfig.json"]) {
    const path = join(project.cwd, name)
    if (!existsSync(path)) continue
    for (const [, alias, target] of read(path).matchAll(/"([^"\n]*\/)\*"\s*:\s*\[\s*"([^"\n]*)\*"/g)) {
      const folder = posix.normalize(target || "./").replace(/^\.\/$/, "")
      if (file.startsWith(folder)) return alias + file.slice(folder.length)
    }
  }
  return "./" + (file.startsWith("src/") ? file.slice(4) : file)
}

/* ---------- Files ---------- */
/* Without line endings: git on Windows changes them */
const hash = (text) => createHash("sha256").update(text.replaceAll("\r\n", "\n")).digest("hex").slice(0, 16)

/** new, same, update (ours and untouched), edited (ours, changed by the user), taken (not ours) */
function stateOf(project, path, content) {
  const full = join(project.cwd, path)
  if (!existsSync(full)) return "new"
  const now = hash(read(full))
  if (now === hash(content)) return "same"
  return !project.files[path] ? "taken" : project.files[path] === now ? "update" : "edited"
}

const itemOf = (name) => json(join(home, "registry", `${name}.json`))
/** The components and all they are made of */
function collect(names) {
  const items = new Map()
  const visit = (name) => {
    if (name === "styles" || items.has(name)) return
    const item = itemOf(name)
    items.set(name, item)
    for (const url of item.registryDependencies ?? []) visit(url.split("/").pop().replace(".json", ""))
  }
  names.forEach(visit)
  return [...items.values()]
}

function checkNames(names) {
  const slugs = list.map((c) => c.slug)
  const letters = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "")
  return names.map((name) => slugs.find((slug) => letters(slug) === letters(name)) ?? stop(`There is no component "${name}".${
    (() => { const near = slugs.filter((slug) => letters(name).length > 2 && (letters(slug).includes(letters(name)) || letters(name).includes(letters(slug)))); return near.length ? ` Did you mean ${near.join(", ")}?` : "" })()
  }\nSee them all: npx marmurui list`))
}

function install(project, packages, options) {
  const missing = packages.filter((spec) => !project.deps[spec.slice(0, spec.lastIndexOf("@"))])
  if (!missing.length) return
  const manager = packageManager(project.cwd), args = [manager === "npm" ? "install" : "add", ...missing]
  /* On Windows npm is a .cmd file: it needs a shell, and there ^ needs quotes */
  const command = [manager, ...args.map((a) => (/[\^@]/.test(a) ? `"${a}"` : a))].join(" ")
  if (options["dry-run"] || !options.install) return console.log(`\n${options["dry-run"] ? "Would run" : "Now install the packages"}:\n  ${command}`)
  console.log(`\nInstalling ${missing.join(", ")}`)
  const { status } = process.platform === "win32"
    ? spawnSync(command, { cwd: project.cwd, stdio: "inherit", shell: true })
    : spawnSync(manager, args, { cwd: project.cwd, stdio: "inherit" })
  if (status !== 0) stop(`The files are in place, but the packages were not installed. Run:\n  ${command}${manager === "yarn" ? "\n\nIf Yarn says that a version is quarantined, the package is less than a day old. Wait, or allow it in .yarnrc.yml:\n  npmPreapprovedPackages: [\"@marmur/icons\"]" : ""}`)
}

/* ---------- Commands ---------- */
function add(names, options) {
  const project = readProject(resolve(options.cwd ?? "."), options)
  const items = collect(names), first = !project.files[`${project.styles}/index.css`]
  const files = [
    ...readdirSync(join(home, "styles")).map((name) => ({ path: `${project.styles}/${name}`, content: read(join(home, "styles", name)) })),
    ...items.flatMap((item) => item.files.map((f) => ({ path: `${project.components}/${posix.basename(f.path)}`, content: f.content }))),
  ].map((file) => ({ ...file, state: stateOf(project, file.path, file.content) }))

  const taken = files.filter((f) => f.state === "taken")
  if (taken.length && !options.overwrite) stop(`These files are already in the project and are not from Marmur UI:\n${taken.map((f) => "  " + f.path).join("\n")}\n\nNothing was changed. ${
    project.files && Object.keys(project.files).length ? "Rename them" : `Put Marmur UI in its own folder with --path ${project.components}/marmur`}, or replace them with --overwrite.`)

  const dry = options["dry-run"]
  const write = (path, content) => { if (dry) return; const full = join(project.cwd, path); mkdirSync(dirname(full), { recursive: true }); writeFileSync(full, content) }
  const label = { new: "added", update: "updated", taken: "replaced", edited: "replaced" }
  if (dry) console.log("Dry run, nothing changes:")
  for (const f of files) {
    const keep = f.state === "same" || (f.state === "edited" && !options.overwrite)
    if (f.state === "edited" && keep) console.log(`  kept      ${f.path} (you edited it, --overwrite replaces it)`)
    if (!keep) { write(f.path, f.content); console.log(`  ${label[f.state].padEnd(9)} ${f.path}`) }
    if (f.state !== "edited" || !keep) project.files[f.path] = hash(f.content)
  }

  const css = read(join(project.cwd, project.css))
  const address = posix.relative(posix.dirname(project.css), `${project.styles}/index.css`)
  const line = `@import "${address.startsWith(".") ? address : "./" + address}";`
  if (!css.includes(address)) {
    write(project.css, css.replace(tailwindImport, (tailwind) => `${tailwind.trimEnd().replace(/;?$/, ";")}\n${line}`))
    console.log(`  changed   ${project.css} (${line})`)
  }
  if (!dry) writeFileSync(project.settingsFile, JSON.stringify({ version, components: project.components, styles: project.styles, css: project.css, files: Object.fromEntries(Object.entries(project.files).sort(([a], [b]) => (a < b ? -1 : 1))) }, null, 2) + "\n")

  install(project, [...new Set([...items.flatMap((item) => item.dependencies ?? []), ...itemOf("styles").dependencies.filter((d) => !d.startsWith("marmurui@"))])], options)
  if (dry) return

  if (first) advise(project, css)
  if (!names.length) return console.log("\nMarmur UI is ready. Add a component: npx marmurui add button")
  console.log(`\nDone. How to use:`)
  for (const name of names.slice(0, 3)) console.log("\n" + itemOf(name).docs.replace(/"@\/components\/([\w-]+)"/g, (_, file) => `"${importPath(project, `${project.components}/${file}`)}"`).replace(/^/gm, "  "))
  console.log(`\nExamples and props: npx marmurui docs ${names[0]}`)
}

/** Things in the project that change how Marmur looks. We do not touch them, we say so. */
function advise(project, css) {
  const notes = []
  const plain = css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@layer[^{;]*\{(?:[^{}]*|\{[^{}]*\})*\}/g, "")
  const rules = [...plain.matchAll(/(?:^|[}\s,])(:root|html|body|h1|h2|p|a|button|#root)\s*(?:,[^{]*)?\{([^{}]*)\}/g)].filter(([, , body]) => /(^|[;\s])(color|background|background-color|font|font-family|letter-spacing|text-align|width|padding|border|border-radius)\s*:/.test(body)).map((m) => m[1])
  if (rules.length) notes.push(`${project.css} has its own rules for ${[...new Set(rules)].join(", ")}. They win over Marmur, in the dark theme too. Remove the ones the starter template made.`)
  if (/--font-sans\s*:/.test(plain)) notes.push(`${project.css} sets --font-sans, so your font stays. Remove that line to get Inter.`)
  if (existsSync(join(project.cwd, "components.json"))) notes.push("This project uses shadcn/ui. Marmur has its own bg-primary, text-primary, border-primary and text sizes, so shadcn components will look different.")
  notes.push(`Dark theme: put class="dark" on <html>.`)
  console.log("\nGood to know:\n" + notes.map((n) => "- " + n).join("\n"))
}

function showList() {
  for (const group of new Set(list.map((c) => c.group))) {
    console.log("\n" + group)
    for (const c of list.filter((c) => c.group === group)) console.log(`  ${c.slug.padEnd(22)} ${c.text}`)
  }
  console.log("\nnpx marmurui add <name>")
}

try {
  let parsed
  try {
    parsed = parseArgs({ allowPositionals: true, allowNegative: true, options: { path: { type: "string" }, css: { type: "string" }, cwd: { type: "string" }, all: { type: "boolean" }, overwrite: { type: "boolean" }, install: { type: "boolean", default: true }, "dry-run": { type: "boolean" }, yes: { type: "boolean", short: "y" }, help: { type: "boolean", short: "h" }, version: { type: "boolean", short: "v" } } })
  } catch (error) { stop(`${error.message.split("\n")[0]}\nSee: npx marmurui --help`) }
  const { values: options, positionals: [command, ...names] } = parsed
  if (options.version) console.log(version)
  else if (options.help || !command || command === "help") console.log(help)
  else if (command === "list") showList()
  else if (command === "docs") checkNames(names.length ? names : stop("Which component? For example: npx marmurui docs button")).forEach((name) => console.log(read(join(home, "docs", `${name}.md`))))
  else if (command === "init") add([], options)
  else if (command === "add") add(options.all ? list.map((c) => c.slug) : names.length ? [...new Set(checkNames(names))] : stop("Which component? For example: npx marmurui add button\nSee them all: npx marmurui list"), options)
  else stop(`There is no command "${command}".\nSee: npx marmurui --help`)
} catch (error) {
  if (!(error instanceof Stop)) throw error
  console.error("\n" + error.message)
  process.exitCode = 1
}
