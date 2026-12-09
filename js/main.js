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

const PLAY_ICON = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
const PAUSE_ICON = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 5h4v14H6zM14 5h4v14h-4z" fill="currentColor"/></svg>';

// ---------- YouTube IFrame Player API (loaded once, lazily) ----------
let ytApiPromise = null;
function loadYouTubeAPI() {
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise((resolve) => {
    if (window.YT && window.YT.Player) { resolve(window.YT); return; }
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (previous) previous();
      resolve(window.YT);
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  });
  return ytApiPromise;
}

// ---------- Generic stacked carousel ----------
// items: { type: "image"|"video"|"youtube", src/id, alt, caption }
// onChange(item, index) is called whenever the active card changes
// (including once at setup), so a screen can show a per-item caption.
function createCarousel(container, items, onChange) {
  if (!items || items.length === 0) return;

  const cardEls = items.map((item) => {
    let content;
    if (item.type === "youtube") {
      content = el("div", { class: "yt-player" });
    } else if (item.type === "video") {
      content = el("video", { src: item.src, muted: "", playsinline: "", loop: "" });
    } else {
      content = el("img", { src: item.src, alt: item.alt || "" });
    }
    const card = el("div", { class: "carousel-card" }, [content]);

    if (item.type === "video") {
      card._onActivate = () => content.play().catch(() => {});
      card._onDeactivate = () => content.pause();
    } else if (item.type === "youtube") {
      card._onActivate = () => {
        if (card._ytPlayer) {
          card._ytPlayer.mute();
          card._ytPlayer.playVideo();
        } else {
          card._pendingAutoplay = true;
        }
      };
      card._onDeactivate = () => {
        card._pendingAutoplay = false;
        if (card._ytPlayer) card._ytPlayer.pauseVideo();
      };
    }
    return card;
  });

  cardEls.forEach((c) => container.appendChild(c));

  // Create YouTube players only after their cards are in the live DOM.
  items.forEach((item, i) => {
    if (item.type !== "youtube") return;
    const card = cardEls[i];
    const target = card.querySelector(".yt-player");
    loadYouTubeAPI().then((YT) => {
      card._ytPlayer = new YT.Player(target, {
        videoId: item.id,
        playerVars: { playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
          onReady: (e) => {
            e.target.mute();
            if (card._pendingAutoplay) e.target.playVideo();
          },
        },
      });
    });
  });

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
      if (offset === 0) { if (card._onActivate) card._onActivate(); }
      else if (card._onDeactivate) card._onDeactivate();
    });
    dotEls.forEach((d, i) => d.classList.toggle("active", i === active));
    if (onChange) onChange(items[active], active);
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

