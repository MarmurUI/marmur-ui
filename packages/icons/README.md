# @marmur/icons

The [Marmur UI](https://marmurui.com) icon set for React: outline icons on a 24 grid, one stroke.

```bash
npm install @marmur/icons
```

```tsx
import { SearchIcon } from "@marmur/icons"

<SearchIcon />
<SearchIcon width={20} height={20} className="text-gray-500" />
```

- The name is the name of the file plus `Icon`: `arrow-up-right` is `ArrowUpRightIcon`.
- Icons take the color of the text around them and are 16 px by default.
- Only the icons you import get into the build. They work in server components.
- Icons are hidden from screen readers. If an icon stands alone, name its button: `<button aria-label="Search">`.
- Plain SVG files are in `@marmur/icons/svg/search.svg`.

## License

[MIT](https://opensource.org/license/mit). Free for personal and commercial work.
