export const profile = {
  name: "Syeda Amna Arslan",
  program: "BS Cyber Security",
  semester: "First Semester",
  university: "[Your University Name]",
  intro:
    "A first-semester Cyber Security student learning how systems are attacked, defended and kept trustworthy — one concept, lab and project at a time.",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export const interests = ["Sports", "Art & Calligraphy", "Reading", "Literary Writing & Delivery"];

export const skills = [
  { name: "E-commerce Skills", note: "Understanding online stores, customer flows and digital business tools." },
  { name: "Search Engine Optimization", note: "Improving how web content is found and ranked by search engines." },
  { name: "Time Management", note: "Planning study, projects and activities to meet deadlines." },
  { name: "Problem-Solving", note: "Breaking complex problems into clear, testable steps." },
];

export const learning = ["Networking fundamentals", "Linux basics", "Programming fundamentals", "Information security concepts"];

export const projects = [
  {
    title: "ShadowTrace",
    tagline: "Traffic & log monitoring platform",
    description:
      "A platform concept for tracing network traffic and system logs to detect suspicious activity. It aims to collect events in one place, highlight unusual patterns such as repeated failed logins or unexpected connections, and help users investigate what happened and when.",
    tags: ["Log analysis", "Threat detection", "Network monitoring"],
  },
  {
    title: "Vaultify",
    tagline: "Digital asset vault",
    description:
      "A digital vault for protecting digital assets by managing access and control. It focuses on deciding who can open what, keeping sensitive files and credentials organised, and making access permissions easy to review and revoke.",
    tags: ["Access control", "Data protection", "Security design"],
  },
];
