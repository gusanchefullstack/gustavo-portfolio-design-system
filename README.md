# Gustavo Sanchez · Portfolio Design System

A standalone, interactive reference for the final portfolio draft. It includes the actual light and dark design tokens, Raleway type specimens, buttons, focus and validation examples, monochrome brand marks, the finished layered AI blueprint, and the responsive process circuit.

This is a React and Tailwind CSS reference, not a native Figma library or the full portfolio. The examples are frontend-only and do not submit or store user data.

## Run locally

Use Node.js 22.12+ and pnpm 10.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. To check the types and build the static site, run `pnpm verify`; the build output is in `dist/`.

## Reference files

- `src/index.css` — theme tokens, typography, shared shadow, and focus styles.
- `src/App.tsx` — live specimens, the AI blueprint, the process circuit, and responsive viewport notes.
- `src/brand-marks.json` — monochrome vector marks with their source URLs. Brand names and marks belong to their respective owners.

Use the theme control to compare light and dark treatments. The layouts adapt to portrait and landscape; the documented portfolio widths are 390, 834, 1194, and 1440 px.
