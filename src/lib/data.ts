export const personal = {
  name: "Arnim Goyal",
  initials: "AG",
  title: "Full Stack Developer",
  city: "Jaipur",
  country: "India",
  bio: "Enthusiast in building my project inventory.",
  highlightedParagraph: "Ideate. Research. Build. Document. Following these steps in improving my skills along with my project inventory.",
  stats: [
    { value: "2+", label: "YEARS CODING" },
    { value: "4+", label: "PROJECTS SHIPPED" },
    { value: "100+", label: "COFFEES" },
  ],
  email: "goyalarnim123@gmail.com",
  linkedin: "https://in.linkedin.com/in/arnim-goyal-4a11361b9",
  github: "https://github.com/arnimgoyal",
  year: "2024",
};

export const skills = [
  { name: "React",   label: "PROCESSOR", percent: 90 },
  { name: "Node.js", label: "RUNTIME",   percent: 75 },
  { name: "Python",  label: "LANGUAGE",  percent: 80 },
  { name: "Flutter", label: "MOBILE",    percent: 65 },
];

export const projects = [
  {
    id: "001",
    filename: "rosteriq.proj",
    title: "RosterIQ",
    description: "An AI-based operations analytics tool for rosters between hospitals and insurance companies.",
    stack: ["Python", "React", "ChromaDB"],
    url: "https://github.com/arnimgoyal",
  },
  {
    id: "002",
    filename: "ai-analyst.proj",
    title: "AI Analyst",
    description: "An AI-based data analysis tool which generates detailed reports to help businesses make good decisions.",
    stack: ["Python", "React", "SQL Server"],
    url: "https://github.com/arnimgoyal",
  },
  {
    id: "003",
    filename: "ai-chatbot.proj",
    title: "AI Chatbot",
    description: "An AI-based website chatbot which can be deployed on any website in a few single clicks.",
    stack: ["Python", "Weaviate", "HTML"],
    url: "https://github.com/arnimgoyal",
  },
  {
    id: "004",
    filename: "agentic-marketplace.proj",
    title: "Agentic Marketplace",
    description: "An agentic AI tool in Web3 that connects to a crypto wallet with multiple agents that communicate with each other.",
    stack: ["Node.js"],
    url: "https://github.com/arnimgoyal",
  },
];

export type Project = typeof projects[0];
export type Skill = typeof skills[0];
