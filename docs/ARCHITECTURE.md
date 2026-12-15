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
