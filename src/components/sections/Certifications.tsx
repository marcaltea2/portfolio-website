import { ArrowRight } from "lucide-react";
import Link from "next/link";

import CertificationCard from "@/components/ui/CertificationCard";
import { certifications } from "@/data/Certifications";

export default function Certification() {
  const featuredCertifications = certifications.slice(0, 3);

  return (
    <section
      id="certifications"
      className="w-full"
    >
      {/* Section Header */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <h2 className="font-mono text-sm tracking-wide text-muted">
          Certifications
        </h2>

        <Link
          href="/certifications"
          className="
            inline-flex items-center gap-2
            font-mono text-xs uppercase
            tracking-wider text-muted
            transition-colors hover:text-heading
          "
        >
          All Certifications
          <ArrowRight size={14} strokeWidth={1.5} />
        </Link>
      </div>

      {/* Certification Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featuredCertifications.map((certification) => (
          <CertificationCard
            key={certification.id}
            certification={certification}
          />
        ))}
      </div>
    </section>
  );
}