# The pictures of mdv in img/

What each picture of mdv shows, for its alt text. All of them are 1600 × 1003, taken on 21 December 2026 from mdv after 0.3 (main at 324068b, Phase 281) with mdv's own scripted runs, never a screen capture. Taken again on 22 December from main at 4015ef2 (Phase 287), all 16 came out the same but for the days left in `certificates.png`. The files are made up: a folder `~/Documents/harbour-notes` about **tidepool**, a small tool that predicts the tides at Sample Harbour. Text is at 100%, and the window is 1180 points wide.

In every picture the window is drawn inactive (gray traffic lights) and the middle of the title bar is empty: Reading Settings, the sidebar button, Back and Forward sit in one row, at the sidebar's right end when it shows and after the traffic lights when it doesn't; focus mode and Always on Top are at the right. Tabs have no page icons and no × (it shows only under the pointer). harbour-notes isn't a git repository, so no tab shows M or U.

Each picture has a twin in the same theme's other variant, for the page in the other theme: `edit-dark.png`, `book-dark.png`, `markdown-dark.png`, `certificates-dark.png`, `vim-light.png`, `diagrams-light.png`, `code-light.png` and `bytes-light.png`. Only the theme differs.

## edit.png: editing, with Preview Beside

- **Theme:** Catppuccin, light. Vim keys off: the plain Mac editor.
- **File:** `harbour-notes/north-pier.md`, "The north pier", in edit mode with View ▸ Preview Beside.
- **Sidebar:** the Files tab showing harbour-notes: the folders certs, images and k8s, then alerts, history, meeting-2026-11-20, north-pier (selected, with a blue dot because it isn't saved), README, station-log and tide-tables.
- **Tab:** "north-pier | Page", the only tab, with a blue dot at its end for the unsaved edits. Back and Forward are dimmed.
- **Bar under the tabs:** `~/Documents/harbour-notes › north-pier.md › The north pier`, then **● Edited**, Page and Source (Source chosen), Wrap, **Edit** (on), and **Ln 15, Col 35 · UTF-8 · LF**.
- **Left, the Markdown:** lines 1 to 30 with their numbers, headings and code in color, long lines wrapped. Three changed lines have a blue bar beside them: line 3, where "January" became "February"; line 15, a new line in the Mermaid flowchart, `alerts --> board[Notice board]`, with the caret at its end, the line lit and the brackets around "Notice board" marked as a pair; and line 25, a new table row, `| Salinity | 1 hour | 1 year |`.
- **Right, the page:** "Live · unsaved" in its corner. The heading, the paragraph saying February, "Where readings go" with a top-to-bottom flowchart whose lines each have their own color: North pier gauge and South pier gauge into Check each reading, "good" to Fit waves and "drifted" to Harbour office, Fit waves to Tide table and Flood alerts, and Flood alerts to the new Notice board. Below it "What it measures", a table with rules above and under its header (Reading, Every, Kept for), its rows Water level (10 min, 5 years) and Wave height (1 min, 1 year), the rest cut off by the picture's edge.

## vim.png: vim's keys, `:%s` before Return

- **Theme:** Gruvbox, dark. Vim keys on.
- **File:** `harbour-notes/station-log.md`, "Station log", in edit mode, in vim's Normal mode with the block caret on line 1.
- **Sidebar:** the Files tab, station-log selected.
- **Bar under the tabs:** `~/Documents/harbour-notes › station-log.md › Station log`, Page and Source (Source chosen), Wrap, Edit, **Ln 1, Col 1 · UTF-8 · LF**.
- **The text:** all 26 lines with their numbers: a short intro, then September, October, November and Next, each a few bullets about the old gauge on the south pier and the river gauge.
- **The command line** along the window's bottom reads `:%s/old gauge/south gauge/g`, not yet run, with **7 matches on 7 lines** at its right; the seven "old gauge"s it will change are lit in the text (lines 3, 7, 13, 14, 20, 21 and 26).

## book.png: Layout: Book

- **Theme:** Solarized, light, with View ▸ Layout ▸ Book, View ▸ Text Font ▸ EB Garamond and View ▸ Tables ▸ Book.
- **File:** `harbour-notes/history.md`, "A short history of the harbour", the whole note.
- **Sidebar:** the Files tab, history selected.
- **Bar under the tabs:** `~/Documents/harbour-notes › history.md › A short history of the harbour`, Page and Source (Page chosen), Edit, "179 words · 1 min".
- **The page:** set as print is, in EB Garamond with old-style figures (1784): lines even on both sides, the second paragraph begun with an indent instead of a space, and a raised footnote number after "the one the tide gauge stands on today." A Book-style table, with a rule above it, one under its header and one below it and no lines between rows: Year, Date, Height and Cause for 1824 (3 February, 5.62 m, storm surge), 1897 (29 November, 5.48 m, spring tide and gale), 1953 (31 January, 5.91 m, surge and high water) and 2013 (5 December, 5.74 m, winter storm), the heights lined up on the right. Then "The surge of 1953 is still the highest: water stood in the fish market for a day.", a centered ⁂ where the Markdown has `---`, "The board by the steps is still painted each spring.", and under a short rule the footnote, small: "1. The timber quay's posts can still be seen at the lowest spring tides, a little north of the lifeboat slip." with its ↩ back link.

## markdown.png

- **Theme:** GitHub, light, 80 characters to a line (View ▸ Line Width).
- **Files:** `README.md` in front, then the tabs tide-tables and alerts. Back is lit, Forward dimmed.
- **Sidebar:** Pinned (2): k8s and field-logs; the path bar Documents › harbour-notes; the folders certs, images and k8s, then alerts, history, meeting-2026-11-20, north-pier, README (selected), station-log and tide-tables.
- **Bar under the tabs:** `~/Documents/harbour-notes › README.md › Harbour notes`, Page and Source (Page chosen), Edit, "141 words · 1 min".
- **The page:** Harbour notes, the paragraph about tidepool, "How a prediction is made" with the formula for the water level, a left-to-right flowchart with colored lines (Tide gauge and Wave buoy into Clean, Fit waves and Enough? inside tidepool, "no" back to Tide gauge, "yes" to Predict, then Tide table and Flood alerts), and "Constituents at Sample Harbour", a grid table of M2, S2, K1 and O1 with what pulls, period and amplitude.

## diagrams.png

- **Theme:** Everforest, dark; diagram lines at right angles, colored.
- **Files:** `alerts.md` in front, README in the tab before it (Back lit); the sidebar as in markdown.png, alerts selected.
- **Bar under the tabs:** `~/Documents/harbour-notes › alerts.md › How an alert goes out`, Page and Source, Edit, "36 words · 1 min".
- **The page:** "How an alert goes out", one line of text, and a top-to-bottom flowchart in three boxes: On the pier (Tide gauge, Wave buoy, Barometer), tidepool (Check each new reading, Tide model, Over the limit?) and Harbour office (Notice board, Duty officer, Flood siren), its lines and their labels (level, waves, pressure, read again, good, forecast, no, yes, storm, false alarm) each in its own color.

## code.png

- **Theme:** Tokyo Night, dark.
- **File:** `harbour-notes/k8s/tide-api.yaml`, lines 1 to 35, in color with line numbers.
- **Sidebar:** the Outline tab: Deployment tide-api (lit) with metadata, labels, spec, selector, matchLabels, template, containers, name: api, ports, resources, readinessProbe; Service tide-api with port: 80; ConfigMap tide-api-stations with metadata and data.
- **Bar under the tabs:** `~/Documents/harbour-notes/k8s › tide-api.yaml › Deployment tide-api`, Edit, "46 lines".

## certificates.png

- **Theme:** Book, light (Layout: Book comes with it), 100 characters to a line. No sidebar.
- **File:** `harbour-notes/certs/tides.example.test.pem`.
- **Bar under the tabs:** `~/Documents/harbour-notes/certs › tides.example.test.pem › Certificate chain`, Details and Source (Details chosen), Edit, "1,814 words · 8 min".
- **The page:** "Certificate chain", "3 certificates" and a line on the order a web server sends them; three boxes left to right joined by "signs": Root CA (Sample Harbour Root CA, this file, 3rd, RSA 2048, until 25 Nov 2036), Intermediate CA (Sample Harbour Issuing CA, 2nd, RSA 2048, until 27 Nov 2031) and Server certificate (tides.example.test, 1st, EC P-256, until 31 Dec 2027); the chain as links; "✕ Not trusted by this Mac: Sample Harbour Root CA isn't one of its roots. Each signature fits the key above it." with why; "✓ Fit for a website" with what macOS asks of one; and the start of the server certificate's section, "tides.example.test", "Server certificate · EC P-256 · 374 days left".

## bytes.png

- **Theme:** Dracula, dark.
- **File:** `harbour-notes/harbour-morning.png`, shown as bytes: offsets, sixteen bytes to a row in color, and their characters.
- **Sidebar:** the Outline tab with the PNG's chunks: Signature · 8 bytes; IHDR · 1,200 × 800, 8-bit RGBA, with width, height, bit depth, color type, compression, filter, interlace and CRC; sRGB · color space; eXIf · Exif data, 68 bytes; IDAT × 11 · image data, 177,351 bytes, each IDAT listed; IEND · the end.
- **Bar under the tabs:** `~/Documents/harbour-notes › harbour-morning.png › Signature · 8 bytes`, Edit dimmed (bytes can't be edited), "PNG image · 177,621 bytes".
