// All copy for the Adhana Wellness site — matched to the approved live site.
export const site = {
  name: "Ankit Adhana",
  brand: "Adhana Wellness",
  location: "Dubai, UAE",
  whatsapp: "971528823702",
  whatsappDisplay: "+971 52 882 3702",
  instagram: "https://www.instagram.com/adhana.wellness/",
  instagramHandle: "@adhana.wellness",

  nav: [
    ["Coach", "#coach"],
    ["Training", "#training"],
    ["Approach", "#approach"],
    ["Credentials", "#credentials"],
  ],

  hero: {
    label: "Personal Training — Dubai",
    sub: "Five years coaching people to build strength, lose fat and move better — structured, personalised training built around your body and your life.",
    meta: [
      ["5+", "Years coaching"],
      ["06", "Disciplines"],
      ["1:1", "In person — Dubai"],
    ],
  },

  marqueeOne: [
    "Strength",
    "Fat Loss",
    "Muscle",
    "Mobility",
    "Posture",
    "Rehab",
  ],
  marqueeTwo: [
    "Discipline",
    "Consistency",
    "Recovery",
    "Motivation",
    "Training",
  ],

  stats: [
    {
      label: "Years of coaching",
      value: "5",
      suffix: "+",
      foot: "Structured, personalised coaching — in person, in Dubai.",
    },
    {
      label: "Training disciplines",
      value: "06",
      foot: "Strength to rehab — one system, built around you.",
      filled: true,
    },
    {
      label: "Professional certifications",
      value: "04",
      suffix: "+",
      foot: "Science-based training, supported by formal education.",
    },
    {
      label: "Personal coaching",
      value: "1",
      suffix: ":1",
      foot: "Every session planned for your body, goals and lifestyle.",
    },
  ],

  services: [
    {
      top: "Personal Training",
      dots: 2,
      title: "Strength & Conditioning",
      copy: "Real, usable strength — progressive, structured programming.",
      img: "/images/strength.jpg",
    },
    {
      top: "Fat Loss",
      dots: 2,
      title: "Fat Loss Coaching",
      copy: "Sustainable fat loss. No crash diets, no quick fixes.",
      img: "/images/fat-loss.jpg",
    },
    {
      top: "Muscle",
      dots: 3,
      title: "Muscle Building",
      copy: "Lean muscle with the right stimulus, progression and recovery.",
      img: "/images/muscle.jpg",
    },
    {
      top: "Posture",
      dots: 2,
      title: "Posture Correction",
      copy: "Undo the desk. Rebuild balanced, confident posture.",
      img: "/images/posture.jpg",
    },
    {
      top: "Mobility",
      dots: 2,
      title: "Mobility Training",
      copy: "Move freely and pain-free, joint by joint.",
      img: "/images/mobility.jpg",
    },
    {
      top: "Rehab",
      dots: 3,
      title: "Rehabilitation Exercise",
      copy: "Rebuild strength and confidence after injury or setbacks.",
      img: "/images/rehab.jpg",
    },
  ],

  principles: [
    [
      "Built Around You",
      "Your body, your goals, your lifestyle. The plan adapts to you — not the other way around.",
    ],
    [
      "Proper Movement First",
      "Every exercise chosen and taught for how your body actually moves.",
    ],
    [
      "Structured Progression",
      "Planned steps forward — keep improving without plateauing or burning out.",
    ],
    [
      "Injury Prevention",
      "Safe, effective, science-based training that protects your joints while you get stronger.",
    ],
  ],

  certifications: [
    ["K11 School of Fitness Sciences", ""],
    ["Mission India Fit Institute", "MIFI"],
    ["Rehabilitation Training Certification", ""],
    ["PN Nutrition Certification", ""],
    ["Pilates-Based Training", "Practical experience"],
  ],

  results: [
    "Sustainable fat loss",
    "Lean muscle development",
    "Improved strength & mobility",
    "Better posture & movement",
    "More energy, better fitness",
  ],

  // PLACEHOLDERS ONLY — replace with real client stories before sharing.
  showTestimonials: true,
  testimonials: [
    {
      category: "Fat Loss",
      quote:
        "[ Client quote goes here — where they started, what changed, and how they were consistent. ]",
      name: "[ Client Name ]",
      result: "[ Result / timeframe — Dubai ]",
    },
    {
      category: "Strength & Muscle",
      quote:
        "[ Client quote goes here — where they started, what changed, and how they were consistent. ]",
      name: "[ Client Name ]",
      result: "[ Result / timeframe — Dubai ]",
      filled: true,
    },
    {
      category: "Mobility & Rehab",
      quote:
        "[ Client quote goes here — where they started, what changed, and how they were consistent. ]",
      name: "[ Client Name ]",
      result: "[ Result / timeframe — Dubai ]",
    },
  ],

  goals: [
    ["Fat Loss", "fat loss"],
    ["Build Muscle", "building muscle"],
    ["Strength", "strength & conditioning"],
    ["Mobility & Posture", "mobility and posture correction"],
    ["Rehab Training", "rehabilitation-based training"],
  ],
};

export function whatsappLink(goal) {
  const text = goal
    ? `Hi Ankit, I'd like to start training with you. My goal is ${goal}.`
    : "Hi Ankit, I'd like to start training with you.";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
