/** All site copy and contact details live here. */

type Site = {
  name: string;
  title: string;
  description: string;
  email: string;
  phone: string | null;
  location: string | null;
  linkedin: string | null;
  portrait: string | null;
};

export const site: Site = {
  name: "Mahroz Dawood",
  title: "Clinical Psychologist & CBT Therapist",
  description:
    "Mahroz Dawood is a Clinical Psychologist and CBT-focused therapist offering psychological support, career counselling and personal development.",

  // TODO: replace with the real address. The booking form sends to it.
  email: "hello@example.com",

  // Anything left as null stays hidden on the site until it is filled in.
  phone: null,
  location: null,
  linkedin: null,
  // TODO: add her real photo. Until then the About section shows an AI-generated
  // stand-in. Example: "/images/mahroz.jpg", with the file in public/images.
  portrait: null,
};

/** Ordered by priority, for search engines. */
export const keywords = [
  "Psychology",
  "Mental Health Awareness",
  "Behavioural Psychology",
  "Cognitive Psychology",
  "Psychological Research",
  "Human Behaviour",
  "Emotional Intelligence",
  "Personal Development",
  "Career Counselling",
  "Research Methodology",
  "Cognitive Behavioural Therapy (CBT)",
  "Communication",
  "Self-Awareness",
  "Qualitative Research",
  "Quantitative Research",
];

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const nav: NavItem[] = [
  { label: "Home", href: "#top" },
  {
    label: "About",
    href: "#about",
    children: [
      { label: "About Mahroz", href: "#about" },
      { label: "Research interests", href: "#research" },
      { label: "What to expect", href: "#expect" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    label: "Services",
    href: "#services",
    children: [
      { label: "Psychological support", href: "#services" },
      { label: "Career & personal growth", href: "#services" },
      { label: "Research & collaboration", href: "#services" },
    ],
  },
  { label: "Specialties", href: "#specialties" },
  { label: "Contact", href: "#book" },
];

export const benefits = [
  {
    art: "unstuck",
    title: ["Get", "unstuck"],
    text: "Notice negative thought patterns and learn to question the beliefs behind them.",
  },
  {
    art: "connect",
    title: ["Feel", "understood"],
    text: "Talk openly in a supportive space, about whatever you are working through.",
  },
  {
    art: "confidence",
    title: ["Gain", "confidence"],
    text: "Make decisions with more clarity, in your career and in your personal life.",
  },
  {
    art: "peace",
    title: ["Know", "yourself"],
    text: "Build self-awareness and emotional well-being that carry into daily life.",
  },
] as const;

export const services = [
  {
    art: "therapy",
    title: ["Psychological", "support & therapy"],
    text: "CBT-focused therapy to help you understand your thoughts, emotions and behaviour, and build practical ways forward.",
    points: [
      "Cognitive Behavioural Therapy (CBT)",
      "Challenging irrational beliefs",
      "Understanding negative thought patterns",
      "Behavioural assessment and modification",
      "Emotional well-being and self-awareness",
    ],
    action: "Book a session",
  },
  {
    art: "career",
    title: ["Career & personal", "development"],
    text: "Guidance and coaching for when you are choosing a direction, facing a change or ready to grow.",
    points: [
      "Career counselling and guidance",
      "Behavioural and career coaching",
      "Personal growth and self-improvement",
      "Confidence and decision-making",
      "Goal setting and personal development",
    ],
    action: "Book a session",
  },
  {
    art: "research",
    title: ["Research &", "collaboration"],
    text: "Open to conversations with students, researchers and organisations who share an interest in human behaviour.",
    points: [
      "Psychological and academic research",
      "Research methodology",
      "Qualitative research",
      "Quantitative research",
      "Data analysis",
    ],
    action: "Get in touch",
  },
] as const;

export const roles = [
  "Clinical Psychologist",
  "CBT Therapist",
  "Mental Health & Behavioural Specialist",
  "Career Counselling",
  "Personal Development",
  "Psychological Research",
];

export const skills = [
  {
    title: "Clinical",
    items: [
      "Clinical Psychology",
      "Cognitive Behavioural Therapy (CBT)",
      "Psychotherapy",
      "Mental Health",
      "Psychological Assessment",
      "Behavioural Therapy",
      "Counselling Psychology",
      "Behaviour Modification",
      "Psychological Intervention",
      "Emotional Intelligence",
    ],
  },
  {
    title: "Coaching",
    items: [
      "Career Counselling",
      "Career Development",
      "Life Coaching",
      "Personal Development",
      "Behavioural Coaching",
      "Self-Awareness",
      "Decision Making",
      "Goal Setting",
    ],
  },
  {
    title: "Research",
    items: [
      "Psychological Research",
      "Research Methodology",
      "Academic Research",
      "Qualitative Research",
      "Quantitative Research",
      "Data Analysis",
    ],
  },
];

export const about = [
  {
    title: "How I Work",
    text: "My work is centred on CBT. Together we look at how your thoughts, emotions and behaviour affect one another, then practise strategies you can use outside the session.",
  },
  {
    title: "A Supportive Environment",
    text: "My goal is a space where you can better understand yourself, work through your challenges, and develop healthier ways of thinking and behaving.",
  },
  {
    title: "Working Together",
    text: "Whether you are seeking psychological guidance, career counselling, or professional collaboration and research, I welcome meaningful conversations.",
  },
];

export const interests = [
  {
    title: "Clinical psychology",
    text: "Research into how psychological difficulties develop, and what helps people work through them.",
  },
  {
    title: "Cognition & behaviour",
    text: "How the way we interpret events shapes what we feel, and what we do next.",
  },
  {
    title: "Mental health awareness",
    text: "Making conversations about mental health clearer, kinder and easier to begin.",
  },
  {
    title: "Evidence-based practice",
    text: "Psychological interventions that are grounded in research and useful in everyday life.",
  },
  {
    title: "Human development",
    text: "How people grow, adapt and change through the different stages of their lives.",
  },
];

export const steps = [
  {
    title: "Get in touch",
    text: "Send a short message about what brings you here. A sentence or two is enough.",
  },
  {
    title: "First session",
    text: "We talk through your situation and what you would like to be different.",
  },
  {
    title: "Working together",
    text: "We explore the patterns involved and practise strategies that fit your life.",
  },
  {
    title: "Moving forward",
    text: "We review how things are going, and adjust your goals as you grow.",
  },
];

export const bookingOptions = [
  "Psychological support & CBT",
  "Career counselling",
  "Personal development",
  "Research or collaboration",
];

export const faqs = [
  {
    title: "What is Cognitive Behavioural Therapy?",
    text: "CBT is a structured, practical form of talking therapy. It looks at the links between thoughts, feelings and actions, and helps you change the patterns that keep a problem going.",
  },
  {
    title: "How do I know if therapy is right for me?",
    text: "You do not need to be in crisis. If something keeps weighing on you, or you simply want to understand yourself better, that is a good reason to start a conversation.",
  },
  {
    title: "Do you only work with mental health concerns?",
    text: "No. I also offer career counselling and coaching for confidence, decision-making, goal setting and personal growth.",
  },
  {
    title: "Can I contact you about research?",
    text: "Yes. I welcome messages about professional collaboration and psychological research. Choose “Research or collaboration” in the form.",
  },
  {
    title: "How do I get started?",
    text: "Fill in the booking form with a few details. You can share as much or as little as you like at this stage.",
  },
];
