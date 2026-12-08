import {
  ListChecks,
  Layers,
  MessageSquareText,
  FileCheck2,
  FileSearch,
  BrainCircuit,
  FileSignature,
  HelpCircle,
  PenLine,
  ScanLine,
  MessagesSquare,
  Repeat,
} from "lucide-react";

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/pricing", label: "Pricing" },
  { to: "/ai-study", label: "AI Study" },
];

export const FEATURES = [
  {
    slug: "mcq-solver",
    icon: ListChecks,
    accent: "teal",
    title: "MCQ Solver",
    tagline: "Bubble-sheet practice",
    desc: "Pick a past paper and a digital bubble sheet pops up beside the question paper. Solve it like the real exam, then tap Review Wrong Answers to see exactly why the right option is right.",
  },
  {
    slug: "flashcards",
    icon: Layers,
    accent: "blue",
    title: "Flashcards & Quizzes",
    tagline: "Revision that adapts",
    desc: "Smart decks that reshuffle around what you keep forgetting, with rapid-fire quizzes that match your pace.",
  },
  {
    slug: "ai-chat",
    icon: MessageSquareText,
    accent: "lavender",
    title: "AI Chat",
    tagline: "Past papers on tap",
    desc: "A 24/7 text assistant wired into the past-paper database. Tag any paper with @ — like “@Physics 5054 · 2024” — and ask it to solve Q1(b) from that exact paper.",
  },
  {
    slug: "ai-checker",
    icon: FileCheck2,
    accent: "coral",
    title: "AI Checker",
    tagline: "CAIE mark-scheme checking",
    desc: "Upload written answers and get line-by-line marking against the official CAIE marking schemes — the same schemes examiners use, so accuracy is exceptionally high.",
  },
  {
    slug: "past-paper-checker",
    icon: FileSearch,
    accent: "yellow",
    title: "Past Paper Checker",
    tagline: "Built on real CAIE papers",
    desc: "Check complete O & A Level past papers against official CAIE marking schemes — and see exactly where marks were lost, topic by topic.",
  },
  {
    slug: "ai-study",
    icon: BrainCircuit,
    accent: "spectral",
    title: "AI Study Feature",
    tagline: "The flagship",
    flagship: true,
    desc: "Turn any past paper into a live AI study session — questions one by one, instant analysis, and follow-ups until you master it.",
  },
];

export const STATS = [
  { value: "50,000+", label: "Questions solved" },
  { value: "98.4%", label: "Mark-scheme accuracy" },
  { value: "40+", label: "O & A Level subjects" },
  { value: "24/7", label: "AI tutor availability" },
];

// Monthly PKR pricing — update amounts here when real pricing changes.
export const PLANS = [
  {
    id: "starter",
    name: "Starter",
    monthly: 0,
    blurb: "Feel the platform before you commit.",
    cta: "Start Free",
    features: [
      "3 flashcard sets",
      "2 quizzes per day",
      "1 AI study session per week",
      "20 chat assistant messages per day",
      "5 MCQ wrong-answer reviews per week",
    ],
  },
  {
    id: "pro",
    name: "Pro Student",
    monthly: 3000,
    flagship: true,
    blurb: "Healthy limits for serious daily preparation.",
    cta: "Go Pro",
    features: [
      "25 flashcard sets",
      "20 quizzes per day",
      "10 AI study sessions per week",
      "300 chat assistant messages per day",
      "100 MCQ wrong-answer reviews per month",
      "CAIE mark-scheme answer checking",
    ],
  },
  {
    id: "scholar",
    name: "Scholar Mastery",
    monthly: 5000,
    blurb: "Very high limits for students chasing A* grades.",
    cta: "Become a Scholar",
    features: [
      "Unlimited flashcard sets",
      "Unlimited quizzes",
      "Unlimited AI study sessions",
      "Unlimited chat assistant",
      "Unlimited MCQ wrong-answer reviews",
      "Priority support + handwriting scan",
    ],
  },
];

