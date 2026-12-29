# Fonts in the Potluck demo

Both pages work offline from `file://`. All fonts are self-hosted `.woff2` files (Latin subsets) so the demo needs no network at runtime and the Chromium measurements stay stable. The files are copied unmodified from the Fontsource npm packages, which redistribute the original open-source releases under the SIL Open Font License 1.1.

| Page | Family | Role | Weights | Files | Source package | License |
|------|--------|------|---------|-------|----------------|---------|
| before | Inter | Everything (on purpose: slop rule `S-07`) | 400, 700, 800 | `before/fonts/inter-400.woff2`, `inter-700.woff2`, `inter-800.woff2` | `@fontsource/inter` 6.0.1 (`files/inter-latin-{400,700,800}-normal.woff2`) | SIL OFL 1.1 |
| after | Anton | Display headings and wordmark | 400 | `after/fonts/anton-400.woff2` | `@fontsource/anton` 6.0.1 (`files/anton-latin-400-normal.woff2`) | SIL OFL 1.1 |
| after | Space Grotesk | Body, lists and controls | 400, 600 | `after/fonts/space-grotesk-400.woff2`, `space-grotesk-600.woff2` | `@fontsource/space-grotesk` 6.0.1 (`files/space-grotesk-latin-{400,600}-normal.woff2`) | SIL OFL 1.1 |
| after | Caveat | Handwritten scanned card only | 700 | `after/fonts/caveat-700.woff2` | `@fontsource/caveat` 6.0.1 (`files/caveat-latin-700-normal.woff2`) | SIL OFL 1.1 |
| after | IBM Plex Mono | Uppercase labels, tabs, progress | 500 | `after/fonts/ibm-plex-mono-500.woff2` | `@fontsource/ibm-plex-mono` 6.0.1 (`files/ibm-plex-mono-latin-500-normal.woff2`) | SIL OFL 1.1 |

Notes:

- The before page loads Inter only, on purpose: that is slop rule `S-07` in the constitution.
- The after page declares all five faces with `@font-face` in `after/styles.css` and references them only through `--font-display`, `--font-body`, `--font-scan` and `--font-label` in `tokens.css`. No Inter and no serif family is loaded.
- The font packages are listed in `package.json` (`devDependencies`) and copied into `before/fonts/` and `after/fonts/` by `.github/workflows/demo-verify.yml` before it measures the pages. The committed `.woff2` files are the ones the measurements and screenshots come from.
- The v0.1 after page used Fraunces and Public Sans. Those files were removed in round 2 and the two packages were dropped from `package.json`; they remain only in git history.
- SIL OFL 1.1 lets you use, bundle and redistribute these font files with the demo. The copyright and license of each family stay with its authors; the full license text ships with the Fontsource packages.
