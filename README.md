# Glen's Bakehouse — Editorial Redesign

An independent **unofficial portfolio concept** designed and developed by Avenor Studio. This is not the official Glen's Bakehouse website, a paid client project, or an endorsed collaboration.

## Quick start in VS Code

**Open the folder that contains this README and `package.json`.** If you extracted the ZIP, open the extracted folder directly in VS Code. Do not run the commands from a parent folder that doesn't contain `package.json`.

```powershell
npm install
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173`). Stop the server with `Ctrl + C`.

## Deployment

```powershell
npm run build
```

On Netlify, use **Build command:** `npm run build`, **Publish directory:** `dist`. On Render Static Site, use `npm install && npm run build` and publish `dist`. This is a Vite + React application.

## What's different from the previous version

- A completely re-composed editorial hero with large serif typography, photo treatment, animated stamp and strong call to action.
- A cinematic scrolling brand marquee, generous editorial introduction, and a full-width storytelling section.
- Featured menu cards with working category filters and robust local illustrated image fallbacks.
- An interactive image gallery with previous/next controls and direct selection.
- Clear Film Nagar directions and telephone links (please verify business contact details before publishing).
- A responsive mobile navigation, reduced-motion accommodation, visible keyboard focus, skip link and scroll progress indicator.
- Five original PNG venue photos converted to smaller WebP images for much faster delivery without replacing the original content.

## Important notes

- This is a **concept**, not a commissioned Glen's Bakehouse website. The disclaimer is intentionally displayed in the top notice and footer.
- Menu examples and the four food photographs are illustrative. They do **not** assert the bakery's current menu, pricing or stock.
- Food photographs use existing Unsplash links provided in the source project. If an image fails to load, a local SVG food illustration appears automatically.
- The Google-hosted typefaces have sensible system-font fallbacks if unavailable.
- Location and phone data were preserved from the provided project and should be checked with the business before any public promotion.
- No forms or payment flows are simulated, and no backend integration is implied.

## Stack

React 19, Vite 8, CSS. No added animation packages or paid dependencies.

## Assets and attribution

The supplied venue images and names remain the property of their respective owners. This proof-of-concept is for Avenor Studio's independent design portfolio, not an official business site.
