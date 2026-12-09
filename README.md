# Reef-Recon — Project Showcase

A single-page, scroll-snapped showcase of work from the Reef-Recon
project: field photos/video, a browsable set of audio recordings each
with their spectrogram (several with an unprocessed/processed toggle),
learnings, and the three systems involved. Plain static HTML/CSS/JS —
no build step, no backend.

## Structure

```
index.html            the whole page (4 full-screen sections)
css/style.css          all styling
js/content.js          all editable content (text + media paths)
js/main.js              interaction logic (carousels, audio player, flip cards)
assets/images/          photos, system card images, spectrograms
assets/audio/           audio recordings
```

## Adding your own content

You should almost never need to touch `index.html` or `js/main.js`.
Everything content-related lives in **`js/content.js`**:

- **Photo/video carousel** (`photoCarousel.items`) — each entry is one of:
  - `{ type: "image", src: "...", caption: "..." }`
  - `{ type: "youtube", id: "<video id>", caption: "..." }` — the id is
    the part after `youtu.be/` in a share link.
  - `{ type: "video", src: "..." }` — a local video file, if you'd
    rather self-host one than use YouTube.
  Each item's `caption` shows beside the carousel and updates as you
  flip through.
- **Audio tracks** (`audioTracks`) — an array, one entry per recording,
  each with `unprocessed: { audio, spectrogram }` and, only if that
  recording has a processed version, `processed: { audio, spectrogram }`
  plus `hasToggle: true`. Set `hasToggle: false` (and omit `processed`)
  for a recording that only has one version — the toggle switch is
  hidden automatically and a small note explains why. Use the arrows
  below the player to move between tracks.
- **Learnings carousel** (`learningsCarousel.items`) — each is
  `{ type: "image", src, headline, body }`. The photo is shown in the
  stack; `headline` (bold) and `body` appear beneath the "Learnings"
  heading, numbered automatically (1., 2., 3., ...) by position.
- **Systems** (`systems`) — each is
  `{ title, image, backProblem, backBullets, backNext, backClosingLabel, backClosing }`.
  `image` is the front of the card. The back (after it expands and
  flips) shows, in order: the title, `backProblem` (bold), the
  `backBullets` list, a "Next: …" line, and a closing line labeled by
  `backClosingLabel` (e.g. "Your thoughts" or "From you").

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
  left-right on the stack itself, to cycle through its cards. A
  YouTube slide's own controls take over clicks/drags inside the
  video itself, so use the arrows to move past it. Whichever YouTube
  slide is currently on top autoplays (muted); it pauses automatically
  once you move to another slide.
- **Audio + spectrogram**: the play button and scrub bar work as
  normal; clicking/dragging directly on the spectrogram image seeks
  the audio too (a thin gold line tracks playback position across it).
- **System cards**: click a card to grow it to a centered, enlarged
  view and flip it to reveal the back-side text; click the × (or the
  dimmed backdrop) to flip back and shrink it to its place in the row.
