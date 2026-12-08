export const site = {
  name: "Sharmi's Vaastu Griha",
  tagline: "Traditional Vaastu · Practical Interiors",
  motto: "Apka Ghar, Humara Protection",
  phone: "+91 9748444922",
  whatsapp: "919748444922",
  email: "sharmisdesigns@gmail.com",
  hours: "Mon–Sat, 08AM – 3PM IST",
  area: "Kolkata & West Bengal · Online consultations and site visits",
};

const u = (id, w = 1000, h = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const img = {
  living: u("photo-1646987916641-1f3c8992daa2", 1000, 1250),
  villa: u("photo-1704040686510-b747ff423ebb", 900, 1100),
  suite: u("photo-1663811397057-8bd306b4dcad", 900, 700),
  dining: u("photo-1583845112239-97ef1341b271", 900, 700),
  lux: u("photo-1745301558339-44eb3217d5da", 1000, 800),
  cozy: u("photo-1742319096901-b8dc2e2734cc", 900, 1100),
  open: u("photo-1745429523615-2a82c60bfc02", 900, 700),
  office: u("photo-1774953037913-af0cf688491a", 900, 700),
  lobby: u("photo-1758193783649-13371d7fb8dd", 900, 700),
  diya: u("photo-1794540314711-84165737db5b", 900, 1100),
  sun: u("photo-1613578519724-22fdb5d06388", 900, 1100),
  texture: u("photo-1774202471416-73445ce7cd32", 900, 900),
};

export const nav = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Vastu", href: "#vastu" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "FAQ", href: "#faq" },
];

export const stats = [
  { value: 200, suffix: "+", label: "Projects completed" },
  { value: 15, suffix: "+", label: "Years of practice" },
  { value: 98, suffix: "%", label: "Client satisfaction" },
];

export const marquee = [
  "Vastu Audit", "Residential Interiors", "Space Planning", "Commercial Spaces",
  "Material & Colour", "3D Visualization", "Online Consultation", "Site Visits",
];

export const pillars = [
  { title: "Rooted in Shastra", text: "Every recommendation traces back to classical Vastu principles — directions, elements and proportion — explained in plain language." },
  { title: "Designed for living", text: "Vastu and interiors are planned together, so the result is beautiful, practical and energetically balanced at the same time." },
  { title: "Remedies before rebuilding", text: "For existing flats we favour non-structural changes first: room use, furniture placement, colours and materials." },
];

export const services = [
  { icon: "⌂", title: "Residential Design", text: "Complete home transformation from concept to completion — blending your lifestyle with timeless spatial harmony." },
  { icon: "◎", title: "Vastu Consultation", text: "Ancient Vedic science of architecture applied to modern spaces. Align your home with the five elements for health, prosperity, and peace." },
  { icon: "⬡", title: "Commercial Spaces", text: "Offices, retail, and hospitality interiors designed for productivity, brand expression, and positive energy flow." },
  { icon: "◫", title: "Space Planning", text: "Precision floor plans that maximize functionality while respecting vastu principles and your aesthetic vision." },
  { icon: "◐", title: "Material & Colour", text: "Curated palettes, textures, and natural materials selected for both beauty and vastu-aligned elemental balance." },
  { icon: "◈", title: "3D Visualization", text: "Photorealistic renders so you experience your space before a single wall is touched." },
];

export const elementColors = {
  Water: "59, 130, 246",
  Space: "139, 92, 246",
  Air: "16, 185, 129",
  Fire: "239, 68, 68",
  Earth: "176, 112, 48",
};

// Direction copy beyond N/NE/E/SE is general Vastu guidance — review with the client before launch.
export const directions = [
  { key: "N", name: "North", sanskrit: "Uttara", element: "Water", meaning: "Career & Wealth", rooms: ["Living room", "Home office", "Cash & valuables"], tip: "Keep it open and light. Blues and greens support flow and opportunity." },
  { key: "NE", name: "North-East", sanskrit: "Ishanya", element: "Space", meaning: "Wisdom & Growth", rooms: ["Puja room", "Meditation corner", "Open sit-out"], tip: "The most sacred zone — keep it clutter-free, low and well-lit." },
  { key: "E", name: "East", sanskrit: "Purva", element: "Air", meaning: "Health & Family", rooms: ["Main entrance", "Living room", "Study"], tip: "Morning light here energises the whole home. Avoid heavy storage." },
  { key: "SE", name: "South-East", sanskrit: "Agneya", element: "Fire", meaning: "Energy & Passion", rooms: ["Kitchen", "Electrical panel", "Generator / inverter"], tip: "The natural home of the kitchen. Warm reds and oranges belong here." },
  { key: "S", name: "South", sanskrit: "Dakshina", element: "Fire", meaning: "Recognition & Rest", rooms: ["Bedroom", "Heavy storage", "Staircase"], tip: "Heavier, higher elements here bring stability and good sleep." },
  { key: "SW", name: "South-West", sanskrit: "Nairutya", element: "Earth", meaning: "Relationships & Stability", rooms: ["Master bedroom", "Wardrobes", "Locker"], tip: "Ground this zone with earthy tones and the heaviest furniture." },
  { key: "W", name: "West", sanskrit: "Paschima", element: "Space", meaning: "Gains & Creativity", rooms: ["Children's room", "Dining", "Study"], tip: "Good for focused work and for enjoying the fruits of effort." },
  { key: "NW", name: "North-West", sanskrit: "Vayavya", element: "Air", meaning: "Support & Movement", rooms: ["Guest room", "Garage", "Finished-goods store"], tip: "A zone of change — ideal for guests and things that move in and out." },
];

