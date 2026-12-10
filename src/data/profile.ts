/**
 * ─────────────────────────────────────────────────────────────
 *  ALL PORTFOLIO CONTENT LIVES HERE.
 *  Every fact below comes from Asmae's resume. Anything marked
 *  `placeholder: true` (or containing "Add …") is a slot for you
 *  to fill in — placeholders render with a dashed outline so they
 *  are easy to spot, and disappear once you replace or delete them.
 * ─────────────────────────────────────────────────────────────
 */

export type ProjectVisual =
  | "irc"
  | "shell"
  | "philo"
  | "cpp"
  | "inception"
  | "database"
  | "web";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  category: string;
  stack: string[];
  summary: string;
  role: string;
  contributions: string[];
  features: string[];
  repo: string; // replace with the exact repository URL
  demo?: string; // optional live demo URL
  visual: ProjectVisual;
}

export interface SkillGroup {
  id: string;
  label: string;
  blurb: string;
  skills: { name: string; usedIn?: string[] }[];
  placeholder?: boolean;
}

export interface TimelineItem {
  kind: "education" | "experience" | "internship" | "hackathon" | "certification";
  title: string;
  org: string;
  period: string;
  detail?: string;
  current?: boolean;
  placeholder?: boolean;
}

export interface Achievement {
  title: string;
  detail: string;
  kind: "milestone" | "hackathon" | "challenge" | "certification" | "open-source";
  placeholder?: boolean;
}

export const profile = {
  firstName: "Asmae",
  lastName: "Alaoui",
  title: "Software Engineer",
  focus: "C/C++ · Systems · Full-stack web",
  school: "1337 Coding School (42 Network)",
  location: "Morocco",
  intro:
    "Building digital experiences through code, creativity, and problem-solving — from the socket up to the browser.",
  summary:
    "Software Engineering student at 1337 (42 Network) with a strong foundation in C/C++, system programming, algorithms, and problem solving. Also experienced in full-stack web development using React, TypeScript, Vite, Express.js, REST APIs, and Tailwind CSS, with collaborative project experience involving microservices, Docker, Docker Compose, and NGINX.",
  seeking:
    "Seeking a PFE / Research Assistant opportunity to contribute to innovative R&D projects while expanding expertise in C++, systems programming, and software engineering.",
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "French", level: "Professional" },
    { name: "English", level: "Professional working" },
  ],
  email: "asmae.aalaouii@gmail.com",
  phone: "+212 632721745",
  showPhone: false, // set to true to display your phone number in the contact section
  links: {
    github: "https://github.com/01Cosmos",
    githubHandle: "01Cosmos",
    linkedin: "https://www.linkedin.com/in/asmae-alaoui",
    linkedinHandle: "in/asmae-alaoui",
  },
  // Optional: path to a résumé PDF placed in /public (e.g. "/Asmae-Alaoui-CV.pdf")
  resumeUrl: "",
};

export const interests = [
  "Software architecture",
  "Networking",
  "Scalable systems",
];

/** The road to engineering — taken from the Education section of the resume. */
export const path = [
  { year: "2018", label: "Physical Sciences", note: "Bachelor's — Lycée Abi El Abass Sebti" },
  { year: "2020", label: "Economics & Management", note: "FSJES" },
  { year: "2022", label: "Computer Development", note: "Specialized Technician — ISGI" },
  { year: "Now", label: "Software Engineering", note: "1337 Coding School (42 Network)" },
];

