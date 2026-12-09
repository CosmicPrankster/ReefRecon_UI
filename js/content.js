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
      {
        type: "image", src: "assets/images/learning1.JPG",
        headline: "The diver is the loudest thing on the reef",
        body: "My own breathing was not overly dominant but definitely present. I only heard the reef between breaths, and any knock on the cable cut through everything.",
      },
      {
        type: "image", src: "assets/images/learning2.JPG",
        headline: "Timing matters more than hardware",
        body: "The night dive at the feeding station was loud and properly engaging. Day dives and snorkels were way quieter and pretty fleeting. Also had great sound off (what I think was) a small feeding station at 1600 right off the shore, but didn't get it recorded.",
      },
      {
        type: "image", src: "assets/images/learning3.JPG",
        headline: "People hear just noise until the sounds are explained",
        body: "Other divers were really into the idea, but I think mostly for the novelty. Without someone telling you what you're hearing, it's just noise.",
      },
      {
        // No distinct 4th photo was provided - reusing learning1.JPG as a
        // placeholder. Swap in a real image here whenever you have one.
        type: "image", src: "assets/images/learning1.JPG",
        headline: "The kit hid its own problems",
        body: "Turns out the hydrophone wasn't getting power, kit leaked. I don't have easy access to places where I can quick test some of this stuff (at the moment) and travelling to Tanzania each time is not feasible.",
      },
    ],
  },

  // backProblem is the bold one-line problem statement. backBullets are
  // plain bullets. backNext and backClosing render as their own lines
  // below the bullets (not bulleted); backClosingLabel is "Your thoughts"
  // or "From you" depending on who's being asked.
  systems: [
    {
      id: "system-1",
      title: "System 1 – Diver System",
      image: "assets/images/Diver_system_img.png",
      backProblem: "Divers spend hours on reefs and hear almost none of it.",
      backBullets: [
        "A single recreational diver uses and runs it themselves",
        "Could be great for rebreathers (no bubbles)",
        "Needs a quick pre-dive session so people know what they're listening to",
        "Could affect breathing and attention, I'm applying for PADI foundation but is unlikely",
      ],
      backNext: "better casing and battery system, and trying out two-hydrophone layouts",
      backClosingLabel: "Your thoughts",
      backClosing: "would scientific divers actually use a real-time rig to track down what's making a sound? What does it need to achieve for filmmakers or other potential groups?",
    },
    {
      id: "system-2",
      title: "System 2 – Snorkeller System",
      image: "assets/images/Snorkeler_system_img.png",
      backProblem: "Most people on a reef trip never dive and are even less aware/able to access these soundscapes.",
      backBullets: [
        "Buoy with one hydrophone hung a couple of metres down, and 4+ headphones for a snorkel group",
        "A great ecotourism activity, best at dusk",
      ],
      backNext: "prototype in the new year, aiming for 3 paid pilot sessions by [month]",
      backClosingLabel: "Your thoughts",
      backClosing: "do you have any other visitor facing sites (not aquarium or SixSenses) that you might be able to make an introduction with?",
    },
    {
      id: "system-3",
      title: "System 3 – Scientist System",
      image: "assets/images/scientist_system_img.jpeg",
      backProblem: "Most reef sounds come from animals no one's identified yet. You need to hear and see the source at the same time.",
      backBullets: [
        "Permanent listening station at a fixed spot",
        "4 hydrophones to work out where sounds come from",
        "Powered by a buoy at the surface?",
        "Synced video so sounds can be matched to species and behaviour later?",
        "Could sit at a restoration site to show what's coming back? Could incorporate the array into an artificial reef structure?",
        "Could become familiar with a reef soundscape like your backyard",
      ],
      backNext: "work out a pilot design and a site",
      backClosingLabel: "From you",
      backClosing: "would you be up for co-designing a pilot and going for funding together?",
    },
  ],
};
