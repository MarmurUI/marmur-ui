/* Puts together what goes to npm: packages/marmurui from components, styles and docs, packages/icons from icons.
   npm run build */
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const here = fileURLToPath(new URL(".", import.meta.url)), cli = join(here, "packages/marmurui"), icons = join(here, "packages/icons")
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

/* ---------- Icons: one drawing, one React component ---------- */
const pascal = (name) => name.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("") + "Icon"
const drawings = readdirSync(join(here, "icons")).map((file) => file.slice(0, -4)).sort((a, b) => (a < b ? -1 : 1)).map((name) => {
  const [, stroke, body] = read("icons", `${name}.svg`).match(/^<svg [^>]*stroke-width="([\d.]+)"[^>]*>([\s\S]*)<\/svg>\n$/) ?? stop(`icons/${name}.svg is not like the others`)
  return { name, id: pascal(name), stroke, body }
})
const strokes = [...new Set(drawings.map((d) => d.stroke))]
if (strokes.length > 1) stop(`The icons have different strokes: ${strokes}`)
for (const dir of ["dist", "svg"]) rmSync(join(icons, dir), { recursive: true, force: true })
cpSync(join(here, "icons"), join(icons, "svg"), { recursive: true })
write(join(icons, "dist"), "index.js", `import { createElement } from "react"

const icon = (name, body) => {
  const Icon = (props) => createElement("svg", { viewBox: "0 0 24 24", width: 16, height: 16, fill: "none", stroke: "currentColor", strokeWidth: ${strokes[0]}, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, ...props, dangerouslySetInnerHTML: { __html: body } })
  Icon.displayName = name
  return Icon
}

${drawings.map(({ id, body }) => `export const ${id} = /*#__PURE__*/ icon("${id}", ${JSON.stringify(body)})`).join("\n")}
`)
write(join(icons, "dist"), "index.d.ts", `import type { ReactElement, SVGProps } from "react"

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children" | "dangerouslySetInnerHTML">
export type Icon = { (props: IconProps): ReactElement; displayName?: string }

${drawings.map(({ id }) => `export declare const ${id}: Icon`).join("\n")}
`)
for (const dir of [cli, icons]) cpSync(join(here, "LICENSE"), join(dir, "LICENSE"))
console.log(`marmurui: ${index.length} components. @marmur/icons: ${drawings.length} icons.`)