export const principles = [
  {
    title: "Close to the metal",
    body: "I like knowing what the machine actually does — memory, processes, file descriptors and system calls — and writing C and C++ that respects it.",
  },
  {
    title: "Correct under pressure",
    body: "Threads, mutexes, many clients at once. I design for the hard cases first: race conditions, deadlocks and partial reads are part of the spec.",
  },
  {
    title: "Systems to screens",
    body: "The same care goes into a React interface and an Express API as into a C++ server. Knowing every layer, from the reverse proxy down to the socket, makes the whole stack easier to reason about.",
  },
  {
    title: "A wider lens",
    body: "Physics taught me to model problems, economics taught me to weigh trade-offs. Both shape how I approach software.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Programming Languages",
    blurb: "C and C++ are home. TypeScript and JavaScript for the web, and the rest when they fit.",
    skills: [
      { name: "C", usedIn: ["minishell", "philosophers"] },
      { name: "C++", usedIn: ["ft_irc", "cpp-modules"] },
      { name: "TypeScript", usedIn: ["ft_transcendence"] },
      { name: "JavaScript", usedIn: ["ft_transcendence"] },
      { name: "Python" },
      { name: "PHP" },
      { name: "C#" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend Development",
    blurb: "Typed, responsive interfaces that build fast.",
    skills: [
      { name: "React", usedIn: ["ft_transcendence"] },
      { name: "TypeScript", usedIn: ["ft_transcendence"] },
      { name: "Vite", usedIn: ["ft_transcendence"] },
      { name: "Tailwind CSS", usedIn: ["ft_transcendence"] },
    ],
  },
  {
    id: "backend",
    label: "Backend & Networking",
    blurb: "APIs and servers that speak protocols and survive many clients.",
    skills: [
      { name: "Express.js", usedIn: ["ft_transcendence"] },
      { name: "REST APIs", usedIn: ["ft_transcendence"] },
      { name: "Microservices", usedIn: ["ft_transcendence"] },
      { name: "TCP/IP", usedIn: ["ft_irc"] },
      { name: "Socket Programming", usedIn: ["ft_irc"] },
      { name: "Linux System Programming", usedIn: ["minishell"] },
    ],
  },
  {
    id: "tools",
    label: "Tools & Technologies",
    blurb: "The environment the code lives and ships in.",
    skills: [
      { name: "Linux", usedIn: ["minishell", "inception"] },
      { name: "Git" },
      { name: "Docker", usedIn: ["ft_transcendence", "inception"] },
      { name: "Docker Compose", usedIn: ["ft_transcendence", "inception"] },
      { name: "NGINX", usedIn: ["ft_transcendence", "inception"] },
    ],
  },
  {
    id: "core",
    label: "Core Concepts",
    blurb: "The fundamentals underneath everything else.",
    skills: [
      { name: "OOP", usedIn: ["ft_irc", "cpp-modules"] },
      { name: "Data Structures & Algorithms" },
      { name: "STL", usedIn: ["cpp-modules"] },
    ],
  },
  {
    id: "systems",
    label: "Systems",
    blurb: "Correctness when many things happen at once.",
    skills: [
      { name: "Multithreading", usedIn: ["philosophers"] },
      { name: "Synchronization", usedIn: ["philosophers"] },
      { name: "Memory Management", usedIn: ["minishell", "cpp-modules"] },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "ft_transcendence",
    name: "ft_transcendence",
    tagline: "A full-stack web app, built as a team on microservices.",
    category: "Full-stack web",
    stack: ["TypeScript", "React", "Vite", "JavaScript", "Express.js", "Tailwind CSS", "Docker", "NGINX"],
    summary:
      "A team-built web application with a React and TypeScript frontend and an Express.js backend, split into microservices and served behind an NGINX reverse proxy.",
    role: "Developer · team project · 1337 curriculum",
    contributions: [
      "Collaborated with a team to build a web application using React and TypeScript on the frontend and Express.js on the backend.",
      "Worked with a microservices-based architecture, REST APIs, Docker, and Docker Compose; configured NGINX as a reverse proxy.",
      "Used Tailwind CSS to build and style responsive user interfaces.",
    ],
    features: ["React + TypeScript frontend (Vite)", "Express.js backend", "Microservices architecture", "REST APIs", "Docker & Docker Compose", "NGINX reverse proxy", "Responsive UI with Tailwind CSS"],
    repo: "https://github.com/01Cosmos",
    visual: "web",
  },
  {
    id: "ft_irc",
    name: "ft_irc",
    tagline: "A multi-client IRC server, written from the socket up.",
    category: "Networking",
    stack: ["C++", "TCP/IP", "Socket Programming"],
    summary:
      "An Internet Relay Chat server that accepts many clients at once, authenticates them, and routes messages between users and channels.",
    role: "Developer · 1337 curriculum",
    contributions: [
      "Developed a multi-client IRC server with authentication, channels, and messaging.",
      "Applied OOP, socket programming, and protocol design.",
    ],
    features: ["Multiple simultaneous clients", "Client authentication", "Channels", "User & channel messaging"],
    repo: "https://github.com/01Cosmos",
    visual: "irc",
  },
  {
    id: "minishell",
    name: "Minishell",
    tagline: "A Unix-like shell: parse, fork, pipe, exec.",
    category: "Systems",
    stack: ["C", "Linux System Programming"],
    summary:
      "A small bash-like shell that reads a command line, parses it, and runs it as a pipeline of real processes.",
    role: "Developer · 1337 curriculum",
    contributions: [
      "Built a Unix-like shell with pipes, redirections, and process management.",
      "Implemented parsing, signals, fork(), and execve().",
    ],
    features: ["Command-line parser", "Pipes", "Redirections", "Signal handling", "Process management with fork() / execve()"],
    repo: "https://github.com/01Cosmos",
    visual: "shell",
  },
  {
    id: "philosophers",
    name: "Philosophers",
    tagline: "The dining philosophers, without the deadlock.",
    category: "Concurrency",
    stack: ["C", "POSIX Threads", "Mutexes"],
    summary:
      "A simulation of the classic dining philosophers problem, where threads compete for shared forks without starving or locking up.",
    role: "Developer · 1337 curriculum",
    contributions: [
      "Solved synchronization problems using POSIX threads and mutexes.",
      "Prevented race conditions and deadlocks in concurrent environments.",
    ],
    features: ["One thread per philosopher", "Mutex-protected shared forks", "Race-condition free", "Deadlock prevention"],
    repo: "https://github.com/01Cosmos",
    visual: "philo",
  },
  {
    id: "cpp-modules",
    name: "CPP Modules",
    tagline: "A tour of modern C++ object-oriented design.",
    category: "C++ / OOP",
    stack: ["C++", "OOP", "Templates", "STL"],
    summary:
      "A series of C++ applications, each focused on a core language feature, from class hierarchies to generic programming.",
    role: "Developer · 1337 curriculum",
    contributions: [
      "Developed applications demonstrating inheritance, polymorphism, templates, STL containers, and exception handling.",
      "Applied software design principles to create reusable and maintainable code.",
    ],
    features: ["Inheritance", "Polymorphism", "Templates", "STL containers", "Exception handling"],
    repo: "https://github.com/01Cosmos",
    visual: "cpp",
  },
  {
    id: "inception",
    name: "Inception",
    tagline: "A small web infrastructure, fully containerised.",
    category: "DevOps",
    stack: ["Docker", "Docker Compose", "Linux", "NGINX", "WordPress"],
    summary:
      "A multi-container infrastructure orchestrated with Docker Compose, with the web server and the application each running in its own container.",
    role: "Developer · 1337 curriculum",
    contributions: [
      "Deployed a multi-container infrastructure using Docker Compose.",
      "Configured NGINX, WordPress, volumes, networks, and container orchestration.",
    ],
    features: ["NGINX container", "WordPress container", "Persistent volumes", "Dedicated Docker network", "Container orchestration"],
    repo: "https://github.com/01Cosmos",
    visual: "inception",
  },
];

export const timeline: TimelineItem[] = [
  {
    kind: "education",
    title: "Software Engineering Student",
    org: "1337 Coding School (42 Network)",
    period: "Current",
    detail: "Peer-to-peer, project-based curriculum focused on C, C++, Unix and systems.",
    current: true,
  },
  // {
  //   kind: "internship",
  //   title: "Add an internship or job",
  //   org: "Company name",
  //   period: "Year – Year",
  //   detail: "What you built, the stack, and the impact.",
  //   placeholder: true,
  // },
  {
    kind: "education",
    title: "Specialized Technician in Computer Development",
    org: "Institut Spécialisé de Gestion et d'Informatique",
    period: "2020 – 2022",
  },
  {
    kind: "education",
    title: "Degree in Economics and Management",
    org: "FSJES",
    period: "2019 – 2020",
  },
  {
    kind: "education",
    title: "Bachelor of Physical Sciences",
    org: "Lycée Abi El Abass Sebti",
    period: "2017 – 2018",
  },
  // {
  //   kind: "certification",
  //   title: "Add a certification",
  //   org: "Issuer",
  //   period: "Year",
  //   placeholder: true,
  // },
];

export const achievements: Achievement[] = [
  {
    kind: "milestone",
    title: "Seven projects shipped",
    detail: "A full-stack web app built as a team, an IRC server, a shell, a concurrency simulation, C++ modules and a Docker infrastructure.",
  },
  {
    kind: "milestone",
    title: "Trilingual engineer",
    detail: "Arabic (native), French and English (professional) — comfortable working across teams and documentation.",
  },
  {
    kind: "hackathon",
    title: "Add a hackathon",
    detail: "Event, team, what you built and how it placed.",
    placeholder: true,
  },
  {
    kind: "challenge",
    title: "Add a technical challenge",
    detail: "Competitive programming, CTFs, coding challenges…",
    placeholder: true,
  },
  {
    kind: "certification",
    title: "Add a certification",
    detail: "Name, issuer and year.",
    placeholder: true,
  },
  {
    kind: "open-source",
    title: "Add an open-source contribution",
    detail: "Repository, what you changed, and a link to the PR.",
    placeholder: true,
  },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];
