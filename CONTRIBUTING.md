# Contributing

Start with an independently served instrument and test the same change in the gallery. Preserve original art and API contracts; if a change deliberately revises public behavior, document the migration and add a test. Don't use shipment identifiers, addresses or account information in reproductions.

## Verify the boundary cases

- **Carton Fit:** try a negative per-axis clearance and an exact-zero fit. Preview must not replace the retained result. Try Cancel and Escape and check that invalid proofs remain uncommittable.
- **Padding Plan:** cover an odd centered span, a bare item already oversized, no padding and insufficient room on only one axis. Report signed differences as well as outlined art.
- **Dimensional Weight:** use outer millimetres and actual kilograms, test equal dimensional and actual mass, and distinguish stored precision from formatting. Never present a calculation as a carrier rate or certification.

~~~sh
npm test
npm run test:packages
npm run build
SITE_ROOT=dist CHROME_PATH=/path/to/chromium npm run test:browser
~~~

The package check exercises one umbrella and three isolated offline consumers. Verify native keyboard, narrow touch, and reduced motion on the staged build. Keep one meaningful file per commit and list the exact version, routes, and test evidence in review. Use the [support guide](SUPPORT.md) for sample-data reporting and [security](SECURITY.md) for sensitive findings. Use original or correctly licensed assets.
