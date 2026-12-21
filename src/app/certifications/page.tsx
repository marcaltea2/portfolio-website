import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

import { certifications } from "@/data/Certifications";
import CertificationCard from "@/components/ui/CertificationCard";

export const metadata: Metadata = {
  title: "Certifications | Chino Altea",
  description:
    "Certifications and completed professional training courses of Chino Altea.",
};

export default function CertificationsPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-6 md:px-8 lg:px-18">

      {/* Back Navigation */}
      <Link
        href="/#certifications"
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
      <div className="mb-14">
        <h1 className="font-pixel text-3xl text-heading md:text-4xl">
          Certifications
        </h1>

        <p className="mt-4 max-w-2xl font-sans text-sm leading-7 text-foreground">
          A collection of certificates, completed courses, and
          professional training programs that reflect my continuous
          learning journey in software development and technology.
        </p>
      </div>

      {/* Certifications Grid */}
      <section aria-label="All certifications">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certification) => (
            <CertificationCard
              key={certification.id}
              certification={certification}
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <div className="mt-16 border-t border-border pt-6">
        <p className="font-mono text-xs text-muted">
          Continuously learning and improving my craft.
        </p>
      </div>
    </main>
  );
}