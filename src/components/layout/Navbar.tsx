"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navigation } from "@/data/Navigations";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <>
      {/* Mobile Header */}
      <header className="relative z-50 flex h-13.5 items-center justify-between border-b border-neutral-200 bg-white px-6 lg:hidden">
        <Link
          href="/"
          onClick={closeMenu}
          className="font-pixel text-base font-normal text-black"
        >
          Chino Altea
        </Link>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="portfolio-sidebar"
          className="flex h-10 w-10 items-center justify-center text-neutral-700"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Navigation */}
      <aside
        id="portfolio-sidebar"
        className={`
          fixed inset-x-0 bottom-0 top-13.5 z-40
          w-full overflow-y-auto
          bg-white
          transition-transform duration-300 ease-in-out

          lg:sticky lg:top-0 lg:h-screen
          lg:w-65 lg:shrink-0
          lg:translate-x-0 lg:border-r lg:border-neutral-200

          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex min-h-full flex-col px-7 py-8 lg:px-6">
          {/* Desktop Branding */}
          <div className="mb-10 hidden lg:block">
            <Link href="/" className="font-pixel text-xl font-normal text-black">
              Chino Altea
            </Link>

            <p className="mt-1 font-mono text-xs text-neutral-500">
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
                  font-mono text-base leading-7
                  transition-colors hover:text-black
                  lg:text-sm

                  ${isActive ? "font-medium text-black" : "text-[#444444]"}
                `}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="mt-16 border-t border-neutral-200 pt-6">
            <p className="font-mono text-xs text-neutral-500">
              © {new Date().getFullYear()} Chino Altea
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
