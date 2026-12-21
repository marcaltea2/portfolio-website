import type { StaticImageData } from "next/image";

import accentureLogo from "@/assets/images/accenture-logo.png";
import pluralsightLogo from "@/assets/images/pluralsight-logo.png";

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  logo: StaticImageData;
  certificateFile: string;
  completedAt?: string;
}

export const certifications: Certification[] = [
  // ==========================================
  // ACCENTURE / PERCIPIO CERTIFICATIONS
  // ==========================================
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
    certificateFile:
      "/certifications/introducing-apis-and-api-security.pdf",
    completedAt: "October 2026",
  },
  {
    id: 7,
    title: "OWASP Top 10: Securing Web Applications",
    issuer: "Accenture / Percipio",
    logo: accentureLogo,
    certificateFile:
      "/certifications/securing-web-applications.pdf",
    completedAt: "October 2026",
  },

  // ==========================================
  // PLURALSIGHT - REACT CERTIFICATIONS
  // ==========================================
  {
    id: 8,
    title: "Testing in React 18",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile: "/certifications/testing_in_react_18.pdf",
  },
  {
    id: 9,
    title: "Styling Apps in React 18",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile: "/certifications/styling_apps_in_react_18.pdf",
  },
  {
    id: 10,
    title: "Secure Coding in React",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile: "/certifications/secure_coding_in_react.pdf",
  },
  {
    id: 11,
    title: "React 19 Security and Safety",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile: "/certifications/react_19_security_and_safety.pdf",
  },
  {
    id: 12,
    title: "Server Component Fundamentals in React 19",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile:
      "/certifications/server_component_fundamentals_in_react_19.pdf",
  },
  {
    id: 13,
    title: "Working with Data in React 19",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile: "/certifications/working_with_data_in_react_19.pdf",
  },
  {
    id: 14,
    title: "Managing State in React 18",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile: "/certifications/managing_state_in_react_18.pdf",
  },
  {
    id: 15,
    title: "Working with Components in React 19",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile:
      "/certifications/working_with_components_in_react_19.pdf",
  },
  {
    id: 16,
    title: "Using Vite with React",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile: "/certifications/using_vite_with_react.pdf",
  },
  {
    id: 17,
    title: "Using TypeScript with React",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile: "/certifications/using_typescript_with_react.pdf",
  },
  {
    id: 18,
    title: "React Fundamentals",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile: "/certifications/react_fundamentals.pdf",
  },
  {
    id: 19,
    title: "React: The Big Picture",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile: "/certifications/react_the_big_picture.pdf",
  },

  // ==========================================
  // PLURALSIGHT - MICROSERVICES CERTIFICATIONS
  // ==========================================
  {
    id: 20,
    title: "Microservices: DevOps, CI/CD to Monitoring",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile:
      "/certifications/microservices_devops_cicd_to_monitoring'.pdf",
  },
  {
    id: 21,
    title: "Microservices Security Strategies and Techniques",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile:
      "/certifications/microservices_security_strategies_and_techniques.pdf",
  },
  {
    id: 22,
    title: "Microservices Build and Testing",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile:
      "/certifications/microservices_build_and_testing.pdf",
  },
  {
    id: 23,
    title: "Microservices: Developing Reactive Systems",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile:
      "/certifications/microservices_developing_reactive_systems.pdf",
  },
  {
    id: 24,
    title: "Securing Microservices in ASP.NET Core",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile:
      "/certifications/securing_microservices_in_aspnet_core.pdf",
  },
  {
    id: 25,
    title:
      "Implementing a Data Management Strategy for ASP.NET Core Microservices Architecture",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile:
      "/certifications/implementing_a_data_management_strategy_for_aspnet_core_microservices_architecture.pdf",
  },
  {
    id: 26,
    title: "ASP.NET Core 3 Microservices: Getting Started",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile:
      "/certifications/aspnet_core_3_microservices_getting_started.pdf",
  },
  {
    id: 27,
    title: "Microservices Communication in ASP.NET Core 3",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile:
      "/certifications/microservices_communication_in_aspnet_core_3.pdf",
  },
  {
    id: 28,
    title: "Microservices Transition Strategies and Techniques",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile:
      "/certifications/microservices_transition_strategies_and_techniques.pdf",
  },
  {
    id: 29,
    title: "Microservices Architectural Strategies and Techniques",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile:
      "/certifications/microservices_architectural_strategies_and_techniques.pdf",
  },
  {
    id: 30,
    title: "Microservices Foundations",
    issuer: "Pluralsight",
    logo: pluralsightLogo,
    certificateFile: "/certifications/microservices_foundations.pdf",
  },
];