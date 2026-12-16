import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";


import type { Project } from "@/data/Projects";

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
        overflow-hidden
        rounded-3xl
        border border-border
        bg-background
  
        shadow-xl
        ${className}
      `}
    >

      {/* Project Image */}
      <div className="w-full overflow-hidden rounded-2xl border border-border">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} interface preview`}
            width={1920}
            height={1080}
            sizes="(max-width: 640px) 320px, 420px"
            className="block h-auto w-full"
          />
        ) : (
          <div className="flex aspect-video items-center justify-center bg-neutral-100 dark:bg-neutral-900">
            <span className="font-mono text-xs text-muted">
              Preview coming soon
            </span>
          </div>
        )}
      </div>

      {/* Actions */}
      {(project.github || project.demo) && (
        <div className="mt-5 flex flex-wrap gap-3">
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
                transition-colors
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
      )}
    </article>
  );
}