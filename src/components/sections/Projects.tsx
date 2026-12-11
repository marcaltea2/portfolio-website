import Link from "next/link";
import { ArrowRight } from "lucide-react";

import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/data/Projects";

export default function Projects() {
  const featuredProjects = projects
    .filter((project) => project.featured)
    .slice(0, 3);

  const centerProject = featuredProjects[0];
  const leftProject = featuredProjects[1];
  const rightProject = featuredProjects[2];

  return (
    <section
      id="projects"
      className="relative w-full py-14 lg:py-20"
    >
      {/* Section Header */}
      <div
        className="
          relative z-10
          flex items-center justify-between gap-4
          px-6 sm:px-0
        "
      >
        <h2 className="font-mono text-sm text-muted">
          Projects
        </h2>

        <Link
          href="/projects"
          className="
            inline-flex items-center gap-2
            font-mono text-xs uppercase
            tracking-wide text-muted
            transition-colors hover:text-heading
          "
        >
          All Projects
          <ArrowRight size={14} />
        </Link>
      </div>

        {/* Card Stage */}
        <div
        className="
            relative flex h-100
            items-center justify-center
            overflow-hidden
            sm:-mx-6
            md:-mx-8
            lg:-mx-18
        "
        >
        {/* Left Card */}
        {leftProject && (
            <div
            className="
                absolute left-1/2 top-1/2 z-10
                w-105

                translate-x-[-95%]
                -translate-y-1/2
                -rotate-12
                opacity-70

                transition-[transform,opacity]
                duration-500 ease-out

                hover:z-30
                hover:-translate-x-full
                hover:-rotate-15
                hover:opacity-100

                motion-reduce:transition-none
            "
            >
            <ProjectCard
                project={leftProject}
                className="w-full shadow-lg"
            />
            </div>
        )}

        {/* Right Card */}
        {rightProject && (
            <div
            className="
                absolute left-1/2 top-1/2 z-10
                w-105

                translate-x-[-5%]
                -translate-y-1/2
                rotate-12
                opacity-70

                transition-[transform,opacity]
                duration-500 ease-out

                hover:z-30
                hover:translate-x-[0%]
                hover:rotate-15
                hover:opacity-100

                motion-reduce:transition-none
            "
            >
            <ProjectCard
                project={rightProject}
                className="w-full shadow-lg"
            />
            </div>
        )}

        {/* Center Card */}
        {centerProject && (
            <div
            className="
                relative z-20
                w-80
                sm:w-105
                max-w-[calc(100%-24px)]

                transition-transform
                duration-500 ease-out

                hover:-translate-y-2

                motion-reduce:transition-none
            "
            >
            <ProjectCard
                project={centerProject}
                className="
                min-h-80 w-full
                shadow-xl
                transition-shadow duration-500
                hover:shadow-2xl
                "
            />
            </div>
        )}
        </div>
    </section>
  );
}