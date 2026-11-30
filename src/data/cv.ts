// All CV content lives here, so updating the site means editing this file only.

export const profile = {
  name: "Rolands Prohorovs",
  role: "Software Developer",
  location: "Lahti, Finland",
  email: "roland.prohorov@inbox.lv",
  linkedin: "https://www.linkedin.com/in/rolands-prohorovs-877425326",
  github: "https://github.com/Rolands-Prohorovs",
  study: "Industrial IT, LAB University of Applied Sciences",
};

export type Project = {
  id: string;
  title: string;
  client: string;
  kind: string;
  period: string;
  status: "In progress" | "Completed";
  summary: string;
  role: string;
  highlights: string[];
  stack: string[];
};

export const thesis: Project = {
  id: "thesis",
  title: "Lahti Newcomer Guide",
  client: "Rotary Club Lahti International",
  kind: "Bachelor's thesis",
  period: "Oct 2026 – Feb 2027",
  status: "In progress",
  summary:
    "A mobile-first web guide that helps international students settle into Lahti: official, sourced answers on studying and living in the city, plus a gamified progress system that turns the first weeks into small, achievable steps.",
  role: "Frontend lead in a two-person team, working directly with the client.",
  highlights: [
    "Built a multi-city architecture where adding a new city or university is a new content folder, not new code",
    "Every page is generated from schema-validated content, so a missing field or broken internal link fails the build",
    "English and Finnish versions, with a build-time check that keeps both languages in sync",
    "Gamified onboarding: a must-do checklist, daily tasks from a tiered pool, XP levels and a city-wide league",
    "Account flows (register, log in, delete) built against a mock API while co-designing the REST contract with the backend",
    "Node.js and PostgreSQL backend with session cookies, rate limiting and streak logic",
  ],
  stack: ["Astro", "React", "TypeScript", "Node.js", "PostgreSQL", "REST API", "i18n"],
};

export const projects: (Project & { logo: "peikko" | "seul" | "museum" })[] = [
  {
    id: "peikko",
    logo: "peikko",
    title: "Precast Wall Designer",
    client: "Peikko Group",
    kind: "Company collaboration",
    period: "Feb 2026 – Aug 2026",
    status: "Completed",
    summary:
      "A web-based engineering application for designing and calculating precast concrete wall elements.",
    role: "Full-stack developer in the Peikko development team.",
    highlights: [
      "Developed frontend and backend features in C#, .NET and Blazor WebAssembly",
      "Implemented engineering calculation functionality",
      "Built and extended REST API endpoints and wired calculation results into the UI",
      "Added localization and runtime language switching for multiple languages",
      "Translated engineering requirements into working software with the team, using Azure DevOps and Git",
    ],
    stack: ["C#", ".NET", "Blazor WebAssembly", "REST API", "Azure DevOps", "Git"],
  },
  {
    id: "seul",
    logo: "seul",
    title: "SEUL",
    client: "Gamer matchmaking platform",
    kind: "Company collaboration",
    period: "Sep 2025 – Jan 2026",
    status: "Completed",
    summary:
      "A full-stack web application that helps gamers find players, build teams and connect through gaming opportunities.",
    role: "Scrum Master and developer in a three-person team.",
    highlights: [
      "Coordinated tasks and progress as Scrum Master",
      "Developed REST API functionality for profiles, authentication, teams, join requests and job postings",
      "Implemented authentication with JWT and Google OAuth 2.0",
      "Deployed and maintained the application on Microsoft Azure with Azure DevOps CI/CD pipelines",
    ],
    stack: ["REST API", "JWT", "OAuth 2.0", "Microsoft Azure", "CI/CD", "Scrum"],
  },
  {
    id: "museum",
    logo: "museum",
    title: "Urajärvi Manor Museum",
    client: "Mobile application",
    kind: "University client project",
    period: "Jan 2025 – Apr 2025",
    status: "Completed",
    summary:
      "A cross-platform mobile application for Urajärvi Manor Museum, built as a university team project for a real client.",
    role: "Developer in a student team.",
    highlights: [
      "Built the cross-platform app with C# and .NET MAUI",
      "Developed and tested features in Visual Studio 2022",
      "Tested on Android using the Android Emulator",
      "Implemented the client's requirements together with the team",
    ],
    stack: ["C#", ".NET MAUI", "Android", "Visual Studio"],
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["C#", "TypeScript", "JavaScript", "SQL", "HTML & CSS"],
  },
  {
    group: "Frameworks",
    items: [".NET", "Blazor WebAssembly", ".NET MAUI", "Astro", "React", "Node.js"],
  },
  {
    group: "Backend & cloud",
    items: ["REST APIs", "PostgreSQL", "JWT & OAuth 2.0", "Microsoft Azure", "CI/CD pipelines"],
  },
  {
    group: "Ways of working",
    items: ["Scrum", "Azure DevOps", "Git", "Localization", "Client collaboration"],
  },
];

