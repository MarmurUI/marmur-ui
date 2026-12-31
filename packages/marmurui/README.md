# Marmur UI

A React design system: accessible components on [React Aria](https://react-aria.adobe.com) and [Tailwind CSS 4](https://tailwindcss.com), with a light and a dark theme. The command copies the components into your project, so the code is yours to change.

## Install

You need a React project with Tailwind CSS 4: Vite, Next.js or another one.

```bash
npx marmurui@latest add button input
```

The first run also adds the styles to `styles/marmur`, imports them in your CSS file right after Tailwind, and installs the packages the components need.

```tsx
import { Button } from "@/components/button"

<Button onPress={() => alert("Saved")}>Save</Button>
```

## Commands

| Command | What it does |
| --- | --- |
| `npx marmurui init` | Sets up the styles only |
| `npx marmurui add button input` | Adds components and everything they need |
| `npx marmurui add --all` | Adds every component |
| `npx marmurui list` | Shows all components |
| `npx marmurui docs button` | Prints examples, props and keyboard keys |

| Option | What it does |
| --- | --- |
| `--path <folder>` | Where components go, `src/components` by default |
| `--css <file>` | The CSS file with `@import "tailwindcss"` |
| `--cwd <folder>` | The project, the current folder by default |
| `--overwrite` | Replaces files that are already there |
| `--no-install` | Prints the install command and does not run it |
| `--dry-run` | Shows what would happen |

The command never asks questions, so a coding agent can run it. It never overwrites a file it did not write or that you edited. To update, run `npx marmurui@latest add` with the same names: files you did not touch are updated, `marmur.json` remembers which ones.

## Dark theme

Put `class="dark"` on `<html>`. With [next-themes](https://github.com/pacocoursey/next-themes), use `attribute="class"`.

## Next.js

Components work in the App Router, in server components too. A file that passes a function such as `onPress`, or imports from `react-aria-components` itself, starts with `"use client"`. For links without a page reload, give React Aria the router once:

```tsx
"use client"
import { useRouter } from "next/navigation"
import { RouterProvider } from "react-aria-components"

export function Providers({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  return <RouterProvider navigate={router.push}>{children}</RouterProvider>
}
```

## Icons

The components use [@marmur/icons](https://www.npmjs.com/package/@marmur/icons). Every icon of the set is there:

```tsx
import { SearchIcon } from "@marmur/icons"
```

## Change the look

`styles/marmur/colors.css` holds the palette and what each color is for. To change the brand color, point `--color-brand-*` at another scale, for example `--color-brand-600: var(--color-violet-600)`.

Tailwind sizes such as `text-lg` and `rounded-lg` get the Marmur UI values in the whole project.

## License

[MIT](https://opensource.org/license/mit). Free for personal and commercial work.

Brand logos in the components belong to their owners. Inter comes from its own package, under the SIL Open Font License.
