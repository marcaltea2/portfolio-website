import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

import { projects } from "@/data/Projects";

export const metadata: Metadata = {
    title: "Projects | Chino Altea",
    description: "A collection of projects developed by Chino Altea.",
};

export default function ProjectsPage() {
    return (
        <main className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-6 md:px-8 lg:px-18">
            {/* Back Navigation */}
            <Link
                href="/#projects"
                className="mb-12 inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-heading"
            >
                <ArrowLeft size={14} />
                Back to Home
            </Link>

            {/* Page Header */}
            <div className="mb-14">
                <h1 className="font-pixel text-3xl text-heading md:text-4xl">
                    Projects
                </h1>

                <p className="mt-4 max-w-2xl font-sans text-sm leading-7 text-foreground">
                    A collection of applications and websites I&apos;ve worked on,
                    from modern web platforms to business systems.
                </p>
            </div>

            {/* All Projects */}
            <section aria-label="All projects">
                <div className="border-t border-border">
                    {projects.map((project) => (
                        <article
                            key={project.id}
                            className="border-b border-border py-8"
                        >
                            {/* Project Image */}
                            {project.image && (
                                <div className="mb-6 overflow-hidden rounded-lg border border-border bg-muted/5">
                                    <Image
                                        src={project.image}
                                        alt={`${project.title} project preview`}
                                        width={1200}
                                        height={750}
                                        className="h-auto w-full object-contain"
                                        sizes="(max-width: 768px) 100vw, 896px"
                                    />
                                </div>
                            )}

                            {/* Project Title */}
                            <div className="flex items-start justify-between gap-4">
                                <h2 className="font-sans text-base font-semibold text-heading">
                                    {project.title}
                                </h2>

                                {project.demo && (
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Visit ${project.title}`}
                                        className="shrink-0 text-muted transition-colors hover:text-heading"
                                    >
                                        <ArrowUpRight size={18} />
                                    </a>
                                )}
                            </div>

                            {/* Long Description */}
                            <p className="mt-3 font-sans text-sm leading-7 text-foreground">
                                {project.description}
                            </p>

                            {/* Technologies */}
                            <div className="mt-5 flex flex-wrap gap-2">
                                {project.technologies.map((technology) => (
                                    <span
                                        key={technology}
                                        className="rounded-md border border-border px-2.5 py-1.5 font-mono text-[11px] text-muted"
                                    >
                                        {technology}
                                    </span>
                                ))}
                            </div>

                            {/* Project Links */}
                            {(project.github || project.demo) && (
                                <div className="mt-5 flex flex-wrap gap-4">
                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-mono text-xs text-muted transition-colors hover:text-heading"
                                        >
                                            GitHub ↗
                                        </a>
                                    )}

                                    {project.demo && (
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-mono text-xs text-muted transition-colors hover:text-heading"
                                        >
                                            Live Demo ↗
                                        </a>
                                    )}
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            </section>
            {/* Footer */}
            <div className="mt-16 border-t border-border pt-6">
                <p className="font-mono text-xs text-muted">
                    Turning ideas into functional, meaningful digital experiences
                </p>
            </div>
        </main>
    );
}