# bandbliss-icons

Modern 24×24 Pure Monotone Solid musical instrument, gear & notation icon library (164 icons) built for npm, React, Vue, Svelte, Figma, and raw SVG.

## Install

```bash
npm install bandbliss-icons
```

## Tree-Shakeable Usage (React)

```jsx
// Named barrel import (tree-shaken automatically via "sideEffects": false + /*#__PURE__*/)
import { ElectricGuitarIcon } from "bandbliss-icons/react";

// Or direct per-icon deep import for fastest dev cold-starts
import ElectricGuitarIcon from "bandbliss-icons/react/icons/electric-guitar";

export function PlayerToolbar() {
  return (
    <>
      {/* Decorative icon (renders aria-hidden="true" focusable="false") */}
      <ElectricGuitarIcon size={24} />

      {/* Meaningful icon (renders role="img" + aria-labelledby) */}
      <ElectricGuitarIcon size={24} title="Electric Guitar" />
    </>
  );
}
```

## Vue 3 & Svelte

```js
import { ElectricGuitarIcon } from "bandbliss-icons/vue";
import { ElectricGuitarIcon as SvelteIcon } from "bandbliss-icons/svelte";
```

## CDN / SVG Sprite

```html
<svg width="24" height="24" aria-hidden="true" focusable="false">
  <use href="https://cdn.jsdelivr.net/npm/bandbliss-icons@1.0.0/icons/sprite.svg#bb-electric-guitar" />
</svg>
```

## Icon Library Best Practices Built In
- **True tree-shaking**: Individual per-icon ESM modules, pure re-export barrels, `/*#__PURE__*/` annotations, and `"sideEffects": false`
- **Subpath exports & TypeScript**: `types`-first `exports` map with per-icon deep imports and strict `.d.ts` declarations
- **Reusable geometry**: Transparent openings use native SVG contours, so repeated instances need no masks or shared paint IDs
- **Accessible by default**: Automatic `aria-hidden="true"` + `focusable="false"`, switching cleanly to `role="img"` when `title` or `aria-label` is passed
- **SVG sprite**: Each `<symbol>` is self-contained and inherits `currentColor` from its host
- **Metadata manifest**: Ships `icons.json` for search, Iconify indexing, and design-system tooling

## License

MIT
