import { profile } from "./profile";

export interface HeroCta {
  label: string;
  target: string;
}

export interface HeroContent {
  brand: string;
  eyebrow: string;
  greeting: string;
  name: string;
  rolePrefix: string;
  roles: [string, string];
  positioning: string;
  description: string;
  primaryCta: HeroCta;
  secondaryCta: HeroCta;
  techLabels: string[];
  scrollLabel: string;
  scrollTarget: string;
}

export const heroContent: HeroContent = {
  brand: profile.brand,
  eyebrow: "B.E. CSE 2028 // BANGALORE, KARNATAKA",
  greeting: "Hello, I'm",
  name: profile.fullName,
  rolePrefix: "Role:",
  roles: profile.roleLines,
  positioning: profile.title,
  description: profile.shortDescription,
  primaryCta: {
    label: "View Projects",
    target: "#work",
  },
  secondaryCta: {
    label: "Contact Me",
    target: "#contact",
  },
  techLabels: ["React", "TypeScript", "Node.js", "PostgreSQL", "Python"],
  scrollLabel: "Scroll to explore",
  scrollTarget: "#about",
};
