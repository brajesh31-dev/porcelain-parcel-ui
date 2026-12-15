# Porcelain Parcel UI

[![Pages workflow](https://github.com/brajesh31-dev/porcelain-parcel-ui/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/brajesh31-dev/porcelain-parcel-ui/actions/workflows/pages.yml) · [MIT](LICENSE)

Three packaging instruments built as independent browser-native Web Components, with original porcelain hinges, indigo drawing marks, and a twin-roller weight register.

![Original porcelain dispatch tray on an indigo measurement grid](docs/parcel-banner.svg)

[Live gallery](https://brajesh31-dev.github.io/porcelain-parcel-ui/) · [Versioned downloads](https://github.com/brajesh31-dev/porcelain-parcel-ui/releases)

## Contents
- [Try the gallery](#try-the-gallery)
- [Integrate a control](#integrate-a-control)
- [Verify and build](#verify-and-build)
- [Verified release and packages](docs/DISTRIBUTION.md)
- [Support and troubleshooting](SUPPORT.md)
- [Project checklist](docs/CHECKLIST.csv)
- [Project guides](#project-guides)

## Try the gallery
From the checkout, run `python3 -m http.server 4173`, then open the root at `http://localhost:4173`. The gallery mounts all three controls directly. Standalone routes import only their own module. Try selecting **W × L × H** in Carton Fit to see a failed preview, then **H × L × W** for a fitting orientation; neither replaces the selected orientation until you apply it.

## Integrate a control
Copy one self-contained JS module and import it. The umbrella exports the classes and helpers for all instruments, or use an independent tarball from a local `npm pack`. The four scoped GitHub Packages are listed at v1.0.0: choose the umbrella or one independent instrument. See [verified distribution](docs/DISTRIBUTION.md) for the scope configuration and a checksummed tarball alternative. Keep registry credentials out of the repository.

| Component | Documentation | Independent scoped package |
| --- | --- | --- |
| [Carton Fit](carton-fit/) | [API](carton-fit/README.md) | `@brajesh31-dev/porcelain-parcel-ui-carton-fit` |
| [Padding Plan](padding-plan/) | [API](padding-plan/README.md) | `@brajesh31-dev/porcelain-parcel-ui-padding-plan` |
| [Dimensional Weight](dimensional-weight/) | [API](dimensional-weight/README.md) | `@brajesh31-dev/porcelain-parcel-ui-dimensional-weight` |

```html
<parcel-carton-fit id="tray"></parcel-carton-fit>
<script type="module">
  import './carton-fit/carton-fit.js';
  const tray = document.querySelector('#tray');
  tray.measurements = { item: [180, 100, 150], carton: [160, 195, 125] };
  tray.addEventListener('parcel-fit-commit', e => console.log(e.detail.clearance));
</script>
```

All lengths are millimetres, actual mass is kilograms, and divisors are cubic centimetres per kilogram. Final preparation needs independent measurements, carrier rules, and protection checks.

## Verify and build
`npm test` for calculation and package contracts; `npm run test:packages` for one umbrella plus three isolated offline installs. Run `CHROME_PATH=/path/to/chromium npm run test:browser` for real desktop keyboard, 390px touch, and reduced-motion tests. `npm run build` generates `dist/` with an exact commit stamp. Run the same Chromium suite with `SITE_ROOT=dist` to exercise that build.

## Project guides
[Architecture](docs/ARCHITECTURE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Asset notice](NOTICE.md) · [Community conduct](CODE_OF_CONDUCT.md) · [MIT license](LICENSE).
