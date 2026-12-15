# Carton Fit
Load `carton-fit.js` and use `<parcel-carton-fit>`. The native orientation menu drafts one of six fixed geometric permutations, briefly lifting the item and hinging back the schematic lid. The proof shows signed length, width and height clearance in carton-axis order. Negative values block Use orientation. Cancel or Escape returns to the selected orientation, and accepted edits to dimensions discard any draft.
- `measurements = {item, carton}`: two three-entry arrays of integers 1–2500 mm. The getter returns fresh arrays.
- `selected` and `preview`: fresh records with orientation index, mapped item dimensions, per-axis clearance and `fits`.
- Composed events: `parcel-fit-preview`, `parcel-fit-cancel`, `parcel-fit-commit`, `parcel-fit-measurements`. Each detail is the relevant orientation record.
- An exact-zero clearance counts as a geometric fit, not a packing recommendation. Allow insertion clearance and padding in real use.
