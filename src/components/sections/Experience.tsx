import Link from "next/link";
import { ArrowRight } from "lucide-react";

import ExperienceTable from "@/components/ui/ExperienceTable";
import { experience } from "@/data/Experience";

export default function Experience() {
  const recentExperiences = experience.slice(0, 3);

  return (
    <section id="experience" className="w-full">
      {/* Section Header */}
      <div
        className="
          relative z-10
          mb-8 flex items-center justify-between gap-4
          
        "
      >
        <h2 className="font-mono text-sm text-muted">
          Experience
        </h2>

        <Link
          href="/experience"
          className="
            inline-flex items-center gap-2
            font-mono text-xs uppercase
            tracking-wide text-muted
            transition-colors hover:text-heading
          "
        >
          Full History
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Experience Table */}
      <div className="w-full border-t border-border">
        {recentExperiences.map((item) => (
          <ExperienceTable
            key={item.id}
            experience={item}
          />
        ))}
      </div>
    </section>
  );
}