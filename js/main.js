// ---------- Helpers ----------

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else node.setAttribute(k, v);
  }
  for (const child of children) node.appendChild(child);
  return node;
}

// ---------- Generic stacked carousel ----------
// kind: "media" (image/video items) or "text" (plain strings)
function createCarousel(container, items, kind) {
  if (!items || items.length === 0) return;

  const cardEls = items.map((item) => {
    let content;
    if (kind === "media") {
      content = item.type === "video"
        ? el("video", { src: item.src, muted: "", playsinline: "", loop: "" })
        : el("img", { src: item.src, alt: item.alt || "" });
    } else {
      content = el("div", { class: "text-slide" }, []);
      content.textContent = item;
    }
    return el("div", { class: "carousel-card" }, [content]);
  });

  cardEls.forEach((c) => container.appendChild(c));

  const nav = el("div", { class: "carousel-nav" });
  const prevBtn = el("button", { class: "carousel-arrow", "aria-label": "Previous" });
  prevBtn.textContent = "‹";
  const nextBtn = el("button", { class: "carousel-arrow", "aria-label": "Next" });
  nextBtn.textContent = "›";
  const dots = el("div", { class: "carousel-dots" });
  const dotEls = items.map(() => el("span", { class: "carousel-dot" }));
  dotEls.forEach((d) => dots.appendChild(d));

  nav.appendChild(prevBtn);
  nav.appendChild(dots);
  nav.appendChild(nextBtn);
  container.appendChild(nav);

  let active = 0;
  const n = cardEls.length;

  function render() {
    cardEls.forEach((card, i) => {
      const offset = (i - active + n) % n;
      const pos = offset <= 2 ? String(offset) : "hidden";
      card.dataset.pos = pos;
      const video = card.querySelector("video");
      if (video) {
        if (offset === 0) video.play().catch(() => {});
        else video.pause();
      }
    });
    dotEls.forEach((d, i) => d.classList.toggle("active", i === active));
  }

  function go(delta) {
    active = (active + delta + n) % n;
    render();
  }

  prevBtn.addEventListener("click", () => go(-1));
  nextBtn.addEventListener("click", () => go(1));

  // swipe support
  let startX = null;
  container.addEventListener("pointerdown", (e) => { startX = e.clientX; });
  container.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    startX = null;
  });

  render();
}

// ---------- Audio + spectrogram screen ----------
function setupAudioScreen() {
  const data = SITE_CONTENT.audioSpectrogram;
  const audio = document.getElementById("audio-el");
  const img = document.getElementById("spectrogram-img");
  const playBtn = document.getElementById("play-btn");
  const track = document.getElementById("scrub-track");
  const fill = document.getElementById("scrub-fill");
  const handle = document.getElementById("scrub-handle");
  const toggle = document.getElementById("process-toggle");
  const labelUnprocessed = document.getElementById("label-unprocessed");
  const labelProcessed = document.getElementById("label-processed");

  let state = data.unprocessed;

  function applyState() {
    const wasPlaying = !audio.paused;
    audio.pause();
    audio.src = state.audio;
    audio.currentTime = 0;
    img.src = state.spectrogram;
    fill.style.width = "0%";
    handle.style.left = "0%";
    playBtn.classList.remove("is-playing");
    playBtn.innerHTML = PLAY_ICON;
    labelUnprocessed.classList.toggle("active", state === data.unprocessed);
    labelProcessed.classList.toggle("active", state === data.processed);
  }

  applyState();

  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("play", () => {
    playBtn.classList.add("is-playing");
    playBtn.innerHTML = PAUSE_ICON;
  });
  audio.addEventListener("pause", () => {
    playBtn.classList.remove("is-playing");
    playBtn.innerHTML = PLAY_ICON;
  });
  audio.addEventListener("ended", () => {
    playBtn.classList.remove("is-playing");
    playBtn.innerHTML = PLAY_ICON;
  });

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    fill.style.width = pct + "%";
    handle.style.left = pct + "%";
  });

  function scrubTo(clientX) {
    const rect = track.getBoundingClientRect();
    const pct = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    if (audio.duration) audio.currentTime = pct * audio.duration;
  }

  track.addEventListener("pointerdown", (e) => {
    scrubTo(e.clientX);
    const move = (ev) => scrubTo(ev.clientX);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  });

  toggle.addEventListener("click", () => {
    const checked = toggle.getAttribute("aria-checked") === "true";
    toggle.setAttribute("aria-checked", String(!checked));
    state = checked ? data.unprocessed : data.processed;
    applyState();
  });
}

const PLAY_ICON = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
const PAUSE_ICON = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 5h4v14H6zM14 5h4v14h-4z" fill="currentColor"/></svg>';

