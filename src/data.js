/**
 * ── EDIT ME ───────────────────────────────────────────────────────────────
 * Every piece of real content lives in this file. Update resumeUrl once
 * you have a hosted PDF, and add your real GitHub link.
 * ───────────────────────────────────────────────────────────────────────*/
import resumePdf from "../public/pdf/Justin_resume_16-07-26.pdf";
export const DATA = {
  name: "Justin Aravinth Kumar M",
  role: "Backend Developer",
  subrole: "Node.js · NestJS · React.js",
  tagline:
    "4+ years building the backend of enterprise and healthcare platforms — RESTful APIs, microservices, and databases that stay correct under load.",
  location: "Chennai, Tamil Nadu, India",
  email: "mariajustin444@gmail.com",
  phone: "+91 9585783749",
  linkedin: "https://www.linkedin.com/in/justin-aravinth-kumar-2b6382167/",
  github: "https://github.com/justin444-png", // add your real GitHub
  resumeUrl: resumePdf, // link to a hosted copy of your resume PDF

  stats: [
    { value: "4+", label: "years experience" },
    { value: "4", label: "products shipped" },
    { value: "2", label: "companies" },
    { value: "10+", label: "services built" },
  ],

  about: `Backend developer focused on Node.js, NestJS, and Express.js services
  for enterprise and healthcare platforms. Comfortable across MySQL, PostgreSQL,
  and MongoDB — modeling appointments, prescriptions, dispensing records, and
  real-time features so the data stays correct even when the workflows around
  it are messy. I care about services that are boring in production:
  predictable queries, honest error states, and RBAC that's actually enforced.`,

  experience: [
    {
      company: "Plenome Technologies Pvt. Ltd.",
      note: "IIT Madras Research Park, Chennai",
      role: "Backend Developer",
      period: "Oct 2025 — Present",
      current: true,
      points: [
        "Developing and maintaining scalable backend services using Node.js, NestJS, and Express.js — secure REST APIs and microservices for enterprise applications.",
        "Designing and optimizing MySQL and MongoDB databases, with JWT authentication and Role-Based Access Control (RBAC).",
        "Integrating third-party APIs and collaborating cross-functionally on new features, code review, and performance tuning.",
      ],
    },
    {
      company: "ApproLabs",
      note: "Chennai",
      role: "Backend Developer (Node.js) & MERN Stack Developer",
      period: "Nov 2021 — Oct 2025",
      current: false,
      points: [
        "Built and maintained scalable backend applications using Node.js, NestJS, Express.js, React.js, and the MERN stack for enterprise applications.",
        "Designed and optimized MySQL and MongoDB databases; implemented JWT authentication, RBAC, and third-party integrations.",
        "Collaborated cross-functionally to ship features, troubleshoot production issues, and run code reviews.",
      ],
    },
  ],

  stack: [
    {
      group: "backend",
      items: [
        "Node.js",
        "NestJS",
        "Express.js",
        "Microservices",
        "RESTful APIs",
      ],
      level: 95,
    },
    {
      group: "databases",
      items: ["MySQL", "PostgreSQL", "MongoDB", "TypeORM","prisma"],
      level: 95,
    },
    {
      group: "frontend",
      items: ["React.js", "TypeScript", "Material UI", "HTML5 / CSS3", "Tailwind CSS", "Bootstrap"],
      level: 75,
    },
    {
      group: "auth & security",
      items: ["JWT", "Role-Based Access Control", "Input validation", "Authentication & Authorization"],
      level: 90,
    },
    {
      group: "tooling",
      items: ["Git", "Bitbucket", "Jira", "ClickUp", "Docker", "Postman", "Swagger"],
      level: 80,
    },
  ],

  projects: [
    {
      id: "001",
      title: "22Yards — Cricket Application",
      status: "completed",
      blurb:
        "Backend APIs for a live cricket app built on NestJS and MongoDB, with WebSocket-driven real-time match updates and score events for users watching live.",
      tags: ["NestJS", "MongoDB", "WebSockets", "Microservices"],
    },
    {
      id: "002",
      title: "Kiddebudde — Children Activity App",
      status: "completed",
      blurb:
        "Secure backend APIs with JWT auth and RBAC for managing children's activities, progress tracking, and parental controls, built as independent microservices.",
      tags: ["NestJS", "MongoDB", "JWT", "RBAC"],
    },
    {
      id: "003",
      title: "Gaayak — Music Learning Platform",
      status: "completed",
      blurb:
        "Modular monolithic backend with real-time session tracking, progress updates, and feedback systems to keep learners engaged — built on normalized MySQL schemas.",
      tags: ["NestJS", "MySQL", "Monolithic", "RBAC"],
    },
    {
      id: "004",
      title: "Vitaraka — Gas Agency & E-Commerce Business Application",
      status: "completed",
      blurb:
        "A business-focused e-commerce platform for gas booking, order management, delivery tracking, and customer management, built with Express.js and MySQL using JWT authentication, RBAC, RESTful APIs, and a scalable monolithic architecture.",
      tags: ["Express.js", "MySQL", "JWT", "RBAC", "E-Commerce", "Monolithic"],
    },
  ],
};

/* Heartbeat / signal-line path used in the hero */
export const PULSE_PATH =
  "M0,40 L120,40 L145,40 L160,10 L180,70 L200,40 L230,40 L245,25 L260,40 L400,40 L420,40 L440,15 L458,65 L476,40 L500,40 L520,40 L535,12 L552,68 L570,40 L700,40 L720,40 L738,20 L756,60 L774,40 L800,40";

/* Tiny ER-diagram nodes drifting behind the hero */
export const ER_NODES = [
  { x: 62, y: 18, w: 92, h: 46, label: "users" },
  { x: 640, y: 58, w: 100, h: 50, label: "orders" },
  { x: 120, y: 230, w: 96, h: 46, label: "sessions" },
  { x: 700, y: 240, w: 86, h: 44, label: "records" },
];
