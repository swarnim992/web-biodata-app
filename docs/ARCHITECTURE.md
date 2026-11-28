# Architecture and extension guide

## Overview

Biodata Builder is intentionally local-first. React owns the document state, the browser owns persistence, and the preview is rendered directly from the same state used by the editor. There is no API or server-side database.

```text
React state
   ├── Content panel  ──┐
   ├── Design panel   ──┼──> A4 preview
   └── Language/theme  ─┘
          │
          └── IndexedDB
```

## Main files

### `src/main.jsx`

Contains the application components and state logic:

- `App` - owns document state, theme state, selected section, tabs, persistence, and uploads.
- `PanelTitle` - shared sidebar heading.
- `ContentPanel` - profile, section, and row editing.
- `DesignPanel` - typography, color, opacity, and image controls.
- `ImageEditorModal` - shared live preview and position/zoom controls for the portrait and background. Backgrounds also support rotation and zooming out; portraits retain border and shadow controls.
- `Preview` - print-oriented A4 document rendering, including the selectable, draggable, and resizable photo widget.
- `Field`, `Range`, and `Color` - small reusable form controls.

### `src/styles.css`

Contains Tailwind directives and custom styles that are difficult or undesirable to express only with utility classes:

- A4 preview dimensions and paper shadow.
- Biodata heading/table styling.
- Portrait widget positioning, clipping, crop, and rotation.
- Print media rules.
- Reusable Tailwind component classes.

### `assets/`

Contains the generic starter background image. The starter portrait is disabled until the user uploads one.

## Data model

The starter document has this shape:

```js
{
  language: 'en',
  profile: {
    name: { en: '...', hi: '...' },
    subtitle: { en: '...', hi: '...' }
  },
  design: {
    headingSize: 17,
    labelSize: 12,
    valueSize: 13,
    headingColor: '#765225',
    labelColor: '#4f4030',
    valueColor: '#37332f',
    backgroundOpacity: 0.28,
    photoEnabled: false,
    photoLeft: 621,
    photoTop: 42,
    photoWidth: 125,
    photoHeight: 175,
    photoZoom: 1,
    photoRotation: 0,
    photoOffsetX: 0,
    photoOffsetY: 0,
    photoBorder: true,
    photoShadow: true,
    background: '/assets/background.png',
    photo: 'data:image/svg+xml,...'
  },
  sections: [
    {
      id: 'personal',
      title: { en: 'Personal Details', hi: 'व्यक्तिगत विवरण' },
      rows: [
        ['Date of Birth', 'Hindi label', 'DD/MM/YYYY', 'Hindi value']
      ]
    }
  ]
}
```

Rows use a compact array for now:

```text
[English label, Hindi label, English value, Hindi value]
```

English and Hindi values are stored in the third and fourth items. Older imported rows with one shared value remain supported.

## State and persistence

`App` uses React `useState`. The `update` helper clones the current state before applying changes so updates do not mutate the rendered state object directly.

Every document state change is saved in browser IndexedDB so large data URLs from imported images do not exceed the small `localStorage` quota. The editor theme remains in `localStorage` under `biodata-theme`. Existing documents saved under `biodata-react-v1` are migrated to IndexedDB when the app opens.

The header's **Export** action downloads a versioned JSON backup with the document state and both images embedded as data URLs. Existing data URLs are preserved; bundled starter images are embedded from their original files. **Import** accepts supported backup versions, validates the document and embedded images, then replaces the open document. Theme preference stays in this browser and is not changed by an import.

Photo settings live in the document's `design` object. `photoLeft` and `photoTop` position the frame on the A4 page; `photoWidth` and `photoHeight` size it. `photoZoom`, `photoRotation`, `photoOffsetX`, and `photoOffsetY` adjust the full image within the clipped portrait frame. New photo uploads reset those adjustments and start unrotated; the generic starter has no portrait enabled by default. `photoBorder` and `photoShadow` control the frame appearance. Extreme legacy crop offsets are reset to zero when the document is loaded. Background transforms are stored separately in `backgroundZoom`, `backgroundRotation`, `backgroundOffsetX`, and `backgroundOffsetY`, with visibility controlled by `backgroundOpacity`. Both image types rotate in 90° steps with left/right buttons.

On the preview, clicking the photo selects its widget. Drag the selected widget to move the frame, or use its lower-right handle to resize it. **Edit portrait** opens the shared image editor, where horizontal/vertical sliders move the image inside its frame and zoom adjusts the crop. **Edit background** opens that same editor with rotation, position, and zoom controls for the page background.

When adding new state fields:

1. Add a default value to the starter document.
2. Read it defensively so older saved documents do not break.
3. Include it in the relevant panel and preview.
4. Test Reset and browser reload behavior.

## Styling approach

The editor UI uses Tailwind utility classes and a small set of custom component classes in `@layer components`.

The biodata itself uses custom CSS variables injected into the `.paper` element:

- `--heading-size`
- `--label-size`
- `--value-size`
- `--heading-color`
- `--label-color`
- `--value-color`

This keeps global design controls synchronized across every section.

Dark mode is implemented with Tailwind's `darkMode: 'class'` setting. The `dark` class is applied to the document root and persisted separately as `biodata-theme`. Print output intentionally hides the editor shell and prints only the light document preview.

## Adding a new section type

The current renderer assumes every section is a key-value table. To add another type:

1. Add a `type` property to sections, for example `type: 'key-value'` or `type: 'paragraph'`.
2. Add a section-type selector when creating a section.
3. Split the preview rendering into components such as `KeyValueSection`, `ParagraphSection`, and `ImageSection`.
4. Render a matching editor inside `ContentPanel`.
5. Keep global typography and print rules shared where possible.

Recommended future types:

- `key-value` - current two-column section.
- `custom-table` - user-defined column count and headers.
- `paragraph` - about me, expectations, or notes.
- `image` - decorative or signature image.
- `divider` - visual separation without data rows.

## Recommended next improvements

1. Add drag-and-drop section reordering in React state rather than only showing drag handles.
2. Add page overflow warnings and multi-page preview thumbnails.
3. Add template presets without duplicating the editor logic.
4. Add optional portrait rotation controls and additional crop aspect-ratio presets.
5. Add translated values where users need bilingual content in the same document.
6. Replace browser print with a deterministic PDF renderer when exact export consistency becomes important.
7. Add automated component tests for language switching, row updates, reset, and persistence.

## Development checklist

Before considering a change complete:

- Run `npm run build`.
- Open the Vite app and test the changed interaction.
- Test both English and Hindi.
- Test light and dark editor modes.
- Test browser reload to confirm persistence.
- Use Print / PDF and check that only the biodata page is printed.
