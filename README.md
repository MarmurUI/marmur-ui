# Marmur UI

A React design system: 47 accessible components on [React Aria](https://react-aria.adobe.com) and [Tailwind CSS 4](https://tailwindcss.com), 639 icons, a light and a dark theme. The components are copied into your project, so the code is yours to change.

Docs with live examples: [marmurui.com](https://marmurui.com)

## Install

In a React project with Tailwind CSS 4:

```bash
npx marmurui@latest add button input
```

Icons on their own: `npm install @marmur/icons`.

## With a coding agent

Give your agent the link to this repository, or paste this:

```
Add Marmur UI to this project.
Run: npx marmurui@latest add button input card
To see how a component works, run: npx marmurui docs <name>
```

## What is here

| Folder | What is inside |
| --- | --- |
| `components` | The components, the same files the command puts into a project |
| `styles` | Colors, type, sizes and shadows as Tailwind CSS 4 themes |
| `icons` | The icons as SVG |
| `docs` | Examples, props and keyboard keys of every component |
| `registry.json` | What each component needs |
| `packages/marmurui` | The command, [marmurui](https://www.npmjs.com/package/marmurui) on npm |
| `packages/icons` | [@marmur/icons](https://www.npmjs.com/package/@marmur/icons) on npm |

`npm run build` puts both packages together, `npm test` checks the command. No packages to install, Node.js 22 is enough.

## Ideas and bugs

Open an [issue](../../issues). The components, styles, icons and docs come here from the source of the docs site, so a change to them is made there first: describe it in an issue rather than in a pull request.

## License

[MIT](LICENSE). Logos in `components/brand-icons.tsx` belong to their owners.
