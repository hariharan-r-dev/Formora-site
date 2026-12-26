# Formora brand files

| File | Use it for |
| --- | --- |
| `formora-logo.png` | Logo with name, on light backgrounds (clear background) |
| `formora-logo-white.png` | Logo with name, on dark backgrounds (clear background) |
| `formora-mark.png` | The dot F alone, 1024 x 1024 (clear background) |
| `formora-icon.png` | The dot F on a white tile, 1024 x 1024, for app and profile icons |
| `formora-loader.tsx` | Loader for a React 19 app: `<DotLoader />`, or `<DotLoader size={96} />` |
| `formora-loader.svg` | The same loader as one animated file, for anything else |

Navy is `#142d6f` and sky blue is `#a3bdff`. To remake the PNGs and SVG, run `npm run build`, then `python brand/make_brand.py`.
