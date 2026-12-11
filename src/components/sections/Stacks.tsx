import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { stacks } from "@/data/Stacks";

export default function Stack() {
  // Display only the first 12 technologies
  const featuredStacks = stacks.slice(0, 12);

  return (
    <section
      id="stack"
      className="w-full py-12 lg:py-16"
    >
      {/* Section Header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="font-mono text-sm     tracking-wide text-muted">
          Stack
        </h2>

        <Link
          href="/stack"
          className="
            inline-flex items-center gap-2
            font-mono text-xs uppercase
            tracking-wider text-muted
            transition-colors hover:text-heading
          "
        >
          View All
          <ArrowRight size={14} strokeWidth={1.5} />
        </Link>
      </div>

      {/* Technology Badges */}
      <div className="flex flex-wrap gap-2.5">
        {featuredStacks.map((stack) => (
          <span
            key={stack.id}
            className="
              inline-flex items-center justify-center
              rounded-lg border border-border
              bg-background
              px-3.5 py-2
              font-mono text-xs text-foreground
              transition-colors duration-200
              hover:border-neutral-400
              hover:text-heading
              dark:hover:border-neutral-500
            "
          >
            {stack.name}
          </span>
        ))}

        {/* More Technologies */}
        {stacks.length > featuredStacks.length && (
          <Link
            href="/stack"
            className="
              inline-flex items-center justify-center
              rounded-lg border border-dashed border-border
              px-3.5 py-2
              font-mono text-sm text-muted
              transition-colors duration-200
              hover:border-neutral-400
              hover:text-heading
              dark:hover:border-neutral-500
            "
          >
            + more
          </Link>
        )}
      </div>
    </section>
  );
}