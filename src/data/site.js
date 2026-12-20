// Every word and number on the site lives here. Edit this file only.
export const site = {
  name: "Ankit Adhana",
  brand: "Adhana Wellness",
  location: "Dubai, UAE",
  whatsapp: "971528823702",
  whatsappDisplay: "+971 52 882 3702",
  instagram: "https://www.instagram.com/adhana.wellness",
  instagramHandle: "@adhana.wellness",

  // Section 1 — hero
  headline: ["Strong", "is a skill"],
  subline:
    "Coaching that treats strength as a skill you learn — posture, mobility and load, in that order.",

  // Oversized stat cells (honest numbers only)
  stats: [
    ["5+", "Years coaching"],
    ["06", "Areas of expertise"],
    ["04", "Certifications"],
    ["1:1", "Personal coaching, Dubai"],
  ],
  marquee: ["Strength", "Fat loss", "Muscle", "Posture", "Mobility", "Recovery"],

  // Section 2 — proof + method
  proof: ["5 years coaching", "K11", "MIFI", "PN Nutrition"],
  method: [
    ["Assess", "How you move, before how much you lift."],
    ["Build", "Progressive load on a body that can take it."],
    ["Sustain", "Habits and nutrition that survive real life."],
  ],

  // Section 3 — expertise index (photo swaps on hover / tap)
  expertise: [
    ["Strength & Conditioning", "/images/side.jpg"],
    ["Fat Loss Coaching", "/images/front.jpg"],
    ["Muscle Building", "/images/cap.jpg"],
    ["Posture Correction", "/images/back.jpg"],
    ["Mobility Training", "/images/window.jpg"],
    ["Rehabilitation-Based Exercise", "/images/portrait.jpg"],
  ],

  // Section 4 — credentials / outcomes, spec-sheet style
  credentials: [
    ["Coach", "Ankit Adhana — Founder, Adhana Wellness"],
    ["Experience", "5 years, Dubai"],
    ["Certified", "K11 · MIFI · Rehabilitation Training"],
    ["Nutrition", "PN Nutrition"],
    ["Also", "Pilates-based training"],
    ["Outcomes", "Fat loss · lean muscle · posture · energy"],
  ],

  // Section 5 — goal selector (prefills the WhatsApp message)
  goals: ["Build muscle", "Lose fat", "Get stronger", "Fix my posture"],
};

export function whatsappLink(goal) {
  const text = goal
    ? `Hi Ankit, I want to ${goal.toLowerCase()}. Can we talk about coaching?`
    : "Hi Ankit, I would like to know more about coaching.";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