export const MATRIX = [
  { label: "Flashcard sets", values: ["3", "25", "Unlimited"] },
  { label: "Quizzes", values: ["2 / day", "20 / day", "Unlimited"] },
  { label: "AI study sessions", values: ["1 / week", "10 / week", "Unlimited"] },
  { label: "Chat assistant", values: ["20 msgs / day", "300 msgs / day", "Unlimited"] },
  { label: "MCQ wrong-answer reviews", values: ["5 / week", "100 / month", "Unlimited"] },
  { label: "Bubble-sheet MCQ practice", values: ["10 Qs / day", "Unlimited", "Unlimited"] },
  { label: "CAIE mark-scheme checking", values: ["—", "Included", "Included + handwriting"] },
];

export const FAQS = [
  {
    q: "Who is Blackboard AI for?",
    a: "Exclusively Cambridge O & A Level students in Pakistan — every question, explanation and marking scheme is aligned to the CAIE syllabus and real past papers.",
  },
  {
    q: "What exactly is the AI Study Feature?",
    a: "You pick any O or A Level past paper and the AI turns it into a live study session — it asks you questions one by one, analyzes each answer, lets you ask follow-ups, and keeps going until the topic sticks.",
  },
  {
    q: "Can I switch or cancel my plan later?",
    a: "Anytime. Upgrade, downgrade or cancel from inside the app — your progress and mastery data always stay with you.",
  },
  {
    q: "Which subjects are covered?",
    a: "All major O & A Level subjects — Mathematics, Physics, Chemistry, Biology, Computer Science, Economics, Business and more, with new papers added every exam session.",
  },
  {
    q: "Is there a free way to try Pro Student?",
    a: "The Starter plan is free forever, and every new account gets a 7-day Pro Student trial — no card required.",
  },
];

export const COMPARISON = [
  { aspect: "Feedback on answers", old: "Days — waiting on a teacher", bb: "Seconds — examiner-style AI marking" },
  { aspect: "Practice material", old: "Random guesswork & guidebooks", bb: "Real CAIE past papers, analyzed" },
  { aspect: "Doubts at midnight", old: "Wait until the next class", bb: "24/7 AI Chat tutor" },
  { aspect: "Revision", old: "Rereading notes again", bb: "Adaptive flashcards & quizzes" },
  { aspect: "Progress tracking", old: "Gut feeling", bb: "Mastery dashboards & diagnostics" },
];

export const STUDY_STEPS = [
  { icon: FileSignature, title: "Select a past paper", desc: "Pick any board, subject and year." },
  { icon: HelpCircle, title: "AI asks questions", desc: "One by one, at your pace." },
  { icon: PenLine, title: "You answer", desc: "Type, speak or tap an option." },
  { icon: ScanLine, title: "AI analyzes", desc: "Examiner-style diagnosis, instantly." },
  { icon: MessagesSquare, title: "Ask follow-ups", desc: "Dig into anything unclear." },
  { icon: Repeat, title: "Continue & master", desc: "The loop repeats until it sticks." },
];

