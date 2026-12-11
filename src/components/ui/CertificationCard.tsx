import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import type { Certification } from "@/data/Certifications";

export default function CertificationCard({
    certification,
}: {
    certification: Certification;
}) {
    return (
        <article
            className="
            flex min-h-52 flex-col items-center
            rounded-xl border border-border
            bg-background px-4 py-6
            text-center
            shadow-[0_4px_20px_rgba(0,0,0,0.03)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]
            motion-reduce:transition-none
      "
        >
            {/* Company Logo */}
            <div
                className="
          mb-4 flex h-12 w-12
          items-center justify-center
          rounded-lg border border-border
          bg-white p-2
        "
            >
                <Image
                    src={certification.logo}
                    alt={`${certification.issuer} logo`}
                    width={36}
                    height={36}
                    className="h-full w-full object-contain"
                />
            </div>

            {/* Certification Title */}
            <h3
                className="
                font-sans text-sm font-semibold
                leading-snug text-heading
                "
            >
                {certification.title}
            </h3>

            {/* Issuer */}
            <p
                className="
                mt-2 font-mono text-[10px]
                uppercase tracking-wide text-muted
                "
            >
                {certification.issuer}
            </p>

            {/* Certificate Link */}
            <div className="mt-auto pt-5">
                <a
                    href={certification.certificateFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                    inline-flex items-center gap-1.5
                    font-mono text-[10px]
                    uppercase tracking-widest
                    text-muted
                    transition-colors hover:text-heading
                    "
                >
                    View Certificate
                    <ArrowUpRight size={12} />
                </a>
            </div>
        </article>
    );
}