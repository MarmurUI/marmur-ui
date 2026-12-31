/* Puts together what goes to npm: packages/marmurui from components, styles and docs.
   npm run build */
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const here = fileURLToPath(new URL(".", import.meta.url)), cli = join(here, "packages/marmurui")
const read = (...path) => readFileSync(join(here, ...path), "utf8").replaceAll("\r\n", "\n")
const write = (dir, name, text) => { mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, name), text) }
const pretty = (value) => JSON.stringify(value, null, 2) + "\n"
const stop = (text) => { console.error(text); process.exit(1) }

/* ---------- The command: every item carries the text of its files ---------- */
const { items, index } = JSON.parse(read("registry.json"))
for (const dir of ["registry", "styles", "docs"]) rmSync(join(cli, dir), { recursive: true, force: true })
for (const dir of ["styles", "docs"]) cpSync(join(here, dir), join(cli, dir), { recursive: true })
const used = new Set()
for (const item of items) {
  if (item.files) item.files = item.files.map((file) => { used.add(file.path); return { ...file, content: read(file.path) } })
  write(join(cli, "registry"), `${item.name}.json`, pretty(item))
}
write(join(cli, "registry"), "index.json", pretty(index))
for (const name of readdirSync(join(here, "components"))) if (!used.has(`components/${name}`)) stop(`components/${name} is not in registry.json`)

cpSync(join(here, "LICENSE"), join(cli, "LICENSE"))
console.log(`marmurui: ${index.length} components.`)
