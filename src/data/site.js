// All copy for the Adhana Wellness site — current design, updated 21 Dec 2026.
// Edit copy, colours, popup text and testimonials here; layout lives in
// src/pages/index.jsx and src/styles/globals.css.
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
    lede: "And it takes more than just showing up.",
    sub: "At Adhana Wellness, we believe fitness is built through intelligent training, consistency and the right guidance.",
    subTwo:
      "Led by Ankit Adhana, we create personalised training programmes designed around your body, your goals and your lifestyle to help you build strength, improve performance and achieve lasting results.",
    tagline: "Adhana Wellness — We Make A Difference.",
    meta: [
      ["5+", "Years coaching"],
      ["06", "Disciplines"],
      ["1:1", "In person — Dubai"],
    ],
  },
  marqueeOne: {
    words: ["Strength", "Fat Loss", "Muscle", "Mobility", "Posture", "Rehab"],
    stars: [
      ["#b6e332", "#ffb020", "#ff7a59", "#55a7ff", "#a78bfa", "#ff5c8a"],
      ["#2fd4c4", "#b6e332", "#ffb020", "#ff7a59", "#55a7ff", "#a78bfa"],
    ],
  },
  marqueeTwo: {
    words: ["Discipline", "Consistency", "Recovery", "Motivation", "Training"],
    stars: [
      ["#ff5c8a", "#2fd4c4", "#b6e332", "#ffb020", "#ff7a59"],
      ["#55a7ff", "#a78bfa", "#ff5c8a", "#2fd4c4", "#b6e332"],
    ],
  },
  stats: [
    {
      label: "YEARS OF COACHING",
      value: "5",
      suffix: "+",
      foot: "Structured and personalised coaching focused on strength, fitness and sustainable transformation.",
      icon: "clock",
      color: "#b6e332",
    },
    {
      label: "TRAINING DISCIPLINES",
      value: "06",
      foot: "A versatile approach to training that adapts to your goals, fitness level and individual needs.",
      icon: "dumbbell",
      color: "#ffb020",
    },
    {
      label: "PROFESSIONAL CERTIFICATIONS",
      value: "04",
      suffix: "+",
      foot: "Science-backed coaching supported by professional education and continuous learning.",
      icon: "award",
      color: "#a78bfa",
    },
    {
      label: "PERSONAL COACHING",
      value: "1",
      suffix: ":1",
      foot: "Every programme is tailored to your body, goals, lifestyle and individual progress.",
      icon: "user",
      color: "#55a7ff",
    },
  ],
  // Core Training cards. color + icon drive the card overlay, popup theme
  // and goal-picker row. Popup copy supplied by Manan, 30 Dec 2026.
  services: [
    {
      top: "Personal Training",
      title: "STRENGTH & CONDITIONING",
      copy: "Build strength, endurance and perform at your best.",
      img: "/images/strength.jpg",
      icon: "dumbbell",
      color: "#b6e332",
      popup: {
        intro:
          "Build strength through a structured approach that prioritises proper technique, progressive training and consistent improvement. Every workout has a purpose — helping you become stronger, fitter and more capable.",
        steps: [
          [
            "Understand your starting point",
            "We assess your fitness level, strength and movement patterns to create a programme suited to your needs.",
          ],
          [
            "Build the right foundation",
            "Master essential movements like squats, pushes, pulls and hinges with proper technique.",
          ],
          [
            "Progress with purpose",
            "Gradually increase weights, repetitions and intensity as your strength improves.",
          ],
          [
            "Develop lasting strength",
            "Combine resistance and conditioning exercises to improve endurance and overall fitness.",
          ],
        ],
        focus: [
          "Progressive Overload",
          "Proper Technique & Form",
          "Strength Development",
          "Conditioning & Endurance",
        ],
      },
    },
    {
      top: "Fat Loss",
      title: "FAT LOSS COACHING",
      copy: "Lose fat, preserve muscle and build lasting results.",
      img: "/images/fat-loss.jpg",
      icon: "flame",
      color: "#ffb020",
      popup: {
        intro:
          "Lose body fat while maintaining muscle and strength. Build sustainable habits through structured training and a realistic approach to nutrition.",
        steps: [
          [
            "Set realistic goals",
            "We assess your current fitness and lifestyle to set achievable fat-loss targets.",
          ],
          [
            "Preserve muscle",
            "Strength training helps maintain muscle while reducing body fat.",
          ],
          [
            "Build healthier habits",
            "Develop sustainable eating habits and daily activity that fit your lifestyle.",
          ],
          [
            "Track your progress",
            "We monitor your progress and adjust your programme to keep you moving forward.",
          ],
        ],
        focus: [
          "Sustainable Fat Loss",
          "Muscle Retention",
          "Nutrition Guidance",
          "Consistency & Progression",
        ],
      },
    },
    {
      top: "Muscle",
      title: "MUSCLE BUILDING",
      copy: "Lean muscle with the right stimulus, progression and recovery.",
      img: "/images/muscle.jpg",
      icon: "bolt",
      color: "#ff7a59",
      popup: {
        intro:
          "Build lean muscle through structured training, progressive overload and proper recovery. Every session is designed to support consistent growth and strength.",
        steps: [
          [
            "Assess your starting point",
            "We assess your physique, strength and training experience to identify your growth goals.",
          ],
          [
            "Train with precision",
            "Use targeted exercises and proper technique to stimulate muscle growth.",
          ],
          [
            "Progress consistently",
            "Gradually increase weights, repetitions and training intensity to keep building muscle.",
          ],
          [
            "Fuel and recover",
            "Support muscle growth with proper nutrition, recovery and adequate rest.",
          ],
        ],
        focus: [
          "Hypertrophy Training",
          "Progressive Overload",
          "Nutrition for Growth",
          "Recovery",
        ],
      },
    },
    {
      top: "Posture",
      title: "POSTURE CORRECTION",
      copy: "Improve alignment, correct imbalances and move better.",
      img: "/images/posture.jpg",
      icon: "posture",
      color: "#55a7ff",
      popup: {
        intro:
          "Improve your posture through targeted mobility and strengthening exercises. Build better alignment, reduce muscular imbalances and move with greater confidence.",
        steps: [
          [
            "Assess your posture",
            "We evaluate your posture and movement patterns to identify areas that need attention.",
          ],
          [
            "Improve mobility",
            "Target tight muscles and restricted movement through focused mobility exercises.",
          ],
          [
            "Strengthen key muscles",
            "Build upper-back, core and glute strength to support better posture.",
          ],
          [
            "Develop better habits",
            "Apply simple movement habits to maintain better posture throughout your day.",
          ],
        ],
        focus: [
          "Postural Alignment",
          "Mobility & Flexibility",
          "Core Stability",
          "Muscular Balance",
        ],
      },
    },
    {
      top: "Mobility",
      title: "MOBILITY TRAINING",
      copy: "Improve flexibility, joint mobility and freedom of movement.",
      img: "/images/mobility.jpg",
      icon: "waves",
      color: "#2fd4c4",
      popup: {
        intro:
          "Improve flexibility and joint movement through targeted exercises. Build better movement control and move with greater freedom and confidence.",
        steps: [
          [
            "Assess your mobility",
            "We assess your joint movement and flexibility to identify restrictions.",
          ],
          [
            "Improve your range",
            "Use controlled exercises to improve joint mobility and movement.",
          ],
          [
            "Build strength through movement",
            "Strengthen muscles through improved ranges of motion to support better movement.",
          ],
          [
            "Move with confidence",
            "Apply mobility training to your workouts and everyday activities.",
          ],
        ],
        focus: [
          "Joint Mobility",
          "Flexibility",
          "Movement Control",
          "Range of Motion",
        ],
      },
    },
    {
      top: "Rehab",
      title: "REHABILITATION EXERCISE",
      copy: "Rebuild strength, restore movement and regain confidence.",
      img: "/images/rehab.jpg",
      icon: "heart",
      color: "#a78bfa",
      popup: {
        intro:
          "Rebuild strength and movement after injury through carefully planned exercises. Progress gradually and regain confidence in your everyday movements.",
        steps: [
          [
            "Understand your needs",
            "We assess your movement, training history and limitations to plan suitable exercises.",
          ],
          [
            "Restore movement",
            "Use controlled exercises to improve mobility and movement in affected areas.",
          ],
          [
            "Rebuild strength",
            "Gradually increase resistance as your strength and movement improve.",
          ],
          [
            "Regain confidence",
            "Build towards everyday activities and regular training with greater confidence.",
          ],
        ],
        focus: [
          "Controlled Movement",
          "Gradual Progression",
          "Strength Development",
          "Functional Mobility",
        ],
      },
    },
  ],
  principles: [
    [
      "BUILT AROUND YOU",
      "Your body, goals and lifestyle shape your programme. Every plan is designed around your individual needs.",
      "user",
      "#ff7a59",
    ],
    [
      "MOVEMENT COMES FIRST",
      "We focus on proper technique and movement quality before increasing intensity.",
      "compass",
      "#55a7ff",
    ],
    [
      "PROGRESS WITH PURPOSE",
      "Every stage of your training builds on the last. Consistent progression leads to lasting results.",
      "trending",
      "#b6e332",
    ],
    [
      "TRAIN FOR LONGEVITY",
      "Build strength, improve mobility and develop better movement habits for the long run.",
      "shield",
      "#a78bfa",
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
  // PLACEHOLDERS ONLY — replace with real client stories before sharing,
  // or set showTestimonials: false to hide the section.
  showTestimonials: true,
  testimonials: [
    {
      category: "Fat Loss",
      quote:
        "[ Client quote goes here — where they started, what changed, and how Ankit kept them consistent. ]",
      name: "[ Client Name ]",
      result: "[ Result / timeframe — Dubai ]",
    },
    {
      category: "Strength & Muscle",
      quote:
        "[ Client quote goes here — the strength or muscle they built, and what structured coaching unlocked. ]",
      name: "[ Client Name ]",
      result: "[ Result / timeframe — Dubai ]",
      filled: true,
    },
    {
      category: "Mobility & Rehab",
      quote:
        "[ Client quote goes here — how they move and feel now, and how training rebuilt their confidence. ]",
      name: "[ Client Name ]",
      result: "[ Result / timeframe — Dubai ]",
    },
  ],
  // [label, whatsapp goal text, icon, colour]
  goals: [
    ["Fat Loss", "fat loss", "flame", "#ffb020"],
    ["Build Muscle", "building muscle", "bolt", "#ff7a59"],
    ["Strength", "strength & conditioning", "dumbbell", "#b6e332"],
    [
      "Mobility & Posture",
      "mobility and posture correction",
      "waves",
      "#55a7ff",
    ],
    ["Rehab Training", "rehabilitation-based training", "heart", "#a78bfa"],
  ],
};

export function whatsappLink(goal) {
  const text = goal
    ? `Hi Ankit, I'd like to start training with you. My goal is ${goal}.`
    : "Hi Ankit, I'd like to start training with you.";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

// Prefilled WhatsApp message for a Core Training popup.
export function whatsappDisciplineLink(title) {
  const name = title.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  const text = `Hi Ankit, I saw ${name} on your website and I'd like to know more about training with you.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
