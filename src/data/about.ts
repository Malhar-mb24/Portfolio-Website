import { profile } from "./profile";

export interface AboutPillar {
  code: string;
  label: string;
  detail: string;
}

export interface AboutContent {
  eyebrow: string;
  headingPrefix: string;
  headingAccent: string;
  lead: string;
  body: string;
  metaTag: string;
  education: typeof profile.education;
  pillars: AboutPillar[];
}

export const aboutContent: AboutContent = {
  eyebrow: "ABOUT // MALHAR MANOJ BIHARI",
  headingPrefix: "Full-Stack Developer &",
  headingAccent: "Computer Science Engineering Student",
  lead: profile.shortDescription,
  body: "Based in Bangalore, Karnataka, I work across React and TypeScript frontends, Node.js and Spring Boot REST APIs, relational and NoSQL databases, cloud storage and workers, AI API integrations, and ESP32-CAM IoT systems.",
  metaTag: "BANGALORE, KARNATAKA",
  education: profile.education,
  pillars: [
    {
      code: "01",
      label: "Frontend & Backend",
      detail:
        "Building responsive interfaces with React, Next.js, and TypeScript alongside Node.js, Express.js, and Spring Boot REST APIs.",
    },
    {
      code: "02",
      label: "Data & Testing",
      detail:
        "Designing normalized schemas and data models in PostgreSQL, MySQL, MongoDB, and Redis with API, unit, and integration testing.",
    },
    {
      code: "03",
      label: "AI, Cloud & IoT",
      detail:
        "Integrating Gemini and LinkedIn APIs, deploying with Cloudflare and Docker, and building real-time ESP32-CAM IoT systems.",
    },
  ],
};
