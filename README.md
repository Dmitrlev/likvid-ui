# likvid-ui

A glass React component kit in Apple Liquid Glass style.

## Install

```bash
yarn add likvid-ui
```

Import the base tokens once — the order does not matter, the layer always sits below your own styles:

```js
import 'likvid-ui/theme.css';
```

## Peer dependencies

`NavBarBase` and `LiquidRadio` are built on **`swiper`**, which has to be installed in the project —
use the version already present there or install the latest one: any release ≥ 11 satisfies the peer
range, no `@11` pin needed. npm 7+ installs peers automatically; with yarn or pnpm run
`yarn add swiper` (or `pnpm add swiper`) yourself.

`react` and `react-dom` are regular peer dependencies; no router or framework packages are needed.
Both components render plain `<a>` links by default — pass the `linkComponent` prop to plug in your
router's own link component (it receives `href`, `className`, `children` and the ARIA semantics).

## Exports

- `likvid-ui` — `LiquidContainer`, `LiquidButton`, `ButtonLoader`, `GrayButton`, `NavListPanel`, `LiquidNavListPanel`, `NavBarBase`, `LiquidRadio`
- `likvid-ui/theme.css` — kit tokens (`@layer likvid.tokens`)
