# shadcn-theme-provider demo

The live showcase for [`shadcn-theme-provider`](https://github.com/anytech-click/shadcn-theme-provider),
maintained by [Anytech](https://anytech.click).

**[Open the demo](https://anytech-click.github.io/shadcn-theme-provider-demo/)**

A page of shadcn/ui components (a chart, forms, cards, buttons, badges) that
switches mode (light, dark, system) and palette independently at runtime. It is
a client-only React app built with Vite, Tailwind CSS v4 and shadcn/ui on Base UI.

## How it uses the provider

- `src/theme.ts` holds the provider options in a React-free module: the palette
  map, `defaultMode: "light"` and the default palette.
- `vite.config.ts` imports those options and inlines `getThemeScript()` from
  `shadcn-theme-provider/script` into the top of `<head>`, so the stored mode
  and palette apply before the first paint. Before it, a small script picks a
  random palette on a visitor's first visit.
- `src/main.tsx` passes the same options to `<ThemeProvider>` and preloads every
  palette stylesheet so switching is instant.
- `src/App.tsx` reads and changes the theme with `useTheme()`.
- `src/index.css` imports `shadcn-theme-provider/tailwind.css`, the Tailwind v4
  token bridge.

The palettes are plain CSS files in `public/themes/`: `anytech`, `default`
(shadcn's neutral theme), `ocean`, `rose`, `candy land` and `neo brutalism`. To
add one, drop a file with `:root` and `.dark` variables there and register it
in `src/theme.ts`.

## Run it locally

Requires Node.js and npm.

```bash
npm ci
npm run dev      # development server
npm run build    # type-check and build to dist/
npm run preview  # serve the build
npm run lint
```

The app is served under `/shadcn-theme-provider-demo/` (the `base` in
`src/theme.ts`), matching its GitHub Pages path.

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub
Pages on every push to `master`.

## License

No license file is included in this repository. The library it demonstrates is
[MIT licensed](https://github.com/anytech-click/shadcn-theme-provider/blob/master/LICENSE).
