import Link from "next/link";
import { ArrowLeft, MapPin, BriefcaseBusiness } from "lucide-react";

import { experience } from "@/data/Experience";

export const metadata = {
  title: "Experience | Chino Altea",
  description: "Professional experience and career history of Chino Altea.",
};

export default function ExperiencePage() {
  const formatDate = (date: Date | null | undefined) => {
    if (!date) return "Present";

    return date.toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  const sortedExperiences = [...experience].sort(
    (a, b) => b.startDate.getTime() - a.startDate.getTime()
  );

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-6 md:px-8 lg:px-18">

      {/* Back Navigation */}
      <Link
        href="/#experience"
        className="
          mb-12 inline-flex items-center gap-2
          font-mono text-xs text-muted
          transition-colors hover:text-heading
        "
      >
        <ArrowLeft size={14} />
        Back to Home
      </Link>

      {/* Page Header */}
      <div className="mb-12">

        <h1 className="font-pixel text-3xl text-heading md:text-4xl">
          Experience
        </h1>

        <p className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-foreground">
          A timeline of my professional journey, from web development
          to building and maintaining enterprise applications.
        </p>
      </div>

      {/* Experience List */}
      <div className="border-t border-border">
        {sortedExperiences.map((item) => (
          <article
            key={item.id}
            className="border-b border-border py-8 md:py-10"
          >
            {/* Position and Dates */}
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">

              <div>
                <h2 className="font-sans text-lg font-semibold text-heading">
                  {item.position}
                </h2>

                <p className="mt-1 font-mono text-sm text-foreground">
                  {item.company}
                </p>
              </div>

              <p className="shrink-0 font-mono text-xs text-muted">
                {formatDate(item.startDate)}
                {" — "}
                {formatDate(item.endDate)}
              </p>
            </div>

            {/* Employment Details */}
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">

              <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                <MapPin size={13} />
                {item.location}
              </span>

              <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                <BriefcaseBusiness size={13} />
                {item.employmentType}
              </span>

            </div>

            {/* Description */}
            {item.description && (
              <p className="mt-6 font-sans text-sm leading-7 text-foreground">
                {item.description}
              </p>
            )}

            {/* Highlights */}
            {item.highlights.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-wide text-heading">
                  Key Highlights
                </h3>

                <ul className="space-y-2">
                  {item.highlights.map((highlight, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 font-sans text-sm leading-6 text-foreground"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />

                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Technologies */}
            {item.technologies.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {item.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="
                      rounded-md border border-border
                      px-3 py-1.5
                      font-mono text-xs text-muted
                    "
                  >
                    {technology}
                  </span>
                ))}
              </div>
            )}

          </article>
        ))}
      </div>
      {/* Footer */}
      <div className="mt-16 border-t border-border pt-6">
        <p className="font-mono text-xs text-muted">
          Growing through experience, learning from every challenge.
        </p>
      </div>
    </main>
  );
}