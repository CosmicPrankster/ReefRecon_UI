# Reef-Recon — Project Showcase

A single-page, scroll-snapped showcase of work from the Reef-Recon
project: photos/video, a processed-vs-unprocessed audio comparison with
spectrograms, learnings, and the three systems involved. Plain static
HTML/CSS/JS — no build step, no backend.

## Structure

```
index.html            the whole page (4 full-screen sections)
css/style.css          all styling
js/content.js          all editable content (text + media paths)
js/main.js              interaction logic (carousels, audio player, flip cards)
assets/images/          photos, system card images, spectrograms
assets/video/           video clips (optional, see js/content.js)
assets/audio/           audio recordings
```

## Adding your own content

You should almost never need to touch `index.html` or `js/main.js`.
Everything content-related lives in **`js/content.js`**:

- **Photo/video carousel** — add/remove entries in
  `photoCarousel.items`. Each is `{ type: "image", src: "..." }` or
  `{ type: "video", src: "..." }`. Drop the file into `assets/images/`
  or `assets/video/` first, then point `src` at it.
- **Audio + spectrogram** — `audioSpectrogram.unprocessed` and
  `.processed` each take an `audio` file and a `spectrogram` image.
  Toggling the switch swaps both together.
- **Learnings carousel** — `learningsCarousel.items` is just an array
  of strings, one per card.
- **Systems** — `systems` is an array of
  `{ title, image, backText }`. `image` is the front of the card;
  `backText` is what's shown after it expands and flips.

Right now the repo ships with generated placeholder images/audio so
you can see the layout working — replace them with real files whenever
you're ready; the filenames can stay the same or change, as long as
`content.js` points at whatever you name them.

## Viewing it locally

Just open `index.html` in a browser — no server required, everything
is relative paths and plain `<script>` tags (no `fetch`/CORS issues).

## Hosting on GitHub Pages

A GitHub Actions workflow (`.github/workflows/pages.yml`) is already
set up to deploy this branch to Pages on every push. The one manual
step GitHub requires (can't be done via git push): in this repo's
**Settings → Pages**, set **Source** to **GitHub Actions**. After that,
every push to this branch publishes automatically and the Pages URL
will be shown both in that settings page and in the workflow's run
summary under the **Actions** tab.

## Interaction notes

- **Scrolling**: the whole page uses CSS scroll-snap — scrolling (or
  swiping on mobile) moves cleanly between the 4 sections, one at a
  time.
- **Carousels**: tap the arrow buttons below a stack, or swipe/drag
  left-right on the stack itself, to cycle through its cards.
- **System cards**: click a card to grow it to a centered, enlarged
  view and flip it to reveal the back-side text; click the × (or the
  dimmed backdrop) to flip back and shrink it to its place in the row.
