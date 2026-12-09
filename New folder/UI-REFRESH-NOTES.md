# Zentrix frontend redesign

## Visual and experience changes
- Added `src/zentrix-design-system.css` as the final visual layer, using a neutral off-white canvas, white bordered surfaces, a single blue primary accent, emerald positive states, muted rose negative states, consistent Manrope/DM Sans typography, tabular financial numerals, accessible focus rings and reduced-motion support.
- Reworked the authenticated navigation into a collapsible desktop sidebar with a clear Zentrix wordmark, active-route treatment and compact mode.
- Added a shared mobile bottom navigation with a More panel for secondary destinations across protected screens.
- Refined dashboard balances, account panels, metric cards, transaction tables, form controls, modals, card visuals and responsive spacing.
- Added functional dashboard card shortcuts for Show details and Copy number. A card-freeze action was not added because the supplied frontend exposes no card-freeze API/action; a fake visual-only freeze control would be misleading.
- Refreshed the public landing-page and authentication visual treatments.
- Corrected the displayed bank name to **Zentrix** across UI copy, titles, manifest, documentation and wordmark artwork. Replaced the old wordmark raster and added a new SVG wordmark plus matching PWA icons.
- Fixed pre-existing JSX syntax issues in the unused `DashboardHome.jsx` and `Registeration.jsx` source files so the complete source tree parses.

## Business logic and integrations
- Existing Redux action/state logic and backend request URLs were not changed.
- The existing backend hostname `zentrixx-backend.onrender.com` was deliberately preserved because it is an API address, not displayed brand copy; changing it without a replacement backend URL would break requests.
- Existing route paths and transfer/deposit/card creation/deletion handlers remain in place.

## Environment safety
- The uploaded `.env` file contained populated AWS variables and has been omitted from this distributable archive. Keep your existing local/deployment environment configuration separately; `.env.example` is included as a placeholder template.
- Any AWS secret key placed in a `REACT_APP_*` variable is bundled into the browser build and is not secret. Rotate any real keys that were exposed in frontend configuration and move privileged S3 operations to the backend.

## Validation
- Parsed all 83 JavaScript/JSX source files and checked relative imports: no syntax errors or unresolved relative imports were found.
- Checked JSON manifests and CSS rule-brace balance.
- A full production build was not completed because `npm ci` could not finish: the npm registry returned DNS/network `EAI_AGAIN` errors in this environment. Run `npm ci` and `npm run build` in your development environment before deployment.
