/* Runs before `npm publish`: stops a release that is not ready. */
import { existsSync, readFileSync } from "node:fs"
const pkg = JSON.parse(readFileSync("package.json", "utf8"))
const problems = []
if (pkg.license === "UNLICENSED") problems.push("The license is not chosen yet: set \"license\" in package.json.")
if (!existsSync("LICENSE")) problems.push("There is no LICENSE file.")
if (!existsSync(pkg.name === "marmurui" ? "registry/button.json" : "dist/index.js")) problems.push("Nothing is built: run `npm run build`.")
if (problems.length) { console.error(`\n${pkg.name} is not ready to publish:\n- ${problems.join("\n- ")}\n`); process.exit(1) }
