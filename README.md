# Biodata Builder

A local-first React app for creating editable biodata documents in English or Hindi. It includes a live A4 preview, design controls, image uploads, browser autosave, JSON import/export, and print-to-PDF.

## Quick start

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite. To create or preview a production build, run `npm run build` or `npm run preview`.

## Using the editor

Choose English or Hindi, then replace the clearly marked sample text with your own details. Add or remove sections and rows, adjust the design, and optionally upload a portrait and background. The starter template has no personal portrait. Export a JSON backup or print the A4 preview to PDF when ready.

Your document is stored in this browser. Use **Export** to back it up before clearing browser data. Imported and uploaded images are embedded in the exported JSON file.

## Project structure

```text
src/main.jsx             React app, editor, and preview
src/styles.css           App and print styles
assets/background.png    Generic starter background
package.json             Scripts and dependencies
docs/ARCHITECTURE.md     Data model and extension notes
```

Local dependencies, build output, temporary files, and personal biodata documents are excluded by `.gitignore`.
