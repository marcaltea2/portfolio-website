import { ExternalLink } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";
import { Project } from "@/data/Projects";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export default function ProjectCard({
  project,
  className = "",
}: ProjectCardProps) {
  return (
    <article
      className={`
        flex flex-col
        rounded-3xl
        border border-border
        bg-background
        p-6
        shadow-xl
        ${className}
      `}
    >
      {/* Technology Badges */}
      <div className="mb-6 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="
              rounded-full border border-border
              px-3 py-1
              font-mono text-[10px]
              text-muted
            "
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Project Title */}
      <div className="mb-4 flex items-center gap-3">
        <div
          className="
            flex h-12 w-12 items-center justify-center
            rounded-xl bg-neutral-100
            dark:bg-neutral-800
          "
        >
          <span className="font-pixel text-xl text-heading">
            {project.title.charAt(0)}
          </span>
        </div>

        <h3 className="font-mono text-lg text-heading">
          {project.title}
        </h3>
      </div>

      {/* Description */}
      <p className="mb-8 flex-1 font-sans text-sm leading-relaxed text-foreground">
        {project.description}
      </p>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-2
              rounded-lg border border-border
              px-3 py-2
              font-mono text-xs text-foreground
              hover:bg-neutral-100
              dark:hover:bg-neutral-800
            "
          >
            <Github size={15} />
            GitHub
          </a>
        )}

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-2
              rounded-lg bg-heading
              px-3 py-2
              font-mono text-xs text-background
            "
          >
            <ExternalLink size={15} />
            Live Demo
          </a>
        )}
      </div>
    </article>
  );
}