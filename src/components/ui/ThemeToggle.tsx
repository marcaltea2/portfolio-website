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
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setMounted(true);
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  const changeTheme = async (
    newTheme: string,
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (isAnimating || theme === newTheme) return;

    // Respect reduced-motion preferences
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      !document.startViewTransition ||
      prefersReducedMotion
    ) {
      setTheme(newTheme);
      return;
    }

    // Get the clicked button's position
    const rect = event.currentTarget.getBoundingClientRect();

    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    // Calculate radius needed to cover the viewport
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const clipPath = [
      `circle(0px at ${x}px ${y}px)`,
      `circle(${endRadius}px at ${x}px ${y}px)`,
    ];

    // Determine the actual resulting theme
    const targetTheme =
      newTheme === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : newTheme;

    setIsAnimating(true);

    try {
      const transition = document.startViewTransition(async () => {
        setTheme(newTheme);

        // Wait for next-themes to update the HTML class
        if (
          !document.documentElement.classList.contains(targetTheme)
        ) {
          await new Promise<void>((resolve) => {
            const observer = new MutationObserver(() => {
              if (
                document.documentElement.classList.contains(targetTheme)
              ) {
                observer.disconnect();
                resolve();
              }
            });

            observer.observe(document.documentElement, {
              attributes: true,
              attributeFilter: ["class"],
            });

            // Avoid waiting indefinitely if the update fails
            window.setTimeout(() => {
              observer.disconnect();
              resolve();
            }, 1000);
          });
        }
      });

      await transition.ready;

      document.documentElement.animate(
        {
          clipPath,
        },
        {
          duration: 650,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        }
      );

      await transition.finished;
    } catch {
      // Theme changes even if the animation is unavailable
    } finally {
      setIsAnimating(false);
    }
  };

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
            onClick={(event) => changeTheme(item.value, event)}
            disabled={!mounted || isAnimating}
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