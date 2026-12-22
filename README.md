# slopviewer.xyz

The site of Slop Viewer (mdv), a Mac app that reads and edits files, Markdown first, served by GitHub
Pages from `main`. The app's builds are attached to this repository's releases as `mdv.zip`; the
page's Download button points at the latest one.

- `index.html`, `style.css`: the page. `style.css` is shared with slopcommander.xyz: keep the two copies the same.
- `slopbook.css`: the section on Slopbook, the notes app for iPad and iPhone. Only this site has it.
- `img/`: screenshots, taken by the app's own scripted runs on made-up files (`SHOTS.md` says what each
  of mdv's shows, for alt text), and the icons. The
  `slopbook-*.png` ones are from the iOS Simulator: the iPad's five with made-up harbour notes, the
  iPhone's three with the k3s course and the Kubernetes guide.
- `fonts/`: JetBrains Mono (SIL Open Font License, `fonts/JetBrainsMono-OFL.txt`).
- `theme.js`: the dark / system / light switch in the menu bar, the same copy on all three sites.
- Each screenshot is there twice, for the page in light and in dark: `<name>.png` and its other theme, `<name>-light.png` or
  `<name>-dark.png`.
