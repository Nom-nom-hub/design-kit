# Fonts in the Potluck demo

Both pages work offline from `file://`. All fonts are self-hosted `.woff2` files (Latin subsets) so the demo needs no network at runtime and the Chromium measurements stay stable. The files are copied unmodified from the Fontsource npm packages, which redistribute the original open-source releases under the SIL Open Font License 1.1.

| Page | Family | Weights | Files | Source package | License |
|------|--------|---------|-------|----------------|---------|
| before | Inter | 400, 700, 800 | `before/fonts/inter-400.woff2`, `inter-700.woff2`, `inter-800.woff2` | `@fontsource/inter` 6.0.1 (`files/inter-latin-{400,700,800}-normal.woff2`) | SIL OFL 1.1 |
| after | Fraunces (display) | 700 | `after/fonts/fraunces-700.woff2` | `@fontsource/fraunces` 6.0.2 (`files/fraunces-latin-700-normal.woff2`) | SIL OFL 1.1 |
| after | Public Sans (body) | 400, 600 | `after/fonts/public-sans-400.woff2`, `public-sans-600.woff2` | `@fontsource/public-sans` 6.0.1 (`files/public-sans-latin-{400,600}-normal.woff2`) | SIL OFL 1.1 |

Notes:

- The before page loads Inter only, on purpose: that is slop rule `S-07` in the constitution.
- The after page loads Fraunces for headings and Public Sans for body and controls, declared with `@font-face` in `after/styles.css` and referenced through `--font-display` and `--font-body` in `tokens.css`.
- The font packages are listed in `package.json` (`devDependencies`) and copied into `before/fonts/` and `after/fonts/` by `.github/workflows/demo-verify.yml` before it measures the pages. The committed `.woff2` files are the ones the measurements and screenshots come from.
- SIL OFL 1.1 lets you use, bundle and redistribute these font files with the demo. The copyright and license of each family stay with its authors; the full license text ships with the Fontsource packages.
