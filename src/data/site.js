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
  nav: [["Coach", "#coach"], ["Training", "#training"], ["Approach", "#approach"], ["Credentials", "#credentials"]],
  hero: {
    label: "Personal Training — Dubai",
    sub: "Five years coaching people to build strength, lose fat and move better — structured, personalised training built around your body and your life.",
    meta: [["5+", "Years coaching"], ["06", "Disciplines"], ["1:1", "In person — Dubai"]],
  },
  marqueeOne: { words: ["Strength", "Fat Loss", "Muscle", "Mobility", "Posture", "Rehab"], stars: [["#b6e332","#ffb020","#ff7a59","#55a7ff","#a78bfa","#ff5c8a"],["#2fd4c4","#b6e332","#ffb020","#ff7a59","#55a7ff","#a78bfa"]] },
  marqueeTwo: { words: ["Discipline", "Consistency", "Recovery", "Motivation", "Training"], stars: [["#ff5c8a","#2fd4c4","#b6e332","#ffb020","#ff7a59"],["#55a7ff","#a78bfa","#ff5c8a","#2fd4c4","#b6e332"]] },
  stats: [
    { label: "Years of coaching", value: "5", suffix: "+", foot: "Structured, personalised coaching — in person, in Dubai.", icon: "clock", color: "#b6e332" },
    { label: "Training disciplines", value: "06", foot: "Strength to rehab — one system, built around you.", icon: "dumbbell", color: "#ffb020" },
    { label: "Professional certifications", value: "04", suffix: "+", foot: "Science-based training, supported by formal education.", icon: "award", color: "#a78bfa" },
    { label: "Personal coaching", value: "1", suffix: ":1", foot: "Every session planned for your body, goals and lifestyle.", icon: "user", color: "#55a7ff" },
  ],
  // Core Training cards. color + icon drive the card overlay, popup theme
  // and goal-picker row. Popup copy is first-person from Ankit, based on
  // his own material — swap in his exact words here when he sends them.
  services: [
    {
      top: "Personal Training", title: "Strength & Conditioning",
      copy: "Real, usable strength — progressive, structured programming.",
      img: "/images/strength.jpg", icon: "dumbbell", color: "#b6e332",
      popup: {
        intro: "I build your strength the structured way — proper movement first, then progressive load your body can actually adapt to. No random workouts, no ego lifting.",
        steps: [
          ["Assess how you move", "We start with your current strength, mobility and training history, so the programme fits your body — not a template."],
          ["Master the main lifts", "Squat, hinge, push, pull and carry patterns, coached rep by rep until the technique is solid."],
          ["Progress with structure", "Load, reps and volume increase in planned steps, so you keep getting stronger without plateauing."],
          ["Protect the joints", "Accessory work and conditioning that build resilient muscles, tendons and posture around the big lifts."],
        ],
        focus: ["Progressive overload", "Technique coaching", "Conditioning", "Injury prevention"],
      },
    },
    {
      top: "Fat Loss", title: "Fat Loss Coaching",
      copy: "Sustainable fat loss. No crash diets, no quick fixes.",
      img: "/images/fat-loss.jpg", icon: "flame", color: "#ffb020",
      popup: {
        intro: "I coach fat loss you can keep. We train to protect your muscle, build habits around your real life, and lose fat at a pace that lasts — no crash diets, no quick fixes.",
        steps: [
          ["Set a realistic target", "We look at where you are now and agree a sustainable pace for your body, schedule and lifestyle."],
          ["Train to keep muscle", "Strength training stays central, so the weight you lose is fat — not the muscle that keeps you strong."],
          ["Build the habits", "Simple, repeatable nutrition and daily-movement habits you can actually stick to in Dubai life."],
          ["Track and adjust", "Regular check-ins on progress, energy and consistency, and we adjust the plan before you stall."],
        ],
        focus: ["Sustainable habits", "Muscle retention", "Nutrition guidance", "Consistency coaching"],
      },
    },
    {
      top: "Muscle", title: "Muscle Building",
      copy: "Lean muscle with the right stimulus, progression and recovery.",
      img: "/images/muscle.jpg", icon: "bolt", color: "#ff7a59",
      popup: {
        intro: "I build lean muscle with the right stimulus, honest progression and proper recovery. Every session has a purpose, and every week builds on the last.",
        steps: [
          ["Find your starting point", "We assess your current physique, training age and weak points, then set the growth priorities."],
          ["Train each muscle properly", "Exercise selection and technique that actually target the muscle, with enough volume to grow."],
          ["Progress every week", "More load, more reps or better execution — planned progression so growth never stalls."],
          ["Eat and recover to grow", "Nutrition and recovery guidance that supports training, so the work in the gym turns into muscle."],
        ],
        focus: ["Hypertrophy training", "Progressive overload", "Nutrition for growth", "Recovery"],
      },
    },
    {
      top: "Posture", title: "Posture Correction",
      copy: "Undo the desk. Rebuild balanced, confident posture.",
      img: "/images/posture.jpg", icon: "posture", color: "#55a7ff",
      popup: {
        intro: "I undo what the desk does to you. We strengthen what's weak, open what's tight, and rebuild balanced, confident posture you don't have to think about.",
        steps: [
          ["Assess your posture", "We look at how you stand, sit and move to find the imbalances causing the slouch or the ache."],
          ["Open what's tight", "Targeted mobility for the chest, hips and upper back so your body can find a better position."],
          ["Strengthen what's weak", "Glutes, upper back and core work that holds you upright without effort."],
          ["Build it into your day", "Simple cues and habits for desk, driving and training, so good posture becomes automatic."],
        ],
        focus: ["Desk posture", "Upper-back strength", "Core stability", "Movement quality"],
      },
    },
    {
      top: "Mobility", title: "Mobility Training",
      copy: "Move freely and pain-free, joint by joint.",
      img: "/images/mobility.jpg", icon: "waves", color: "#2fd4c4",
      popup: {
        intro: "I help you move freely and pain-free, joint by joint. Better mobility means better training, better posture and a body that feels younger than it is.",
        steps: [
          ["Test every joint", "We check ankles, hips, spine and shoulders to see exactly where your movement is restricted."],
          ["Restore the range", "Controlled mobility work that opens stiff joints safely, without forcing anything."],
          ["Strengthen the new range", "Strength in the positions you gain, so the mobility actually stays with you."],
          ["Move better everywhere", "We carry it into your lifting and daily life, so you move well under load and at rest."],
        ],
        focus: ["Joint mobility", "Flexibility", "Movement quality", "Pain-free training"],
      },
    },
    {
      top: "Rehab", title: "Rehabilitation Exercise",
      copy: "Rebuild strength and confidence after injury or setbacks.",
      img: "/images/rehab.jpg", icon: "heart", color: "#a78bfa",
      popup: {
        intro: "I rebuild your strength and confidence after injury or setbacks — carefully, progressively, and with proper movement at the centre of everything.",
        steps: [
          ["Understand the injury", "We start from your history and current limits, and train around what needs protecting."],
          ["Restore movement first", "Gentle, controlled work to regain range and switch the right muscles back on."],
          ["Rebuild strength gradually", "Progressive loading the injured area can handle, step by step, without flaring it up."],
          ["Return with confidence", "We bridge you back to full training, stronger and more aware of how your body moves."],
        ],
        focus: ["Rehab-based exercise", "Gradual loading", "Confidence rebuilding", "Injury prevention"],
      },
    },
  ],
  principles: [
    ["Built Around You", "Your body, your goals, your lifestyle. The plan adapts to you — not the other way around.", "user", "#ff7a59"],
    ["Proper Movement First", "Every exercise chosen and taught for how your body actually moves.", "compass", "#55a7ff"],
    ["Structured Progression", "Planned steps forward — keep improving without plateauing or burning out.", "trending", "#b6e332"],
    ["Injury Prevention", "Safe, effective, science-based training that protects your joints while you get stronger.", "shield", "#a78bfa"],
  ],
  certifications: [
    ["K11 School of Fitness Sciences", ""],
    ["Mission India Fit Institute", "MIFI"],
    ["Rehabilitation Training Certification", ""],
    ["PN Nutrition Certification", ""],
    ["Pilates-Based Training", "Practical experience"],
  ],
  results: ["Sustainable fat loss", "Lean muscle development", "Improved strength & mobility", "Better posture & movement", "More energy, better fitness"],
  // PLACEHOLDERS ONLY — replace with real client stories before sharing,
  // or set showTestimonials: false to hide the section.
  showTestimonials: true,
  testimonials: [
    { category: "Fat Loss", quote: "[ Client quote goes here — where they started, what changed, and how Ankit kept them consistent. ]", name: "[ Client Name ]", result: "[ Result / timeframe — Dubai ]" },
    { category: "Strength & Muscle", quote: "[ Client quote goes here — the strength or muscle they built, and what structured coaching unlocked. ]", name: "[ Client Name ]", result: "[ Result / timeframe — Dubai ]", filled: true },
    { category: "Mobility & Rehab", quote: "[ Client quote goes here — how they move and feel now, and how training rebuilt their confidence. ]", name: "[ Client Name ]", result: "[ Result / timeframe — Dubai ]" },
  ],
  // [label, whatsapp goal text, icon, colour]
  goals: [
    ["Fat Loss", "fat loss", "flame", "#ffb020"],
    ["Build Muscle", "building muscle", "bolt", "#ff7a59"],
    ["Strength", "strength & conditioning", "dumbbell", "#b6e332"],
    ["Mobility & Posture", "mobility and posture correction", "waves", "#55a7ff"],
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
  const text = `Hi Ankit, I saw ${title} on your website and I'd like to know more about training with you.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
