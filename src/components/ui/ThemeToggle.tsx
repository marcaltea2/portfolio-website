"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Monitor, Sun, Moon } from "lucide-react";

const themes = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setMounted(true);
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="
        inline-flex items-center
        rounded-full border border-border
        bg-background p-1
      "
    >
      {themes.map((item) => {
        const Icon = item.icon;
        const isActive = mounted && theme === item.value;

        return (
          <button
            key={item.value}
            type="button"
            onClick={() => setTheme(item.value)}
            disabled={!mounted}
            aria-label={`${item.label} theme`}
            aria-pressed={isActive}
            title={`${item.label} theme`}
            className={`
              flex h-7 w-7 items-center justify-center
              rounded-full
              transition-colors duration-200

              ${
                isActive
                  ? "bg-neutral-100 text-neutral-900 dark:bg-neutral-700 dark:text-white"
                  : "text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
              }
            `}
          >
            <Icon size={16} strokeWidth={1.7} />
          </button>
        );
      })}
    </div>
  );
}