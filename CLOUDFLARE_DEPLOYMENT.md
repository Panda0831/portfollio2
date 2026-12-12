# Cloudflare Pages deployment

This is a static React + Vite site. Deploy it with Cloudflare Pages Git
integration using:

- Root directory: `/`
- Build command: `npm run build`
- Build output directory: `dist`
- Node.js: pinned by `.node-version`
- Environment variables: none required

In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**,
select this repository, and enter the build settings above. Choose the branch
that should publish production; other branches can publish preview deployments.

The site uses client-side React behavior but no deep-route router. Cloudflare
Pages serves the root `index.html` as its SPA fallback by default. Keep the build
output free of a top-level `404.html` unless a custom not-found page is intended.

Cloudflare Pages currently limits each deployed asset to 25 MiB. The original
`la_mort.glb` contains oversized 4K textures, so the Hero imports the resized
`la_mort_optimized.glb`. To regenerate it after changing the source asset, run:

```sh
python3 -m pip install Pillow
python3 scripts/optimize_glb_textures.py src/assets/la_mort.glb src/assets/la_mort_optimized.glb --max-dimension 1024
```

See [Cloudflare's Pages build settings](https://developers.cloudflare.com/pages/configuration/build-configuration/),
[asset limits](https://developers.cloudflare.com/pages/platform/limits/), and
[SPA behavior](https://developers.cloudflare.com/pages/configuration/serving-pages/).