// ---------- Systems: expand + flip ----------
function setupSystems() {
  const row = document.getElementById("systems-row");
  const backdrop = el("div", { class: "systems-backdrop" });
  const closeBtn = el("button", { class: "system-close", "aria-label": "Close" });
  closeBtn.textContent = "×";
  document.body.appendChild(backdrop);
  document.body.appendChild(closeBtn);

  let openCard = null;

  SITE_CONTENT.systems.forEach((sys) => {
    const front = el("div", { class: "system-face front" }, [
      el("img", { src: sys.image, alt: sys.title }),
      (() => { const t = el("div", { class: "system-title" }); t.textContent = sys.title; return t; })(),
    ]);
    const back = el("div", { class: "system-face back" });
    back.textContent = sys.backText;

    const inner = el("div", { class: "system-card-inner" }, [front, back]);
    const card = el("div", { class: "system-card" }, [inner]);

    card.addEventListener("click", () => {
      if (openCard) return;
      openCard = { card, inner };
      expand(card, inner);
    });

    row.appendChild(card);
  });

  function expand(card, inner) {
    const first = card.getBoundingClientRect();
    card._originalRect = { top: first.top, left: first.left, width: first.width, height: first.height };

    card.classList.add("is-expanded");
    document.body.style.overflow = "hidden";
    backdrop.classList.add("visible");

    const last = {
      width: Math.min(window.innerWidth * 0.8, 560),
      height: Math.min(window.innerHeight * 0.8, 560),
    };
    last.top = (window.innerHeight - last.height) / 2;
    last.left = (window.innerWidth - last.width) / 2;

    // Start the fixed card at its original screen position/size...
    Object.assign(card.style, {
      top: first.top + "px",
      left: first.left + "px",
      width: first.width + "px",
      height: first.height + "px",
    });
    // eslint-disable-next-line no-unused-expressions
    card.offsetHeight; // force reflow
    // ...then transition it to the centered, enlarged target.
    Object.assign(card.style, {
      top: last.top + "px",
      left: last.left + "px",
      width: last.width + "px",
      height: last.height + "px",
    });

    const onExpandEnd = (e) => {
      if (e.propertyName !== "width") return;
      card.removeEventListener("transitionend", onExpandEnd);
      inner.classList.add("flipped");
      closeBtn.classList.add("visible");
    };
    card.addEventListener("transitionend", onExpandEnd);
  }

  function collapse() {
    if (!openCard) return;
    const { card, inner } = openCard;
    closeBtn.classList.remove("visible");
    inner.classList.remove("flipped");

    const onFlipEnd = (e) => {
      if (e.propertyName !== "transform") return;
      inner.removeEventListener("transitionend", onFlipEnd);

      const original = { ...card._originalRect };
      Object.assign(card.style, {
        top: original.top + "px",
        left: original.left + "px",
        width: original.width + "px",
        height: original.height + "px",
      });

      const onCollapseEnd = (ev) => {
        if (ev.propertyName !== "width") return;
        card.removeEventListener("transitionend", onCollapseEnd);
        card.classList.remove("is-expanded");
        card.removeAttribute("style");
        backdrop.classList.remove("visible");
        document.body.style.overflow = "";
        openCard = null;
      };
      card.addEventListener("transitionend", onCollapseEnd);
    };
    inner.addEventListener("transitionend", onFlipEnd);
  }

  closeBtn.addEventListener("click", collapse);
  backdrop.addEventListener("click", collapse);
}

// ---------- Populate static text + boot ----------
function populateText() {
  const sections = [
    ["#screen-photos", SITE_CONTENT.photoCarousel],
    ["#screen-audio", SITE_CONTENT.audioSpectrogram],
    ["#screen-learnings", SITE_CONTENT.learningsCarousel],
    ["#screen-systems", { heading: "Systems" }],
  ];
  for (const [sel, data] of sections) {
    const root = document.querySelector(sel);
    const heading = root.querySelector(".screen-heading");
    if (heading && data.heading) heading.textContent = data.heading;
    const caption = root.querySelector(".caption");
    if (caption && data.caption) caption.textContent = data.caption;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  populateText();
  createCarousel(document.getElementById("photo-carousel"), SITE_CONTENT.photoCarousel.items, "media");
  createCarousel(document.getElementById("learnings-carousel"), SITE_CONTENT.learningsCarousel.items, "text");
  setupAudioScreen();
  setupSystems();

  const container = document.getElementById("scroll-container");
  const hint = document.getElementById("scroll-hint");
  container.addEventListener("scroll", () => {
    hint.style.opacity = container.scrollTop < 40 ? "0.7" : "0";
  });
});
