# Dimensional Weight
Load `dimensional-weight.js` and use `<parcel-dimensional-weight>`. The two ink tracks compare volume weights; the copper witness marks stand for actual mass. The table reports each formula basis and whether size, mass, or equality controls it.
- Partial `inputs` setter: `length`, `width`, `height` integer outer dimensions 1–2500 mm; `mass` 0–1000 kg; `divisorA` and `divisorB` integer 1–50000 cm³/kg.
- `result`: exact volume, actual mass and two option records. Dimensional weight is `volumeCm³ / divisor`; basis is its maximum with actual mass. Three-decimal presentation does not round the stored value.
- Valid native changes emit `parcel-weight` with the result. Use your carrier's actual divisor and subsequent rounding rule; no rates or carrier policy are included.
