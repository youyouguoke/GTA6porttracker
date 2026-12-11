# First Deploy — Deploy Readiness Note

This change puts the repository live as it is. No page, component, data or style
file was modified; the existing build setup already suffices for static hosting.

## Build command used

```
npm run build
```

- `prebuild` runs `node scripts/validate-data.mjs` and must pass before the build starts.
- `build` runs `astro build`, which emits a fully static `dist/` output (Astro's default
  static output mode; `astro.config.mjs` sets `site` and `trailingSlash` for static hosting).

## Result

The runtime build and preview of the repository's current code at the pinned base commit
serve as verification; no source edits were required for this deploy.
