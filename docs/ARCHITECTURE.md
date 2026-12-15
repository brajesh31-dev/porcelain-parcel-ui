# Architecture
Each Web Component registers one guarded custom element, exposes a pure calculation, and embeds its own SVG scene and scoped styles. The umbrella has no shared runtime; each standalone route imports its own instrument directly. No application data or external assets are fetched.

```mermaid
flowchart LR
  N[Native numeric fields] --> V[Validate parameters]
  O[Native orientation select] --> P[Derive proof clearance]
  P --> S[Layered hinge and cargo preview]
  P --> A{Chosen fit is valid}
  A -->|Use orientation| C[Replace retained orientation]
  P -->|Cancel or Escape| R[Restore retained orientation]
  V --> W[Pure pad and weight calculations]
  W --> T[Native status and table]
  W --> G[Scaled plan and staged register]
```

Carton Fit computes clearance in carton axes and does not silently substitute another orientation. The diagram is a stylized isometric proof; numbers are authoritative. Padding Plan uses a centered rectangular footprint (length and width only). Dimensional Weight converts millimetres to cubic centimetres by dividing the product by 1000, and then compares volume/divisor against actual mass before formatting the result.

## Semantic state at instrument boundaries

| Instrument | Temporary state | What a host should trust |
| --- | --- | --- |
| Carton Fit | Draft orientation and its signed per-axis proof | The accepted orientation and `parcel-fit-commit` detail; a preview is not a selection. |
| Padding Plan | Native editable dimensions and per-side amounts | Fresh result arrays and the signed remaining footprint. A zero pad allowance does not prove the bare item fits. |
| Dimensional Weight | Editable outer measurements and two divisor choices | Exact numeric results and the controlling basis for each option. Formatting to three decimals is not a carrier rounding rule. |

Cancel and Escape preserve the previous orientation; an accepted dimension edit clears a now-stale draft. An invalid proof is still useful for understanding the limiting axis but cannot be committed. None of the controls alters another's input. If an application wants to coordinate them, use composed events in the host rather than querying the SVG or measuring an animation.

Lengths are whole millimetres. Footprint padding is per side, so each axis receives twice its pad amount. The weight register first converts cubic millimetres to cubic centimetres; dimensions and actual mass are supplied by the host. The tools are illustrative aids, not shipping-policy, load testing or cushioning certifications.
