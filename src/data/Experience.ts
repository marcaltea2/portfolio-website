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
    location: "Bonifactio Global City, Taguig, Philippines",
    employmentType: "Full-time",
    description: "",
    technologies: [],
    highlights: [],
  },
  {
    id: 2,
    company: "SMITS INC.",
    position: "IT Application Specialist",
    startDate: new Date(2025, 11, 16),
    endDate: new Date(2026, 8, 12),
    location: "Pasig City, Philippines",
    employmentType: "Full-time",
    description: "",
    technologies: [],
    highlights: [],
  },
  {
    id: 3,
    company: "ARC Refreshments Corporation.",
    position: "Software Developer",
    startDate: new Date(2024, 3, 21),
    endDate: new Date(2025, 11, 12),
    location: "Quezon City, Philippines",
    employmentType: "Full-time",
    description: "",
    technologies: [],
    highlights: [],
  },
  {
    id: 4,
    company: "Seira Cosmetics",
    position: "Web Developer",
    startDate: new Date(2023, 11, 21),
    endDate: new Date(2024, 1, 24),
    location: "Quezon City, Philippines",
    employmentType: "Full-time",
    description: "",
    technologies: [],
    highlights: [],
  },
  {
    id: 5,
    company: "Baybayin Hub",
    position: "Web Developer",
    startDate: new Date(2023, 4, 14),
    endDate: new Date(2023, 7, 24),
    location: "Quezon City, Philippines",
    employmentType: "Internship",
    description: "",
    technologies: [],
    highlights: [],
  },
];
