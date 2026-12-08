// All page content lives here. Add/replace media by dropping files into
// assets/images or assets/audio, then updating the paths below. No
// HTML/JS editing needed for ordinary content changes.

const SITE_CONTENT = {
  photoCarousel: {
    heading: "Field Documentation",
    items: [
      { type: "youtube", id: "3t6m89hcHHs", caption: "Setup took 2 minutes" },
      { type: "youtube", id: "MEL-LG_AfUs", caption: "Placement was not uncomfortable although felt precarious and adds to overall kit." },
      { type: "image", src: "assets/images/setup_img.png", alt: "Setup", caption: "All in all, prep took 10 minutes before a dive." },
      { type: "youtube", id: "PABKH-Q1FBA", caption: "Entry felt precarious with hydrophone having to be held against chest" },
      { type: "youtube", id: "pwnLMFz5wsc", caption: "Kit was comfortable underwater not restricting movement. Adjusting volume was easy." },
      { type: "youtube", id: "CKBpUNACq8I", caption: "Cords hung low. Headphones played good sound level out." },
      { type: "youtube", id: "jc3KDV52DRo", caption: "Hydrophone was guided but this didn't produce discernible features for a non-expert." },
      { type: "youtube", id: "9Is2haUbggc", caption: "Prototype was also tested in a context closer to snorkelling" },
    ],
  },

  audioHeading: "Listening to the Reef",

  // Each track is one recording. hasToggle:true tracks have an
  // unprocessed/processed (_bal) pair; hasToggle:false tracks only
  // have one version, so the toggle is hidden for them.
  audioTracks: [
    {
      id: "000006",
      caption: "Night Dive, Feeding Station @ Mafia Island, Tanzania.",
      hasToggle: true,
      unprocessed: { audio: "assets/audio/000006.mp3", spectrogram: "assets/images/000006_spec.PNG" },
      processed: { audio: "assets/audio/000006_bal.wav", spectrogram: "assets/images/000006_bal_spec.PNG" },
    },
    {
      id: "000010",
      caption: "Night Dive, Feeding Station @ Mafia Island, Tanzania.",
      hasToggle: true,
      unprocessed: { audio: "assets/audio/000010.mp3", spectrogram: "assets/images/000010_spec.PNG" },
      processed: { audio: "assets/audio/000010_bal.wav", spectrogram: "assets/images/000010_bal_spec.PNG" },
    },
    {
      id: "000011",
      caption: "Night Dive, Feeding Station @ Mafia Island, Tanzania.",
      hasToggle: true,
      unprocessed: { audio: "assets/audio/000011.mp3", spectrogram: "assets/images/000011_spec.PNG" },
      processed: { audio: "assets/audio/000011_bal.wav", spectrogram: "assets/images/000011_bal_spec.PNG" },
    },
    {
      id: "000015",
      caption: "Night Dive, Feeding Station @ Mafia Island, Tanzania.",
      hasToggle: true,
      unprocessed: { audio: "assets/audio/000015.mp3", spectrogram: "assets/images/000015_spec.PNG" },
      processed: { audio: "assets/audio/000015_bal.wav", spectrogram: "assets/images/000015_bal_spec.PNG" },
    },
    {
      id: "dayDive",
      caption: "Day dive.",
      hasToggle: false,
      unprocessed: { audio: "assets/audio/dayDive.mp3", spectrogram: "assets/images/dayDive_spec.PNG" },
    },
    {
      id: "snork",
      caption: "Snorkel test.",
      hasToggle: false,
      unprocessed: { audio: "assets/audio/snork.mp3", spectrogram: "assets/images/snork_spec.PNG" },
    },
  ],

  learningsCarousel: {
    heading: "Learnings",
    items: [
      { type: "image", src: "assets/images/learning1.JPG", caption: "Perfect location and dedicated time is needed for the best progress of the work." },
      { type: "image", src: "assets/images/learning2.JPG", caption: "Levels of audio depended heavily on time of day. Night dive at the feeding station was clearly loud and engaging. Other contexts were fleeting and didn't add much. Had great sound from a small feeding station at 1600 (not dusk) right off the shore but it wasn't recorded." },
      { type: "image", src: "assets/images/learning3.JPG", caption: "Other divers were very interested in the concept but I suspect more because of the novelty. I believe this is from lack of awareness and attention towards underwater soundscapes. People hear noise until the sound is explained." },
    ],
  },

  systems: [
    {
      id: "system-1",
      title: "System 1 – Diver System",
      image: "assets/images/Diver_system_img.png",
      backIntro: "A system for a single recreational diver to use and operate.",
      backBullets: [
        "Could be great for rebreathers",
        "Needs a session before dive to help people understand what they're listening to",
        "Could affect breathing/attentional awareness of diver",
        "Next prototype - better casing, battery system, 2 hydrophones mounted on each shoulder",
      ],
    },
    {
      id: "system-2",
      title: "System 2 – Snorkeller System",
      image: "assets/images/Snorkeler_system_img.png",
      backIntro: "A buoyed system with 1 hydrophone and 4+ headphone outputs for snorkel groups",
      backBullets: [
        "A great ecotourism activity",
        "To be tested in the new year",
      ],
    },
    {
      id: "system-3",
      title: "System 3 – Scientist System",
      image: "assets/images/scientist_system_img.jpeg",
      backIntro: "A permanent listening station at a fixed location",
      backBullets: [
        "4 hydrophones for spatial localisation",
        "Powered by a buoy at the surface",
        "Potentially synched video for later annotation to identify specific sounds, species, and behaviours",
      ],
    },
  ],
};
