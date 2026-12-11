import type { StaticImageData } from "next/image";
import accentureLogo from "@/assets/images/accenture-logo.png";

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  logo: StaticImageData;
  certificateFile: string;
  completedAt?: string;
}

export const certifications: Certification[] = [
  {
    id: 1,
    title: "Artificial Intelligence and Machine Learning",
    issuer: "Accenture / Percipio",
    logo: accentureLogo,
    certificateFile:
      "/certifications/artificial-intelligence-and-machine-learning.pdf",
    completedAt: "October 2026",
  },
  {
    id: 2,
    title: "Application Security Awareness & Life Cycles",
    issuer: "Accenture / Percipio",
    logo: accentureLogo,
    certificateFile:
      "/certifications/application-security-awareness-life-cycles.pdf",
    completedAt: "October 2026",
  },
  {
    id: 3,
    title: "Identity & Access Management Solutions",
    issuer: "Accenture / Percipio",
    logo: accentureLogo,
    certificateFile:
      "/certifications/identity-and-access-management-solutions.pdf",
    completedAt: "October 2026",
  },
  {
    id: 4,
    title: "ChatGPT Prompt Engineering Examples & Use Cases",
    issuer: "Accenture / Percipio",
    logo: accentureLogo,
    certificateFile: "/certifications/chatgpt-prompt-engineering.pdf",
    completedAt: "October 2026",
  },
  {
    id: 5,
    title: "Generative AI APIs for Practical Applications: An Introduction",
    issuer: "Accenture / Percipio",
    logo: accentureLogo,
    certificateFile:
      "/certifications/generative-ai-for-practical-applications.pdf",
    completedAt: "October 2026",
  },
  {
    id: 6,
    title: "Introducing APIs and API Security",
    issuer: "Accenture / Percipio",
    logo: accentureLogo,
    certificateFile: "/certifications/introducing-apis-and-api-security.pdf",
    completedAt: "October 2026",
  },
  {
    id: 7,
    title: "OWASP Top 10: Securing Web Applications",
    issuer: "Accenture / Percipio",
    logo: accentureLogo,
    certificateFile: "/certifications/securing-web-applications.pdf",
    completedAt: "October 2026",
  },
];
