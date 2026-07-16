export const nav = [
  { label: "Work", href: "#work" },
  { label: "Focus", href: "#focus" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Software Engineer · Computer Systems Engineering ",
  headline1: "Syeda Munama Hassan",
  headline2: "I build things. Then I ask why they work.",
  sub: "Computer Systems Engineering graduate focused on full-stack web development, with two internships behind me and a growing focus on Agentic AI and autonomous systems.",
  primaryCta: { label: "See my work ↓", href: "#work" },
  secondaryCta: { label: "Get in touch →", href: "#contact" },
};

// Signature element: a spec-sheet card instead of a generic stat strip —
// a nod to her Computer Systems Engineering background.
export const specBlock = [
  { label: "Name", value: "Syeda Munama Hassan" },
  { label: "Role", value: "Software Engineer · Computer Systems Engineering Student" },
  { label: "Based", value: "Karachi, Pakistan" },
  { label: "Stack", value: "React.js · Next.js · Node.js · MySQL · JavaScript · TypeScript · TailwindCSS · MongoDB · Git · Express.js · PostgreSQL " },
  { label: "Focus", value: " Full-Stack · Agentic AI · Scalable Systems" },
  { label: "Status", value: "Available", live: true },
];

export const techStack = [
  "Node.js",
  "MySQL",
  "HTML5",
  "Python",
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Express.js",
  "TailwindCSS",
  "Full-Stack Dev",
  "Agentic AI",
  "Git",
  "MongoDB",
  "PostgreSQL",
];

export const experience = [
  {
    id: "arpatech",
    company: "Arpatech (Pvt) Ltd",
    role: "Software Engineer Intern - Frontend Developer",
    period: "Aug 2025 — Oct 2025",
    location: "Karachi, Pakistan",
    tags: [ "Web Dev", "React", "Express.js", "Next.js", "Node.js", "MySQL", "Git", "TailwindCSS"],
    description:
      "Worked as part of the engineering team on full-stack web development tasks, contributing to production-facing features and getting hands-on with real-world backend workflows.",
  },
  {
    id: "al-rahim",
    company: "Al Rahim Textile Industries Ltd",
    role: "Computer Systems Engineer Intern",
    period: "Aug 2024 — Sep 2024",
    location: "Karachi, Pakistan",
    tags: ["Systems", "HTML5", "CSS", "React", "Node.js", "MySQL", "Express.js"],
    description:
      "Worked on a full-stack Machine Maintenance Management System (MMS) for the company, handling both frontend and backend development tasks, and gaining experience in system design and implementation.",
  },
];

// Placeholder projects — swap these for real personal/academic projects.
// export const projects = [
//   {
//     id: "project-one",
//     title: "Add your first project title",
//     stack: ["Node.js", "MySQL"],
//     description:
//       "One or two sentences on what this project does and the problem it solves. Replace this placeholder in lib/data.ts.",
//     link: "#",
//   },
//   {
//     id: "project-two",
//     title: "Add your second project title",
//     stack: ["Python", "Agentic AI"],
//     description:
//       "One or two sentences describing the project outcome or what you learned building it.",
//     link: "#",
//   },
// ];
export const projects = [
  {
    id: "staff-location-monitoring-system",
    title: "Staff Location Monitoring System (Final Year Project)",
    stack: [
      "Next.js",
      "React Native",
      "Node.js",
      "MongoDB",
      "Firebase",
      "Mapbox",
      "Expo",
      "JWT",
    ],
    description:
      "Built a real-time staff monitoring platform with a Next.js dashboard for managers and a React Native mobile app for employees. Implemented live GPS tracking, task assignment, route optimization using Mapbox APIs, Firebase real-time synchronization, JWT authentication, and role-based access control.",
    link: "#",
  },
  {
    id: "github-contribution-reminder",
    title: "GitHub Contribution Reminder",
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "GitHub OAuth",
      "GitHub API",
      "Node Cron",
      "Nodemailer",
    ],
    description:
      "Developed a full-stack productivity application that tracks GitHub activity and automatically sends email reminders when contribution goals are missed. Integrated GitHub OAuth, contribution analytics, scheduled background jobs, and customizable reminder settings.",
    link: "#",
  },
  {
    id: "ecommerce-platform",
    title: "Full-Stack E-commerce Platform",
    stack: [
      "Next.js",
      "React",
      "Supabase",
      "PostgreSQL",
      "TailwindCSS",
    ],
    description:
      "Designed and developed a modern e-commerce platform featuring secure authentication, admin dashboard, inventory management, product categories, order tracking, guest checkout, real-time updates, and responsive UI optimized for performance and SEO.",
    link: "#",
  },
  {
    id: "machine-maintenance-system",
    title: "Machine Maintenance Management System",
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
    ],
    description:
      "Built a maintenance management system for Al Rahim Textile Industries to monitor machine records, maintenance schedules, and equipment history. Improved preventive maintenance workflows through centralized data management and reporting dashboards.",
    link: "#",
  },
];

export const about = {
  paragraph1:
    "I'm a Computer Systems Engineering graduate from Dawood University of Engineering and Technology, focused on modern web development and Python programming.",
  paragraph2:
    "I'm currently deepening my full-stack skills while exploring Agentic AI and autonomous systems — I'm interested in how intelligent agents reason, plan, and act independently, and I want to build at that intersection.",
  paragraph3:
    "I learn by building. Whether it's an intuitive UI, efficient backend code, or an experiment with a new AI tool, I stay driven by curiosity.",
  education: {
    school: "Dawood University of Engineering and Technology",
    degree: "B.E., Computer Technology / Computer Systems Technology",
  },
};

export const contact = {
  email: "syedamunamahassan@gmail.com",
  linkedin: "https://www.linkedin.com/in/syeda-munama-hassan-9a5245248",
  github: "https://github.com/Syeda-Munama",
};
