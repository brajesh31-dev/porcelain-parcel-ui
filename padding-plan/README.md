# Padding Plan
Load `padding-plan.js` and use `<parcel-padding-plan>`. The drawing nests a centered item, padding layers and the carton. The footprint is `[length + 2*padX, width + 2*padY]`. A negative remaining span exposes that axis as insufficient; a maximum allowance of zero does not imply the bare item fits.
- Partial `measurements` setter: `length`, `width`, `cartonLength`, `cartonWidth` are whole millimetres 1–2500; `padX` and `padY` are per-side amounts 0–500.
- `result`: fresh arrays of footprint, signed remaining span, integer maximum centered pad per side, plus `fits`.
- Valid native edits emit composed `parcel-padding` with the calculation. This is a footprint only; height and cushioning performance are not modeled.
