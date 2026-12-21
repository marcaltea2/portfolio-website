import type { StaticImageData } from "next/image";
import innflow from "@/assets/images/projects/inn-flow.png";
import cdrprinting from "@/assets/images/projects/cdr-printing-management-system.png";
import countsheet from "@/assets/images/projects/count-sheet-automation-system.png";
import cis from "@/assets/images/projects/customer-information-system.png";
import hospalconsulting from "@/assets/images/projects/hospal-consulting.png";
import lims from "@/assets/images/projects/laboratory-issue-management-system.png";
import mapws from "@/assets/images/projects/marketing-approval-workflow-system.png";
import seira from "@/assets/images/projects/seira-cosmetics.png";
import thesis from "@/assets/images/projects/motorcycle-plate-number-recognition-system.png";
export interface Project {
  id: number;
  title: string;
  shortDescription: string;
  description: string;
  image?: StaticImageData;
  technologies: string[];
  github?: string;
  demo?: string;
  featured: boolean;
}

export const projects: Project[] = [
  // Personal Projects

  {
    id: 1,
    title: "Inn-Flow",
    shortDescription:
      "A full-stack hotel management platform for managing reservations, rooms, staff, and daily operations.",
    description:
      "A comprehensive hotel management system designed to streamline daily hotel operations through a centralized platform. It includes staff management, customer management, reservation and booking management, room management, and other essential hotel operations. Built with a modern full-stack architecture to improve operational efficiency, simplify administrative workflows, and provide a seamless experience for hotel staff and management.",
    image: innflow,
    technologies: [
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "TRPC",
      "PostgreSQL",
      "NextAuth.js",
      "Prisma",
      "Vercel",
      "Zod",
      "Google OAuth",
    ],
    featured: true,
  },

  {
    id: 2,
    title: "Hospal Consulting Website",
    shortDescription:
      "A hospitality consulting platform with online appointment booking, service packages, and integrated payments.",
    description:
      "A fully functional hotel consulting website featuring an integrated booking and consultation package management system. The platform allows prospective clients to explore available hospitality consulting services, browse and avail consultation packages, and book appointments online. Integrated with PayMongo to facilitate secure online payment transactions, providing a streamlined end-to-end experience from service selection and booking to payment completion. Developed using WordPress and Elementor with custom PHP and MySQL implementations.",
    technologies: ["WordPress", "PayMongo", "Elementor", "PHP", "MySQL"],
    image: hospalconsulting,
    featured: true,
  },

  {
    id: 3,
    title: "Seira Cosmetics E-commerce Store",
    shortDescription:
      "A Shopify-powered cosmetics store with product management, online ordering, and secure payments.",
    description:
      "A fully functional e-commerce store developed using Shopify for Seira Cosmetics, providing customers with a seamless online shopping experience. The platform features product catalog management, product listings, shopping cart functionality, order processing, and an integrated PayMongo payment gateway for secure online transactions. Designed to streamline the brand's online sales operations, simplify order management, and provide customers with a convenient way to discover and purchase cosmetic products.",
    image: seira,
    technologies: ["Shopify", "PayMongo", "E-commerce", "Payment Gateway"],
    featured: true,
  },

  // Enterprise Applications - ARC
  {
    id: 4,
    title: "Customer Information System",
    shortDescription:
      "	An enterprise application for centralizing customer records and streamlining customer data management.",
    description:
      "An enterprise web application designed to centralize customer information and streamline customer data management across business operations. The system provides functionalities for maintaining customer records, managing customer profiles, and accessing organized customer information through a centralized interface. Developed to improve data accessibility, consistency, and efficiency in handling customer-related business processes.",
    image: cis,
    technologies: [
      ".NET",
      "C#",
      "SQL Server",
      "Entity Framework",
      "MVC",
      "Bootstrap",
      "jQuery",
      "JavaScript",
      "HTML",
      "CSS",
      "AJAX",
      "LINQ",
    ],
    featured: true,
  },
  {
    id: 5,
    title: "CDR Printing Management System",
    shortDescription:
      "	An internal application for managing printing requests and streamlining document processing workflows.",
    description:
      "An internal enterprise application developed to manage and streamline CDR (Call Detail Record) printing operations. The system supports the handling and processing of printing requests, helping organize printing-related workflows and improve the efficiency of document generation and management. Designed to minimize manual processing and provide a more structured approach to operational printing activities.",
    image: cdrprinting,
    technologies: [
      ".NET",
      "C#",
      "SQL Server",
      "Entity Framework",
      "MVC",
      "Bootstrap",
      "jQuery",
      "JavaScript",
      "HTML",
      "CSS",
      "AJAX",
      "LINQ",
    ],
    featured: false,
  },
  {
    id: 6,
    title: "Countsheet Automation System",
    shortDescription:
      "	An enterprise automation solution that simplifies countsheet processing and reduces repetitive manual tasks.",
    description:
      "A business process automation application developed to streamline countsheet preparation and processing. The system reduces repetitive manual tasks by automating countsheet-related workflows, improving data handling, and minimizing the effort required for routine operational activities. Built to enhance process efficiency, improve data consistency, and support more reliable business operations.",
    image: countsheet,
    technologies: [
      ".NET",
      "C#",
      "SQL Server",
      "Entity Framework",
      "MVC",
      "Bootstrap",
      "jQuery",
      "JavaScript",
      "HTML",
      "CSS",
      "AJAX",
      "LINQ",
    ],
    featured: true,
  },

  // Enterprise Applications - SMITS

  {
    id: 7,
    title: "Laboratory Issue Management System (LIMS)",
    shortDescription:
      "A laboratory management system supporting product testing, sample tracking, and quality control workflows.",
    description:
      "An enterprise laboratory management application developed for Petron, supporting the testing and analysis of oil and gas products. The system facilitates the management of laboratory testing activities, product samples, test records, and laboratory-related processes to help ensure accurate documentation and efficient handling of product quality assessments. It provides a centralized platform for managing laboratory operations and supporting Petron's quality control processes across its oil and gas product testing workflows.",
    image: lims,
    technologies: [
      ".NET",
      "C#",
      "SQL Server",
      "Entity Framework",
      "MVC",
      "Bootstrap",
      "jQuery",
      "JavaScript",
      "HTML",
      "CSS",
      "AJAX",
      "LINQ",
      "Azure DevOps",
      "CI/CD",
    ],
    featured: true,
  },

  {
    id: 8,
    title: "Marketing Approval Workflow System (MAPWS)",
    shortDescription:
      "	An enterprise workflow system for managing marketing requests, reviews, and approvals.",
    description:
      "An enterprise workflow management application designed to digitize and streamline marketing approval processes. The system facilitates the submission, review, routing, and approval of marketing-related requests, providing a structured workflow for stakeholders involved in the approval lifecycle. Developed to improve process visibility, standardize approval procedures, and reduce reliance on manual coordination and paper-based workflows.",
    image: mapws,
    technologies: [
      ".NET",
      "C#",
      "SQL Server",
      "Entity Framework",
      "MVC",
      "Bootstrap",
      "jQuery",
      "JavaScript",
      "HTML",
      "CSS",
      "AJAX",
      "LINQ",
      "Azure DevOps",
      "CI/CD",
    ],
    featured: true,
  },

  {
    id: 9,
    title: "No Helmet and Overloading Motorcycle Rider Recognition System",
    shortDescription:
      "A computer vision-based system that detects motorcycle violations and recognizes license plate numbers using CCTV footage.",
    description:
      "A deep learning-based motorcycle violation detection and license plate recognition system developed as an undergraduate thesis project. The system leverages a YOLOv3 deep learning model trained on a custom dataset using Google Colab to detect motorcycle traffic violations, specifically helmet violations and motorcycle overloading. Developed using Python and OpenCV for image processing and real-time object detection, the system processes CCTV camera footage to identify violating motorcycles and recognize or extract their corresponding license plate numbers. Raspberry Pi 3 serves as the hardware platform for deployment, while a PHP-based web application provides an interface for monitoring, recording, and managing detected violations. The trained model was integrated with TensorFlow for model execution and deployment.",
    image: thesis,

    technologies: [
      "Python",
      "OpenCV",
      "YOLOv3",
      "TensorFlow",
      "Google Colab",
      "Custom Dataset",
      "CCTV Camera",
      "Raspberry Pi 3",
      "PHP",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    featured: true,
  },
];
