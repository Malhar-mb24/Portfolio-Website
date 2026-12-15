export interface EducationInfo {
  degree: string;
  institution: string;
  location: string;
  expectedGraduation: string;
}

export interface AchievementEntry {
  id: string;
  tag: string;
  title: string;
}

export interface LeadershipEntry {
  id: string;
  tag: string;
  title: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export const profile = {
  brand: "MALHAR",
  fullName: "Malhar Manoj Bihari",
  title: "Full-Stack Developer | Computer Science Engineering Student",
  roleLines: ["Full-Stack Developer", "CSE Student"] as [string, string],
  shortDescription:
    "A Computer Science Engineering student with hands-on experience in frontend and backend development, REST APIs, databases, AI integrations and software development.",
  location: "Bangalore, Karnataka",
  contact: {
    email: "malhar24032006@gmail.com",
    linkedinLabel: "linkedin.com/in/malhar-manoj-bihari-91663623b",
    linkedinUrl: "https://www.linkedin.com/in/malhar-manoj-bihari-91663623b",
    githubLabel: "github.com/Malhar-mb24",
    githubUrl: "https://github.com/Malhar-mb24",
  },
  education: {
    degree: "Bachelor of Engineering (B.E.) in Computer Science Engineering",
    institution: "Bangalore Institute of Technology",
    location: "Bengaluru, Karnataka",
    expectedGraduation: "Expected Graduation: 2028",
  } satisfies EducationInfo,
  achievements: [
    {
      id: "ideaverse-2025",
      tag: "Winner",
      title: "Winner, Ideaverse 2025 — Bangalore Institute of Technology.",
    },
    {
      id: "iot-exhibition",
      tag: "3rd Place",
      title: "3rd Place, IoT Exhibition.",
    },
    {
      id: "iot-bootcamp",
      tag: "Bootcamp",
      title:
        "Participant, IoT Bootcamp — Department of CSE, Bangalore Institute of Technology.",
    },
    {
      id: "ai-agents-workshop",
      tag: "Workshop",
      title: "Participant, AI Agents Workshop — Gradient Club, BMSCE.",
    },
  ] satisfies AchievementEntry[],
  leadership: [
    {
      id: "robotics-tech-club",
      tag: "Club Role",
      title:
        "Software Representative and Marketing/Operations Core Member, College Robotics and Tech Club.",
    },
    {
      id: "manthan-fest",
      tag: "Campus Fest",
      title: "Volunteer and Host, College Fest (Manthan).",
    },
  ] satisfies LeadershipEntry[],
  skillCategories: [
    {
      id: "languages",
      title: "Languages",
      skills: [
        "Java",
        "Python",
        "C",
        "C++",
        "JavaScript",
        "TypeScript",
        "SQL",
      ],
    },
    {
      id: "frontend",
      title: "Frontend",
      skills: [
        "React",
        "Next.js",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Bootstrap",
      ],
    },
    {
      id: "backend",
      title: "Backend",
      skills: [
        "Node.js",
        "Express.js",
        "Spring Boot",
        "REST APIs",
        "JWT Authentication",
      ],
    },
    {
      id: "databases",
      title: "Databases",
      skills: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Redis",
        "Database Design and Normalization",
      ],
    },
    {
      id: "testing",
      title: "Testing",
      skills: [
        "API Testing",
        "Postman",
        "Unit Testing",
        "Integration Testing",
      ],
    },
    {
      id: "cloud-devops",
      title: "Cloud and DevOps",
      skills: [
        "Cloudflare",
        "Docker",
        "CI/CD",
        "Git",
        "GitHub",
        "Linux",
        "Shell",
        "VS Code",
      ],
    },
    {
      id: "iot-integration",
      title: "IoT and Integration",
      skills: [
        "Arduino",
        "ESP32-CAM",
        "Gemini API",
        "LinkedIn API",
        "API Integration",
      ],
    },
    {
      id: "core-concepts",
      title: "Core Concepts",
      skills: [
        "Data Structures and Algorithms",
        "Object-Oriented Programming",
        "System Design Basics",
        "Agile/Scrum",
        "Open Source",
      ],
    },
  ] satisfies SkillCategory[],
} as const;
