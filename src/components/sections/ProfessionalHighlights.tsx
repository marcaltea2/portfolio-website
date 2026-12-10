import { ArrowUpRight } from "lucide-react";
import {expertise, statistics} from "@/data/Expertise";


export default function ProfessionalHighlights() {
  return (
    <section
      aria-label="Professional highlights"
      className="w-full py-12 md:py-12"
    >
      {/* Expertise */}
      <div className="grid grid-cols-3 border-t border-border">
        {expertise.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`
                flex flex-col md:flex-row items-start md:items-center gap-4
                border-b border-border
                px-4 py-6
                sm:px-5

                ${
                  index !== 0
                    ? "sm:border-l"
                    : ""
                }
              `}
            >
              <Icon
                size={25}
                strokeWidth={1.5}
                className="shrink-0 text-foreground"
              />

              <div className="min-w-0">
                <h3 className="font-mono text-xs font-semibold text-heading">
                  {item.title}
                </h3>

                <p className="mt-1 font-mono text-[9px] uppercase tracking-wide text-muted">
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Statistics */}
     <div className="grid grid-cols-3 border-t border-border">
        {statistics.map((item, index) => (
          <div
            key={item.label}
            className={`
              flex flex-col items-start
              border-b border-border
              px-4 py-6
              sm:px-5

              ${
                index !== 0
                  ? "sm:border-l"
                  : ""
              }
            `}
          >
            <div className="flex items-start gap-1">
              <span className="font-pixel text-xl font-normal tracking-tight text-foreground">
                {item.value}
              </span>

              <ArrowUpRight
                size={14}
                strokeWidth={1.5}
                className="mt-1 text-muted/50"
              />
            </div>

            <p className="mt-1 font-mono text-[9px] uppercase tracking-wide text-muted">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}