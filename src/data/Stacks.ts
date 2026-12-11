export type StackCategory =
  | "Frontend"
  | "Backend"
  | "DevOps & Cloud"
  | "AI & Machine Learning"
  | "Security & Identity"
  | "CMS & No-Code"
  | "Developer Tools";

export interface Stack {
  id: number;
  name: string;
  category: StackCategory;
}

export const stacks: Stack[] = [
  // Frontend
  { id: 1, name: "HTML", category: "Frontend" },
  { id: 2, name: "CSS", category: "Frontend" },
  { id: 3, name: "JavaScript", category: "Frontend" },
  { id: 4, name: "TypeScript", category: "Frontend" },
  { id: 5, name: "React", category: "Frontend" },
  { id: 6, name: "Next.js", category: "Frontend" },
  { id: 7, name: "Tailwind CSS", category: "Frontend" },
  { id: 8, name: "Bootstrap", category: "Frontend" },
  { id: 9, name: "SCSS", category: "Frontend" },
  { id: 10, name: "Shadcn", category: "Frontend" },

  // Backend
  { id: 11, name: "C#", category: "Backend" },
  { id: 12, name: ".NET Core", category: "Backend" },
  { id: 13, name: "ASP.NET Core MVC", category: "Backend" },
  { id: 14, name: "ASP.NET Core Web API", category: "Backend" },
  { id: 15, name: "Entity Framework", category: "Backend" },
  { id: 16, name: "LINQ", category: "Backend" },
  { id: 17, name: "Python", category: "Backend" },
  { id: 18, name: "REST API", category: "Backend" },
  { id: 19, name: "Microsoft SQL Server", category: "Backend" },
  { id: 20, name: "PostgreSQL", category: "Backend" },

  // DevOps & Cloud
  { id: 21, name: "Microsoft Azure", category: "DevOps & Cloud" },
  { id: 22, name: "Azure App Service", category: "DevOps & Cloud" },
  { id: 23, name: "Azure Functions", category: "DevOps & Cloud" },
  { id: 24, name: "Azure Service Bus", category: "DevOps & Cloud" },
  { id: 25, name: "Azure Storage", category: "DevOps & Cloud" },
  { id: 26, name: "Azure DevOps", category: "DevOps & Cloud" },
  { id: 27, name: "Azure CI/CD", category: "DevOps & Cloud" },
  { id: 28, name: "Vercel", category: "DevOps & Cloud" },

  // AI & Machine Learning
  { id: 29, name: "YOLOv3", category: "AI & Machine Learning" },
  { id: 30, name: "OpenCV", category: "AI & Machine Learning" },
  { id: 31, name: "TensorFlow", category: "AI & Machine Learning" },
  { id: 32, name: "Google Colab", category: "AI & Machine Learning" },
  { id: 33, name: "OpenAI", category: "AI & Machine Learning" },
  { id: 34, name: "Anthropic", category: "AI & Machine Learning" },

  // Security & Identity
  { id: 35, name: "NextAuth.js", category: "Security & Identity" },
  { id: 36, name: "OAuth 2.0", category: "Security & Identity" },
  { id: 37, name: "Google OAuth", category: "Security & Identity" },
  { id: 38, name: "Microsoft Identity", category: "Security & Identity" },
  { id: 39, name: "JWT", category: "Security & Identity" },

  // Developer Tools
  { id: 40, name: "Git", category: "Developer Tools" },
  { id: 41, name: "GitHub", category: "Developer Tools" },
  { id: 42, name: "Visual Studio", category: "Developer Tools" },
  { id: 43, name: "Visual Studio Code", category: "Developer Tools" },
  { id: 44, name: "Postman", category: "Developer Tools" },
  { id: 45, name: "Neon", category: "Developer Tools" },

  // CMS & No-Code
  { id: 46, name: "WordPress", category: "CMS & No-Code" },
  { id: 47, name: "Shopify", category: "CMS & No-Code" },
  { id: 48, name: "Microsoft Power Automate", category: "CMS & No-Code" },
];
