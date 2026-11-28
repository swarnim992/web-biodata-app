# Biodata Builder

A local-first React app for creating editable biodata documents in English or Hindi. It includes a live A4 preview, design controls, image uploads, browser autosave, JSON import/export, and print-to-PDF.

## Quick start

Requirements: Node.js 20.19+ (20.x) or 22.12+ and npm. Vite 8 (the version recorded in the lockfile) requires one of these versions.

```bash
npm ci
npm run dev
```

Open the local URL shown by Vite. To create or preview a production build, run `npm run build` or `npm run preview`.

## Deploying to Netlify

Connect the Git repository to Netlify and use these build settings:

- Build command: `npm run build`
- Publish directory: `dist`
- Node.js: `20.19+` (20.x) or `22.12+` (set `NODE_VERSION` in Netlify if needed)

No server, environment variables, or redirect rules are required. The app is a static Vite site and does not use client-side routes. Netlify builds from the committed lockfile with `npm ci`.

## Using the editor

Choose English or Hindi, then replace the fictional sample details with your own. The starter uses the same sections and fields as the biodata structure for this project; its names and personal details are invented, and contact numbers are zeroed placeholders. The fixed **Profile** section contains the header text, profile name, and subtitle; it stays at the top of the document and cannot be deleted or reordered. The starter preview includes an empty portrait placeholder labeled “Select your image.” Add or remove the other sections and rows, and drag the grip beside a row to reorder fields within that section. Adjust the design, and optionally upload your portrait and a background. Export a JSON backup or print the A4 preview to PDF when ready.

Your document is stored in this browser on this site's origin. It is not uploaded to a server or shared across devices, browsers, or different site domains. Use **Export** to back it up before clearing browser data. Imported and uploaded images are embedded in the exported JSON file.

## Project structure

```text
src/main.jsx             React app, editor, and preview
src/styles.css           App and print styles
assets/background.png    Generic starter background
package.json             Scripts and dependencies
docs/ARCHITECTURE.md     Data model and extension notes
```

Local dependencies, build output, temporary files, and personal biodata documents are excluded by `.gitignore`.
