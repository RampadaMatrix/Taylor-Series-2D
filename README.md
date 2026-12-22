# Taylor Series · 2D

Open **index.html** in a modern browser. Keep the entire folder together.
No installation, server or internet connection is needed for the lesson.

## Files

- `index.html` loads the player.
- `css/` contains three stylesheets, including embedded artwork and fonts.
- `js/functions.js` contains the bundled function declarations.
- `js/runtime-01.js` through `runtime-12.js` contain the ordered runtime code.
- `tools/split-bundle.mjs` regenerates the distribution from a standalone HTML export.

The JavaScript is generated and minified Studio code. Script order matters.
The split files are intended for distribution; edit the original Studio source
for substantive lesson changes, then export and split again.

## Regenerate

From the Studio development repository, install its dependencies and run
`node scripts/taylor-standalone/build.mjs`, followed by
`node Taylor-Series-2D/tools/split-bundle.mjs`.
The splitting tool uses TypeScript and PostCSS from the development environment.
They are unnecessary when opening index.html.
