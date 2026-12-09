"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { navigation } from "@/data/Navigations";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);

  const closeMenu = () => setIsOpen(false);

  // Close menu when navigating to another page
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setIsOpen(false);
    }, 0);

    return () => window.clearTimeout(timeout);
  }, [pathname]);

  // Lock scrolling and handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const previousOverflow = document.body.style.overflow;

    if (!mediaQuery.matches) {
      document.body.style.overflow = "hidden";
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (mediaQuery.matches) return;

      if (event.key === "Escape") {
        closeMenu();
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements =
        sidebarRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );

      if (!focusableElements?.length) return;

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    const handleResize = () => {
      if (mediaQuery.matches) {
        document.body.style.overflow = previousOverflow;
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleResize);

    const firstLink =
      sidebarRef.current?.querySelector<HTMLElement>("a[href]");

    if (!mediaQuery.matches) {
      firstLink?.focus();
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, [isOpen]);

  return (
    <>
      {/* Mobile Header */}
      <header
        className="
          relative z-50
          flex h-13.5 items-center justify-between
          border-b border-border
          bg-background px-6
          lg:hidden
        "
      >
        <Link
          href="/"
          onClick={closeMenu}
          className="
            font-pixel text-base font-normal
            text-foreground
          "
        >
          Chino Altea
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="portfolio-sidebar"
          className="
            flex h-10 w-10
            items-center justify-center
            text-foreground
            transition-opacity hover:opacity-60
          "
        >
          {isOpen ? (
            <X size={20} strokeWidth={1.7} />
          ) : (
            <Menu size={20} strokeWidth={1.7} />
          )}
        </button>
      </header>

      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        id="portfolio-sidebar"
        aria-label="Portfolio navigation"
        className={`
          fixed inset-x-0 bottom-0 top-13.5 z-40
          w-full overflow-y-auto
          bg-background text-foreground
          transition-transform duration-300 ease-in-out

          lg:sticky lg:top-0 lg:h-screen
          lg:w-65 lg:shrink-0
          lg:translate-x-0
          lg:border-r lg:border-border

          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div
          className="
            flex min-h-full flex-col
            px-7 py-8
            lg:px-6
          "
        >
          {/* Desktop Branding */}
          <div className="mb-10 hidden lg:block">
            <Link
              href="/"
              className="
                font-pixel text-xl font-normal
                text-foreground
              "
            >
              Chino Altea
            </Link>

            <p className="mt-1 font-mono text-xs text-muted">
              Software Engineer
            </p>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="flex flex-1 flex-col gap-4"
          >
            {navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href.startsWith("/#")
                    ? false
                    : pathname === item.href;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={isActive ? "page" : undefined}
                  className={`
                    font-mono
                    text-base leading-7
                    transition-colors duration-200
                    hover:text-foreground
                    lg:text-sm

                    ${
                      isActive
                        ? "font-medium text-foreground"
                        : "text-muted"
                    }
                  `}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="mt-16 border-t border-border pt-6">
            {/* Theme Toggle */}
            <div className="mb-6">
              <ThemeToggle />
            </div>

            {/* Copyright */}
            <p className="font-mono text-xs text-muted">
              © {new Date().getFullYear()} Chino Altea
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}