export const projects = [
  { title: "The Mehta Residence", place: "Mumbai, Maharashtra", tag: "Vastu Compliant", category: "Residential", area: "4,200 sq ft", img: img.lux, text: "A full Vastu-led renovation: the entrance moved to the East, the kitchen re-planned into the South-East and a calm, earthy palette throughout." },
  { title: "Serenity Villa", place: "Udaipur, Rajasthan", tag: "Complete Redesign", category: "Residential", area: "Villa", img: img.villa, text: "Soft daylight, layered neutrals and a living space oriented to catch the morning sun." },
  { title: "The Arora Suite", place: "Delhi NCR", tag: "Master Suite", category: "Residential", area: "Bedroom", img: img.suite, text: "A South-West master suite grounded with deep earth tones, low lighting and natural textiles." },
  { title: "Workspace Concept", place: "Design study", tag: "Office Lounge", category: "Concepts", area: "Commercial", img: img.office, text: "A concept for a calm, productive office lounge — seating in the South-West for stability, open flow toward the North-East." },
  { title: "Open-Plan Living", place: "Design study", tag: "Living + Kitchen", category: "Concepts", area: "Residential", img: img.open, text: "Living, dining and kitchen in one bright volume, with the cooking zone held in the South-East." },
  { title: "Annam Dining", place: "Bengaluru, Karnataka", tag: "Restaurant", category: "Commercial", area: "Hospitality", img: img.dining, text: "Warm wood, honest materials and a layout tuned for flow between kitchen and guests." },
];

export const steps = [
  { n: "I", title: "Vastu Audit", text: "We assess your existing space — directions, proportions, elements — to identify energy blocks and opportunities." },
  { n: "II", title: "Concept Design", text: "Floor plans, mood boards, and material palettes are crafted around both your lifestyle and vastu prescriptions." },
  { n: "III", title: "Execution", text: "Our trusted craftspeople bring the design to life with precision — every detail supervised by our team." },
  { n: "IV", title: "Energetic Finishing", text: "Final vastu remedies, sacred geometry elements, and a full walkthrough ensure your space is truly complete." },
];

export const testimonials = [
  { quote: "Vaastu Griha didn't just redesign our home — they transformed how it feels to live in it. Every morning feels lighter.", name: "Priya & Rajesh Sharma", city: "Pune", initials: "PS" },
  { quote: "The vastu audit revealed energy blocks I'd never considered. Within months of the changes, my business doubled. I'm a believer.", name: "Vikram Nair", city: "Kochi", initials: "VN" },
  { quote: "Their attention to detail is extraordinary. Every material, every direction, every colour was chosen with intention.", name: "Ananya Krishnamurthy", city: "Chennai", initials: "AK" },
];

export const faqs = [
  { q: "Do you provide Vastu consultation in Kolkata?", a: "Yes. We provide scheduled Vastu site visits in Kolkata and online consultations for clients across West Bengal." },
  { q: "Can you advise on an existing flat without major reconstruction?", a: "Yes. Our recommendations can consider your existing floor plan, room use, furniture placement, colours, materials, and practical non-structural improvements." },
  { q: "Do you offer online Vastu consultations?", a: "Yes. Online consultations are available using your floor plan, directions, photographs, and a discussion of your goals and concerns." },
  { q: "How can I book a consultation?", a: "Call +91 9748444922, email sharmisdesigns@gmail.com, message us on WhatsApp, or send an enquiry through the form below." },
];

