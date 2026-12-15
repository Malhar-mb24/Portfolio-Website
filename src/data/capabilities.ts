export interface CapabilityItem {
  id: "develop" | "integrate";
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  tags: string[];
}

export interface CapabilitiesSectionContent {
  eyebrow: string;
  headingPrefix: string;
  headingAccent: string;
  subtitle: string;
  items: CapabilityItem[];
}

export const capabilitiesContent: CapabilitiesSectionContent = {
  eyebrow: "CAPABILITIES // CORE STACK",
  headingPrefix: "What I",
  headingAccent: "Do",
  subtitle:
    "Hands-on experience across frontend interfaces, backend REST APIs, database modeling, API testing, cloud tooling, AI integrations, and IoT systems.",
  items: [
    {
      id: "develop",
      index: "01",
      title: "FULL-STACK & APIS",
      subtitle: "Frontend Interfaces, REST APIs & Databases",
      description:
        "Developing end-to-end web features covering responsive UI, JWT authentication, RESTful services, database design and normalization, and API/unit testing.",
      deliverables: [
        "Responsive UI with React, Next.js, TypeScript, and Tailwind CSS",
        "REST APIs & authentication with Node.js, Express.js, Spring Boot, and JWT",
        "Data modeling & optimization in PostgreSQL, MySQL, MongoDB, and Redis",
        "API testing with Postman, unit testing, and integration testing",
      ],
      tags: [
        "Java",
        "Python",
        "JavaScript",
        "TypeScript",
        "SQL",
        "React",
        "Next.js",
        "Node.js",
        "Express.js",
        "Spring Boot",
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "Redis",
      ],
    },
    {
      id: "integrate",
      index: "02",
      title: "CLOUD, AI & IOT",
      subtitle: "Cloudflare Workers, API Integrations & Embedded Systems",
      description:
        "Building automated workflows, third-party API integrations, containerized environments, and real-time Wi-Fi streaming hardware setups.",
      deliverables: [
        "Edge workers, object storage, and media pipelines with Cloudflare & FFmpeg",
        "AI & third-party API integrations (Gemini API, LinkedIn API)",
        "Containerization & versioned workflows with Docker, CI/CD, Git, and Linux",
        "Embedded and IoT hardware integrations with C/C++, Arduino, and ESP32-CAM",
      ],
      tags: [
        "C",
        "C++",
        "Cloudflare",
        "Docker",
        "CI/CD",
        "Git",
        "Linux",
        "Gemini API",
        "LinkedIn API",
        "Arduino",
        "ESP32-CAM",
        "Postman",
      ],
    },
  ],
};
