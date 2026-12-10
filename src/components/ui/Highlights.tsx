import type { ReactNode } from "react";

interface HighlightProps {
  icon?: ReactNode;
  children: ReactNode;
}

export default function Highlight({
  icon,
  children,
}: HighlightProps) {
  return (
    <span
      className="
        inline-flex items-center gap-1.5
        rounded-full
        bg-neutral-100 px-2.5 py-0.5
        align-middle
        font-sans text-sm font-medium leading-6
        text-neutral-900
        dark:bg-neutral-800 dark:text-neutral-100
      "
    >
      {icon}
      {children}
    </span>
  );
}