export const quiz = [
  {
    q: "Which way does your main door face?",
    options: [
      { label: "North", score: 3, note: "A North entrance invites opportunity and steady wealth." },
      { label: "East", score: 3, note: "An East entrance welcomes morning light and good health." },
      { label: "West", score: 2, note: "A West entrance works well with the right threshold remedies." },
      { label: "South", score: 1, note: "A South entrance needs balancing — simple remedies go a long way." },
    ],
  },
  {
    q: "Where is your kitchen?",
    options: [
      { label: "South-East", score: 3, note: "Fire in its natural home — the ideal kitchen zone." },
      { label: "North-West", score: 2, note: "A workable alternative when the South-East isn't possible." },
      { label: "North-East", score: 0, note: "Fire in the water zone — worth a closer look." },
      { label: "Somewhere else", score: 1, note: "Placement of the stove and sink can rebalance this." },
    ],
  },
  {
    q: "Where do you sleep?",
    options: [
      { label: "South-West", score: 3, note: "Grounded and stable — the classic master bedroom zone." },
      { label: "South", score: 2, note: "Restful, with good support for deep sleep." },
      { label: "North-East", score: 0, note: "Too active for rest — better kept for prayer or study." },
      { label: "Not sure", score: 1, note: "We'll map it for you during the audit." },
    ],
  },
  {
    q: "How does the North-East corner look today?",
    options: [
      { label: "Open & light", score: 3, note: "Perfect — this is where clarity flows in." },
      { label: "A bit cluttered", score: 1, note: "Decluttering here is the quickest win in Vastu." },
      { label: "Toilet or store", score: 0, note: "A priority zone to remedy — usually without rebuilding." },
      { label: "Not sure", score: 1, note: "A floor plan and a compass reading will tell us." },
    ],
  },
];

export const quizResults = [
  { min: 10, title: "Beautifully aligned", text: "Your home already breathes with Vastu. A fine-tuning audit can polish the last few corners." },
  { min: 6, title: "Good bones, a few knots", text: "The foundations are strong — targeted, non-structural remedies can unlock a lot more harmony." },
  { min: 0, title: "Ready for a reset", text: "There's real energy waiting to be released. Most of it can be fixed without breaking a single wall." },
];

export const myths = [
  { myth: "Vastu means breaking walls.", fact: "Most of our remedies are non-structural — furniture, colours, room use and placement." },
  { myth: "A South-facing home is unlucky.", fact: "Every direction has strengths. A South entrance simply needs the right balancing." },
  { myth: "Vastu clashes with modern design.", fact: "Good Vastu is invisible. It shapes the plan; your style shapes the look." },
  { myth: "It only works for new construction.", fact: "Existing flats benefit just as much — we design around what's already there." },
];

export const dayPath = [
  { time: "6 AM", dir: "East", title: "Wake with the sun", text: "East windows let first light into living and study areas — the day starts bright." },
  { time: "10 AM", dir: "South-East", title: "Fire in the kitchen", text: "Morning sun warms the South-East, keeping the kitchen dry, bright and hygienic." },
  { time: "1 PM", dir: "South", title: "Shade at the peak", text: "Heavier walls and storage in the South shield the home from harsh noon heat." },
  { time: "5 PM", dir: "West", title: "Golden hour gathering", text: "The West glows in the evening — ideal for dining and slowing down together." },
  { time: "9 PM", dir: "South-West", title: "Rest, grounded", text: "The master bedroom in the South-West holds the calm, stable energy of the night." },
];

export const palettes = [
  { element: "Earth", mood: "Grounded · Stable", colors: ["#8a5a2b", "#b98a5e", "#d9bf9b", "#efe3cf"], materials: ["Terracotta", "Clay plaster", "Stone"], zone: "South-West" },
  { element: "Water", mood: "Flowing · Abundant", colors: ["#1f3b63", "#3b6aa0", "#8fb3d9", "#dde9f5"], materials: ["Glass", "Indoor water feature", "Blue linen"], zone: "North" },
  { element: "Fire", mood: "Warm · Energetic", colors: ["#8c2a1c", "#c4622d", "#e89b5a", "#f6d9b8"], materials: ["Copper", "Brass", "Warm lighting"], zone: "South-East" },
  { element: "Air", mood: "Fresh · Moving", colors: ["#2f5d4a", "#5d9278", "#a9cbb6", "#e3efe7"], materials: ["Cane & rattan", "Indoor plants", "Sheer drapes"], zone: "North-West" },
  { element: "Space", mood: "Open · Clear", colors: ["#4b3f72", "#7f74b5", "#c3bde3", "#f1eff9"], materials: ["Light woods", "Open shelving", "White oak"], zone: "North-East" },
];
