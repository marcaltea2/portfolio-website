import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

import { stacks } from "@/data/Stacks";

export const metadata: Metadata = {
  title: "Tech Stack | Chino Altea",
  description:
    "Technologies, frameworks, and development tools used by Chino Altea.",
};

export default function StackPage() {
  const categories = [
    ...new Set(stacks.map((stack) => stack.category)),
  ];

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-6 md:px-8 lg:px-18">

      {/* Back Navigation */}
      <Link
        href="/#stack"
        className="mb-12 inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-heading"
      >
        <ArrowLeft size={14} />
        Back to Home
      </Link>

      {/* Page Header */}
      <div className="mb-14">

        <h1 className="font-pixel text-3xl text-heading md:text-4xl">
          Tech Stack
        </h1>

        <p className="mt-4 max-w-2xl font-sans text-sm leading-7 text-foreground">
          A collection of technologies, frameworks, and tools
          I&apos;ve worked with throughout my software development journey.
        </p>
      </div>

      {/* Stack Categories */}
      <div className="space-y-12">
        {categories.map((category) => {
          const categoryStacks = stacks.filter(
            (stack) => stack.category === category
          );

          return (
            <section key={category}>

              {/* Category Header */}
              <div className="mb-5 flex items-center gap-3">
                <h2 className="font-mono text-sm font-medium text-heading">
                  {category}
                </h2>
              </div>

              {/* Technology Badges */}
              <div className="flex flex-wrap gap-2.5">
                {categoryStacks.map((stack) => (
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
              </div>

            </section>
          );
        })}
      </div>
      {/* Footer */}
      <div className="mt-16 border-t border-border pt-6">
        <p className="font-mono text-xs text-muted">
          Building with modern technologies, always exploring what&apos;s next
        </p>
      </div>
    </main>
  );
}