export const PAPERS = [
  {
    id: "phy-ol-24",
    board: "Cambridge O Level",
    subject: "Physics 5054",
    year: "2024",
    questions: [
      {
        q: "Define acceleration and state its SI unit.",
        marks: 2,
        topic: "Kinematics",
        points: [
          { text: "Rate of change of velocity (Δv ÷ t)", tokens: ["rate of change", "change in velocity", "velocity over time", "velocity/time", "velocity ÷"] },
          { text: "SI unit: m/s²", tokens: ["m/s"] },
        ],
        feedback:
          "Mark scheme 5054 awards one mark for “rate of change of velocity” and one for the unit m/s². Saying “speeding up” without the word rate loses the first mark.",
        followups: ["Show the model answer", "Try a 3-marker", "Common wording traps"],
      },
      {
        q: "Explain why velocity is a vector quantity but speed is a scalar quantity.",
        marks: 3,
        topic: "Vectors",
        points: [
          { text: "Velocity has direction; speed does not", tokens: ["direction"] },
          { text: "Both describe how fast an object moves (magnitude)", tokens: ["magnitude", "how fast", "rate of motion"] },
          { text: "Example, e.g. 20 m/s east vs 20 m/s", tokens: ["example", "east", "e.g"] },
        ],
        feedback:
          "The mark scheme wants direction tied explicitly to velocity, magnitude acknowledged, and a concrete example. Most students drop the example mark.",
        followups: ["Give me a mnemonic", "Another vector question", "Why do I lose marks here?"],
      },
    ],
  },
  {
    id: "chem-cam-23",
    board: "Cambridge O Level",
    subject: "Chemistry 5070",
    year: "2023",
    questions: [
      {
        q: "State what is meant by the term isotope.",
        marks: 2,
        topic: "Atomic Structure",
        points: [
          { text: "Same number of protons (same element)", tokens: ["proton"] },
          { text: "Different number of neutrons", tokens: ["neutron"] },
        ],
        feedback:
          "Mark scheme 5070: one mark for same protons / atomic number, one for different neutrons. “Different mass number” alone is not credited without mentioning neutrons.",
        followups: ["Show the model answer", "Isotope examples", "Try a harder one"],
      },
      {
        q: "Describe, in terms of particles, what happens when a solid is heated until it melts.",
        marks: 3,
        topic: "Kinetic Particle Theory",
        points: [
          { text: "Particles gain (kinetic) energy", tokens: ["energy"] },
          { text: "Vibrate faster until forces are overcome", tokens: ["vibrat", "forces", "overcome", "bonds"] },
          { text: "Arrangement becomes disordered / irregular", tokens: ["disorder", "irregular", "random", "arrangement"] },
        ],
        feedback:
          "Three independent marking points — energy, breaking forces, and disorder. “Particles move more” is too vague for the forces mark.",
        followups: ["Draw the particle diagram", "What about boiling?", "Mark-scheme phrasing"],
      },
    ],
  },
  {
    id: "bio-al-23",
    board: "Cambridge A Level",
    subject: "Biology 9700",
    year: "2023",
    questions: [
      {
        q: "State two functions of the rough endoplasmic reticulum.",
        marks: 2,
        topic: "Cell Structure",
        points: [
          { text: "Protein synthesis (ribosomes on its surface)", tokens: ["synthesis", "ribosom"] },
          { text: "Transport / processing of proteins", tokens: ["transport", "process", "fold", "package"] },
        ],
        feedback:
          "Mark scheme 9700 accepts synthesis and transport/processing of proteins — one mark each. Vague answers like “makes stuff” score zero.",
        followups: ["RER vs SER?", "Show the model answer", "Link to Golgi body"],
      },
      {
        q: "Explain why enzymes are described as biological catalysts.",
        marks: 3,
        topic: "Enzymes",
        points: [
          { text: "Speed up the rate of reaction", tokens: ["speed", "rate", "faster"] },
          { text: "Lower the activation energy", tokens: ["activation energy"] },
          { text: "Remain unchanged / not used up", tokens: ["unchanged", "not used", "reused", "not consumed"] },
        ],
        feedback:
          "9700 mark scheme: rate, activation energy and unchanged at the end — three separate marks. “Catalysts speed up reactions” alone scores only one.",
        followups: ["Induced fit vs lock & key", "Try a 4-marker", "Examiner tip"],
      },
    ],
  },
];

export const MASTERY = [
  { label: "Kinematics", value: 86 },
  { label: "Vectors", value: 72 },
  { label: "Atomic Structure", value: 91 },
  { label: "Electrolysis", value: 64 },
  { label: "Enzymes", value: 78 },
];
