export interface Experience {
  id: number;
  company: string;
  position: string;
  location: string;
  startDate: Date;
  endDate?: Date | null;
  employmentType: string;
  description: string;
  technologies: string[];
  highlights: string[];
}

export const experience: Experience[] = [
  {
    id: 1,
    company: "Accenture",
    position: "Packaged App Development Senior Analyst",
    startDate: new Date(2026, 8, 21),
    endDate: null,
    location: "Bonifacio Global City, Taguig, Philippines",
    employmentType: "Full-time",
    description:
      "Part of Accenture's technology workforce, focusing on enterprise application development and modern software solutions. Applying software engineering principles and technical expertise to support the development, enhancement, and maintenance of business applications within an enterprise environment.",
    technologies: ["C#", ".NET", "Microsoft Azure", "SQL Server", "React", "Angular", "Next.js", "TypeScript", "CI/CD", "Tailwind CSS"],
    highlights: [
      "Enterprise application development and software engineering.",
      "Working within an enterprise technology environment.",
      "Continuously developing expertise in the Microsoft development ecosystem.",
    ],
  },
  {
    id: 2,
    company: "SMITS INC.",
    position: "IT Application Specialist",
    startDate: new Date(2025, 11, 16),
    endDate: new Date(2026, 8, 12),
    location: "Pasig City, Philippines",
    employmentType: "Full-time",
    description:
      "Worked as an IT Application Specialist specializing in .NET application development and enterprise system support. Contributed to the development, enhancement, and maintenance of business-critical applications, helping ensure that internal systems supported operational requirements and business processes.",
    technologies: ["C#", ".NET", "Azure DevOps", "SQL Server", "Bootstrap"],
    highlights: [
      "Worked with enterprise applications including iStock, LIMS, MAPWS, PQID, and PDH.",
      "Contributed to application development and maintenance across multiple business systems.",
      "Handled application-related technical requirements and system enhancements.",
    ],
  },
  {
    id: 3,
    company: "ARC Refreshments Corporation",
    position: "Software Developer",
    startDate: new Date(2024, 3, 21),
    endDate: new Date(2025, 11, 12),
    location: "Quezon City, Philippines",
    employmentType: "Full-time",
    description:
      "Developed and maintained software solutions to support internal business operations. Worked on application development tasks, translating business requirements into functional software features while gaining hands-on experience in building and maintaining business-oriented applications.",
    technologies: ["C#", ".NET", "SQL Server", "Bootstrap", "Microsoft Power Automate"],
    highlights: [
      "Contributed to the development of internal business applications.",
      "Worked on implementing application features and addressing software requirements.",
      "Gained professional experience in the software development lifecycle.",
    ],
  },
  {
    id: 4,
    company: "Seira Cosmetics",
    position: "Web Developer",
    startDate: new Date(2023, 11, 21),
    endDate: new Date(2024, 1, 24),
    location: "Quezon City, Philippines",
    employmentType: "Full-time",
    description:
      "Worked on web development initiatives, building and maintaining website solutions to support the company's digital presence and business needs. Applied web development fundamentals to create functional, maintainable, and user-focused web experiences.",
    technologies: ["Shopify", "HTML", "CSS", "JavaScript"],
    highlights: [
      "Contributed to website development and maintenance.",
      "Applied frontend and web development principles to deliver website functionality.",
      "Worked on translating requirements into functional web solutions.",
    ],
  },
  {
    id: 5,
    company: "Baybayin Hub",
    position: "Web Developer",
    startDate: new Date(2023, 4, 14),
    endDate: new Date(2023, 7, 24),
    location: "Quezon City, Philippines",
    employmentType: "Internship",
    description:
      "Started professional development experience as a Web Developer intern, gaining practical exposure to real-world web development workflows. Applied academic knowledge to development tasks while building foundational skills in creating, maintaining, and improving web-based applications.",
    technologies: ["WordPress", "HTML", "CSS", "JavaScript"],
    highlights: [
      "Gained hands-on experience in professional web development.",
      "Applied programming and web development fundamentals to practical tasks.",
      "Developed an understanding of collaborative software development workflows.",
    ],
  },
];
