# Support

Start with the [architecture](docs/ARCHITECTURE.md), [accessibility notes](docs/ACCESSIBILITY.md), or [distribution guide](docs/DISTRIBUTION.md). Try the standalone route before reproducing in the gallery.

| What you see | What to check |
| --- | --- |
| Carton Fit shows a negative clearance | Read length, width and height in carton-axis order. Choose a draft orientation without changing the retained result, then Apply only a fitting proof. Cancel or Escape should restore the retained choice. |
| Padding Plan allows zero pad but still reports a failure | Check whether the bare rectangle already exceeds an axis. Zero maximum pad can mean the item starts oversized. Padding is per side and modeled only in the footprint. |
| Dimensional Weight looks different from a carrier quote | Check outer dimensions in millimetres, actual kilograms and divisor in cm³/kg. The current basis is the greater of actual and dimensional mass before the carrier's own rounding or policy. |
| An independent component does not import | Name the exact package version and source (registry or tarball). Use the scope mapping in the distribution guide and keep credentials private. |

Use the [packing issue form](https://github.com/brajesh31-dev/porcelain-parcel-ui/issues/new/choose). Give an exact version, route, browser, viewport, input method and reduced-motion setting. Share reproducible sample measurements, not addresses, carrier accounts or shipment details. Report vulnerabilities using [SECURITY.md](SECURITY.md) instead of a public issue.
