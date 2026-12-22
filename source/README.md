# Source of the layout pages

These files generate the static pages in this repository.

- `v2/*.mjs`: one generator per page (`home`, `outdoor`, `about`, `nexus`, `showroom`, `contact`). Each writes `v2/canvas/project/<Page>-Desktop.dc.html` and `<Page>-Mobile.dc.html`.
- `v2/*.part`: the pieces the generators were assembled from (shared header, helpers, page bodies).
- `v2/canvas/project/canvas.json`: board positions and heights for the design canvas.
- `v2/canvas/measure.html`: measures the natural height of the pages listed in its `files` array.
- `build-site.mjs`: builds the static site from `v2` into a target folder.

## Rebuild

Node 20 or later.

```
cd source/v2
node home.mjs 4029 3677        # arguments: desktop height, mobile height
node ../build-site.mjs . ../..  # writes the site into the repository root
```

The two numbers are the measured page heights. After changing a page, serve `source/` with any static server, open `v2/canvas/measure.html`, read `window.REPORT`, and use the new heights.

## Albanian version

`translate-sq.mjs` builds `mockups/sq/` from the English pages, using the texts in `sq.json`, and links the two languages to each other. Run it after every build:

```
node source/translate-sq.mjs .
```

It lists any text that has no Albanian version yet.

For the design canvas, `canvas-sq.mjs` writes `SQ-<Page>-<Size>.dc.html` boards next to the English ones (heights in `v2/canvas/sq-heights.json`):

```
node source/canvas-sq.mjs source/v2/canvas/sq-heights.json
```

