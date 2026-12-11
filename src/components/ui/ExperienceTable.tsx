import type { Experience } from "@/data/Experience";

export default function ExperienceTable({
    experience,
}: {
    experience: Experience;
}) {
    const formatDate = (date: Date | null) => {
        if (!date) return "Present";

        return date.getFullYear().toString();
    };
    return (
        <div
            className="
        grid grid-cols-1 gap-2
        border-b border-border
        py-5
        sm:grid-cols-[140px_minmax(0,1fr)_minmax(0,1fr)]
        sm:items-start
        sm:gap-4
        lg:gap-x-4  
      "
        >
            {/* Column 1: Employment Dates */}
            <div className="font-mono text-xs text-muted">
                {formatDate(experience.startDate)}
                {" — "}
                {experience.endDate ? formatDate(experience.endDate) : "Present"}
            </div>

            {/* Column 2: Position */}
            <h3 className="font-sans text-sm font-semibold text-heading">
                {experience.position}
            </h3>

            {/* Column 3: Company */}
            <p className="font-mono text-xs text-foreground lg:justify-self-end lg:text-right">
                {experience.company}
            </p>
        </div>
    );
}