export const strengths = [
  { title: "Motivated to learn", text: "I pick up new stacks quickly, from Blazor to Astro and React." },
  { title: "Discipline", text: "Steady delivery alongside full-time studies and seasonal work." },
  { title: "Organised", text: "Comfortable running sprints and keeping a team's work visible." },
  { title: "Responsible", text: "Trusted with people's safety as a certified lifeguard." },
];

export const experience = [
  {
    role: "Lifeguard",
    place: "Liepāja, Latvia",
    period: "May – Sep 2026",
    details: "Provided first aid, monitored swimming areas, educated visitors on water safety and performed rescue duties.",
  },
  {
    role: "Bartender",
    place: "Restaurant Postman's House, Liepāja",
    period: "May – Aug 2025",
    details: "Prepared cocktails and other beverages; received and checked alcohol deliveries.",
  },
  {
    role: "Bartender",
    place: "Restaurant Postman's House, Liepāja",
    period: "Feb – Aug 2024",
    details: "Prepared cocktails and other beverages; received and checked alcohol deliveries.",
  },
  {
    role: "Dishwasher, Kitchen Assistant",
    place: "Restaurant Postman's House, Liepāja",
    period: "Jun – Aug 2023",
    details: "Washed dishes, assisted in the kitchen and kept it clean.",
  },
  {
    role: "Construction Worker",
    place: "ParketPartner, Oslo, Norway",
    period: "Aug 2022",
    details: "Installed parquet flooring.",
  },
  {
    role: "Groundskeeper, Kitchen Assistant, Construction Worker",
    place: "Verbelnieki Recreation Complex, Liepāja",
    period: "Jun – Jul 2022",
    details: "Assisted in the kitchen, mowed lawns and helped build a shed.",
  },
];

export const education = [
  {
    title: "Bachelor's degree, Industrial IT",
    place: "LAB University of Applied Sciences, Lahti, Finland",
    period: "2024 – present",
  },
  {
    title: "Secondary education",
    place: "Liepāja Rainis Secondary School, Latvia",
    period: "2022 – 2024",
  },
  {
    title: "Secondary education",
    place: "Liepāja Liedaga Secondary School, Latvia",
    period: "2012 – 2022",
  },
];

export const languages = [
  { name: "Russian", level: "Native", value: 100 },
  { name: "Latvian", level: "C1", value: 85 },
  { name: "English", level: "C1", value: 85 },
];

export const facts = [
  { label: "Based in", value: "Lahti, Finland" },
  { label: "Nationality", value: "Latvian" },
  { label: "Certification", value: "First aid certificate" },
  { label: "Driving licence", value: "Category B" },
];

// Study roadmap: Bachelor's Degree Programme in Industrial Information Technology, 240 cr.
// Status on 30 Nov 2026.
export const studies = {
  programme: "Industrial Information Technology",
  school: "LAB University of Applied Sciences",
  total: 240,
  completed: 153,
  inProgress: 46,
  asOf: "Nov 2026",
  stages: [
    {
      label: "Completed",
      tone: "done",
      items: [
        { name: "Designing & Implementing an IoT Pipeline", cr: 30 },
        { name: "Virtualization: Networks and Security", cr: 15 },
        { name: "Introduction to Industrial ICT Engineering", cr: 15 },
        { name: "Embedded Systems", cr: 9 },
        { name: "Practical training at Urajärvi, SEUL and Peikko", cr: 30 },
        { name: "Mathematics, physics and ICT science", cr: 15 },
        { name: "AI Series: GitHub", cr: 3 },
      ],
    },
    {
      label: "Now · ends Dec 2026",
      tone: "now",
      items: [
        { name: "DevOps Engineering", cr: 15 },
        { name: "Data and RDI as success factors", cr: 15 },
        { name: "Bachelor's thesis", cr: 15 },
      ],
    },
    {
      label: "Next · 2027",
      tone: "next",
      items: [
        { name: "Software and system architectures", cr: 6 },
        { name: "Cloud Fundamentals", cr: 5 },
        { name: "Custom AI Applications and API Interfaces", cr: 5 },
        { name: "Cryptography", cr: 5 },
        { name: "Ethical Hacking", cr: 5 },
        { name: "Network Traffic Analysis with Wireshark", cr: 5 },
        { name: "Fullstack Cybersecurity in Next.js", cr: 3 },
      ],
    },
  ],
};