// ---------- Audio + spectrogram screen (multiple tracks) ----------
function setupAudioScreen() {
  const tracks = SITE_CONTENT.audioTracks;
  const audio = document.getElementById("audio-el");
  const img = document.getElementById("spectrogram-img");
  const spectrogramBox = document.getElementById("spectrogram-box");
  const playhead = document.getElementById("spectrogram-playhead");
  const playBtn = document.getElementById("play-btn");
  const scrubTrack = document.getElementById("scrub-track");
  const fill = document.getElementById("scrub-fill");
  const handle = document.getElementById("scrub-handle");
  const toggle = document.getElementById("process-toggle");
  const toggleWrap = document.getElementById("toggle-wrap");
  const noToggleNote = document.getElementById("no-toggle-note");
  const labelUnprocessed = document.getElementById("label-unprocessed");
  const labelProcessed = document.getElementById("label-processed");
  const captionEl = document.getElementById("track-caption");
  const prevBtn = document.getElementById("track-prev");
  const nextBtn = document.getElementById("track-next");
  const dotsWrap = document.getElementById("track-dots");

  const dotEls = tracks.map(() => el("span", { class: "carousel-dot" }));
  dotEls.forEach((d) => dotsWrap.appendChild(d));

  let trackIndex = 0;
  let processed = false; // which version of the current track is selected

  function currentVersion() {
    const t = tracks[trackIndex];
    return processed && t.hasToggle ? t.processed : t.unprocessed;
  }

  function applyVersion() {
    const t = tracks[trackIndex];
    const v = currentVersion();
    audio.pause();
    audio.src = v.audio;
    audio.currentTime = 0;
    img.src = v.spectrogram;
    fill.style.width = "0%";
    handle.style.left = "0%";
    playhead.style.left = "0%";
    playBtn.classList.remove("is-playing");
    playBtn.innerHTML = PLAY_ICON;

    captionEl.textContent = t.caption || "";
    toggleWrap.classList.toggle("hidden", !t.hasToggle);
    noToggleNote.classList.toggle("hidden", t.hasToggle);
    toggle.setAttribute("aria-checked", String(processed));
    labelUnprocessed.classList.toggle("active", !processed);
    labelProcessed.classList.toggle("active", processed);
    dotEls.forEach((d, i) => d.classList.toggle("active", i === trackIndex));
  }

  function goTrack(delta) {
    trackIndex = (trackIndex + delta + tracks.length) % tracks.length;
    processed = false;
    applyVersion();
  }

  prevBtn.addEventListener("click", () => goTrack(-1));
  nextBtn.addEventListener("click", () => goTrack(1));

  playBtn.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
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
    playhead.style.left = pct + "%";
  });

  function scrubTo(clientX) {
    const rect = scrubTrack.getBoundingClientRect();
    const pct = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    if (audio.duration) audio.currentTime = pct * audio.duration;
  }

  function dragSeek(getClientX) {
    return (e) => {
      scrubTo(getClientX(e));
      const move = (ev) => scrubTo(getClientX(ev));
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    };
  }

  scrubTrack.addEventListener("pointerdown", dragSeek((e) => e.clientX));
  // Scrub through the spectrogram itself, in sync with the audio.
  spectrogramBox.addEventListener("pointerdown", dragSeek((e) => e.clientX));

  toggle.addEventListener("click", () => {
    if (!tracks[trackIndex].hasToggle) return;
    processed = !processed;
    applyVersion();
  });

  applyVersion();
}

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

    const backChildren = [];

    const titleEl = el("p", { class: "back-title" });
    titleEl.textContent = sys.title;
    backChildren.push(titleEl);

    if (sys.backProblem) {
      const p = el("p", { class: "back-problem" });
      p.textContent = sys.backProblem;
      backChildren.push(p);
    }
    if (sys.backBullets && sys.backBullets.length) {
      const ul = el("ul", { class: "back-bullets" });
      sys.backBullets.forEach((b) => {
        const li = el("li");
        li.textContent = b;
        ul.appendChild(li);
      });
      backChildren.push(ul);
    }

    function backLine(label, text) {
      if (!text) return;
      const p = el("p", { class: "back-line" });
      const strong = el("strong");
      strong.textContent = `${label}: `;
      p.appendChild(strong);
      p.appendChild(document.createTextNode(text));
      backChildren.push(p);
    }
    backLine("Next", sys.backNext);
    backLine(sys.backClosingLabel || "Thoughts", sys.backClosing);

    const back = el("div", { class: "system-face back" }, backChildren);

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
      width: Math.min(window.innerWidth * 0.8, 920),
      height: Math.min(window.innerHeight * 0.8, 920),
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
    ["#screen-audio", { heading: SITE_CONTENT.audioHeading }],
    ["#screen-learnings", SITE_CONTENT.learningsCarousel],
    ["#screen-systems", { heading: "Systems" }],
  ];
  for (const [sel, data] of sections) {
    const root = document.querySelector(sel);
    const heading = root.querySelector(".screen-heading");
    if (heading && data.heading) heading.textContent = data.heading;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  populateText();

  const photoCaption = document.querySelector("#screen-photos .caption");
  createCarousel(
    document.getElementById("photo-carousel"),
    SITE_CONTENT.photoCarousel.items,
    (item) => { photoCaption.textContent = item.caption || ""; },
  );

  const learningsCaption = document.getElementById("learnings-caption");
  createCarousel(
    document.getElementById("learnings-carousel"),
    SITE_CONTENT.learningsCarousel.items,
    (item, index) => {
      learningsCaption.innerHTML = "";
      const headline = el("p", { class: "learning-headline" });
      headline.textContent = `${index + 1}. ${item.headline || ""}`;
      const body = el("p", { class: "learning-body" });
      body.textContent = item.body || "";
      learningsCaption.appendChild(headline);
      learningsCaption.appendChild(body);
    },
  );

  setupAudioScreen();
  setupSystems();

  const container = document.getElementById("scroll-container");
  const hint = document.getElementById("scroll-hint");
  container.addEventListener("scroll", () => {
    hint.style.opacity = container.scrollTop < 40 ? "0.7" : "0";
  });
});
