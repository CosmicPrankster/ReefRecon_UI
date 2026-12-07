// All page content lives here. Add/replace media by dropping files into
// assets/images, assets/video, or assets/audio, then updating the paths
// below. No HTML/JS editing needed for ordinary content changes.

const SITE_CONTENT = {
  photoCarousel: {
    heading: "Field Documentation",
    caption: "Text making point of photo",
    items: [
      { type: "image", src: "assets/images/photo1.jpg", alt: "Photo 1" },
      { type: "image", src: "assets/images/photo2.jpg", alt: "Photo 2" },
      { type: "image", src: "assets/images/photo3.jpg", alt: "Photo 3" },
      // Video example (uncomment and point at a real file to use):
      // { type: "video", src: "assets/video/clip1.mp4" },
    ],
  },

  audioSpectrogram: {
    heading: "Listening to the Reef",
    caption: "Text of when/where for recording",
    unprocessed: {
      label: "unprocessed",
      audio: "assets/audio/unprocessed.wav",
      spectrogram: "assets/images/spectrogram_unprocessed.png",
    },
    processed: {
      label: "processed",
      audio: "assets/audio/processed.wav",
      spectrogram: "assets/images/spectrogram_processed.png",
    },
  },

  learningsCarousel: {
    heading: "Learnings",
    items: [
      "Learning one goes here.",
      "Learning two goes here.",
      "Learning three goes here.",
    ],
  },

  systems: [
    {
      id: "system-1",
      title: "System 1",
      image: "assets/images/system1.jpg",
      backText: "Describe system 1 here.",
    },
    {
      id: "system-2",
      title: "System 2",
      image: "assets/images/system2.jpg",
      backText: "Describe system 2 here.",
    },
    {
      id: "system-3",
      title: "System 3",
      image: "assets/images/system3.jpg",
      backText: "Describe system 3 here.",
    },
  ],
};
