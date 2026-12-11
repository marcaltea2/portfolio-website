export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Watch Store",
    description:
      "A full-stack e-commerce application built with React, ASP.NET Core, and Microsoft Azure.",
    technologies: ["React", "TypeScript", "ASP.NET Core", "Azure"],
    featured: true,
  },
    {
    id: 2,
    title: "Watch Store",
    description:
      "A full-stack e-commerce application built with React, ASP.NET Core, and Microsoft Azure.",
    technologies: ["React", "TypeScript", "ASP.NET Core", "Azure"],
    featured: true,
  },

    {
    id: 3,
    title: "Watch Store",
    description:
      "A full-stack e-commerce application built with React, ASP.NET Core, and Microsoft Azure.",
    technologies: ["React", "TypeScript", "ASP.NET Core", "Azure"],
    featured: true,
  },
];
