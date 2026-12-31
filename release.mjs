/* Publishes the packages that are here, icons first, because the components depend on them.
     npm run release -- --dry-run   shows what would go to npm, sends nothing
     npm run release                publishes; npm asks to confirm each package in the browser
   A version that is already on npm is skipped, so after a failure just run it again. */
import { spawnSync } from "node:child_process"
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const dry = process.argv.includes("--dry-run"), github = process.env.GITHUB_ACTIONS === "true"
const npm = (args, cwd, stdio = "inherit") => spawnSync("npm", args, { cwd, stdio, encoding: "utf8", shell: process.platform === "win32" })
const fail = (text) => { console.error(`\n${text}`); process.exit(1) }

const here = fileURLToPath(new URL(".", import.meta.url))
/* Next to packed files (the folder made by handoff.mjs) those very files are sent, otherwise the folders in packages */
const packed = readdirSync(here).filter((name) => name.endsWith(".tgz")).sort()
const packages = packed.length
  ? packed.map((file) => { const [, name, version] = file.match(/^(.+?)-(\d+\.\d+\.\d+.*)\.tgz$/); return { cwd: here, what: [`./${file}`], name: name.replace(/^marmur-/, "@marmur/"), version } })
  : ["icons", "marmurui"].filter((folder) => existsSync(join(here, "packages", folder))).map((folder) => {
    const cwd = join(here, "packages", folder)
    return { cwd, what: [], ...JSON.parse(readFileSync(join(cwd, "package.json"), "utf8")) }
  })
/* Both are checked before either is sent */
if (!packed.length) for (const { cwd } of packages) if (spawnSync(process.execPath, ["../../ready.mjs"], { cwd, stdio: "inherit" }).status) process.exit(1)
/* On GitHub the version comes from the tag, and npm trusts the workflow: there is nobody to sign in */
if (github && packages.some(({ version }) => process.env.GITHUB_REF_NAME !== `v${version}`)) fail(`The tag is ${process.env.GITHUB_REF_NAME}, the packages are ${packages.map((p) => p.version).join(" and ")}.`)
if (!dry && !github) {
  const who = npm(["whoami"], packages[0].cwd, "pipe")
  if (who.status) fail("Not signed in to npm. Run `npm login` first.")
  console.log(`Signed in as ${who.stdout.trim()}`)
}
for (const { cwd, what, name, version } of packages) {
  const seen = npm(["view", `${name}@${version}`, "version", "--loglevel=error"], cwd, "pipe")
  if (seen.stdout.trim() === version) { console.log(`\n${name}@${version} is already on npm, skipped.`); continue }
  /* E404: this version, or the whole package, is not there yet */
  if (seen.status && !/E404/.test(seen.stderr)) fail(`Could not ask npm about ${name}:\n${seen.stderr}`)
  console.log(`\n${dry ? "Would publish" : "Publishing"} ${name}@${version}`)
  if (npm(["publish", ...what, "--access", "public", ...(dry ? ["--dry-run"] : [])], cwd).status) fail(`${name} was not published. Fix the cause and run this again.`)
}
if (!dry) console.log("\nPublished. Check on a fresh project: npx marmurui@latest add button")
