/* Fast checks of the command on made-up projects. No network. */
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { after, test } from "node:test"
import { fileURLToPath } from "node:url"

const bin = join(dirname(fileURLToPath(import.meta.url)), "../packages/marmurui/bin/marmurui.mjs")
const root = mkdtempSync(join(tmpdir(), "marmur-"))
after(() => rmSync(root, { recursive: true, force: true }))
let n = 0
function project(files = {}, deps = { react: "^19.0.0", tailwindcss: "^4.0.0" }) {
  const dir = join(root, String(n++))
  const all = { "package.json": JSON.stringify({ dependencies: deps }), "src/index.css": '@import "tailwindcss";\n', ...files }
  for (const [path, text] of Object.entries(all)) if (text !== null) { mkdirSync(dirname(join(dir, path)), { recursive: true }); writeFileSync(join(dir, path), text) }
  const go = (...args) => { const r = spawnSync(process.execPath, [bin, ...args], { cwd: dir, encoding: "utf8" }); return { code: r.status, out: r.stdout + r.stderr } }
  return { dir, go, has: (p) => existsSync(join(dir, p)), read: (p) => readFileSync(join(dir, p), "utf8"), write: (p, t) => writeFileSync(join(dir, p), t) }
}
const add = (p, ...args) => p.go("add", ...args, "--no-install")

test("adds a component, its parts and the styles", () => {
  const p = project(), { code, out } = add(p, "button")
  assert.equal(code, 0, out)
  for (const file of ["button.tsx", "spinner.tsx", "cx.ts"]) assert.ok(p.has("src/components/" + file), file)
  assert.ok(!p.has("src/components/table.tsx"))
  assert.equal(p.read("src/index.css"), '@import "tailwindcss";\n@import "./styles/marmur/index.css";\n')
  assert.match(out, /npm install "react-aria-components@\^/)
  assert.match(out, /from ".\/components\/button"/)
})
test("a second run changes nothing", () => {
  const p = project(); add(p, "button")
  const css = p.read("src/index.css"), { code, out } = add(p, "button")
  assert.equal(code, 0); assert.equal(p.read("src/index.css"), css); assert.doesNotMatch(out, /added|changed|updated/)
})
test("keeps what the user edited, --overwrite replaces it", () => {
  const p = project(); add(p, "button"); p.write("src/components/button.tsx", "// mine\n")
  assert.match(add(p, "input").out, /kept +src\/components\/button.tsx/); assert.equal(p.read("src/components/button.tsx"), "// mine\n")
  add(p, "button", "--overwrite"); assert.notEqual(p.read("src/components/button.tsx"), "// mine\n")
})
test("updates an untouched file of an older version, Windows line endings too", () => {
  const p = project(); add(p, "button")
  const settings = JSON.parse(p.read("marmur.json")), now = p.read("src/components/cx.ts")
  p.write("src/components/cx.ts", now.replaceAll("\n", "\r\n")); assert.doesNotMatch(add(p, "button").out, /kept|updated/)
  p.write("src/components/cx.ts", "// v0\n")
  const { createHash } = process.getBuiltinModule("node:crypto")
  settings.files["src/components/cx.ts"] = createHash("sha256").update("// v0\n").digest("hex").slice(0, 16)
  p.write("marmur.json", JSON.stringify(settings))
  assert.match(add(p, "button").out, /updated +src\/components\/cx.ts/); assert.equal(p.read("src/components/cx.ts"), now)
})
test("stops before a file of the user, and --path helps", () => {
  const p = project({ "src/components/button.tsx": "// theirs\n" }), { code, out } = add(p, "button")
  assert.equal(code, 1); assert.match(out, /not from Marmur/); assert.ok(!p.has("marmur.json")); assert.ok(!p.has("src/styles")); assert.equal(p.read("src/index.css"), '@import "tailwindcss";\n')
  assert.equal(add(p, "button", "--path", "src/components/marmur").code, 0); assert.ok(p.has("src/components/marmur/button.tsx"))
  add(p, "badge"); assert.ok(p.has("src/components/marmur/badge.tsx"))
})
test("a project without src, with an alias", () => {
  const p = project({ "src/index.css": null, "app/globals.css": "@import 'tailwindcss' source('../');\nbody { color: red }\n", "tsconfig.json": '{ "compilerOptions": { /* c */ "paths": { "@/*": ["./*"] } } }' })
  rmSync(join(p.dir, "src"), { recursive: true, force: true })
  const { code, out } = add(p, "button"); assert.equal(code, 0, out)
  assert.match(p.read("app/globals.css"), /^@import 'tailwindcss' source\('..\/'\);\n@import "..\/styles\/marmur\/index.css";\nbody/)
  assert.match(out, /from "@\/components\/button"/); assert.match(out, /its own rules for body/)
})
test("says what is missing", () => {
  assert.match(project({}, {}).go("init").out, /needs React/)
  const none = project({ "src/index.css": "body {}" }).go("init"); assert.equal(none.code, 1); assert.match(none.out, /@tailwindcss\/vite/)
  assert.match(project({ "src/index.css": "@tailwind base;\n" }).go("init").out, /upgrade/)
  assert.match(project({ "src/b.css": '@import "tailwindcss";' }).go("init").out, /--css src\/b.css/)
  assert.match(project().go("add", "buton-grup").out, /no component/); assert.match(project().go("add").out, /Which component/)
  assert.match(project().go("ad").out, /no command/); assert.match(project().go("add", "--wat").out, /--help/)
  assert.match(project({ "marmur.json": "{" }).go("init").out, /not valid JSON/)
})
test("a dry run changes nothing", () => {
  const p = project(), { code, out } = p.go("add", "button", "--dry-run")
  assert.equal(code, 0); assert.match(out, /Would run/); assert.ok(!p.has("marmur.json") && !p.has("src/components") && !p.has("src/styles")); assert.equal(p.read("src/index.css"), '@import "tailwindcss";\n')
})
test("names in any spelling", () => { const p = project(); assert.equal(add(p, "ButtonGroup", "Alert Dialog").code, 0); assert.ok(p.has("src/components/button-group.tsx")) })
