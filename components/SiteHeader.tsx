"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { number: "01", label: "Work", href: "/work" },
  { number: "02", label: "About", href: "/about" },
  { number: "03", label: "Experience", href: "/experience" },
  { number: "04", label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/work"
      ? pathname === "/work" || pathname.startsWith("/work/")
      : pathname === href;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[#070812]/90 backdrop-blur-md">
        <div className="site-container flex h-16 items-center justify-between gap-6">
          <Link
            href="/"
            className="group flex items-baseline gap-3 text-[13px] font-semibold tracking-[0.14em] text-[var(--text)] uppercase"
          >
            <span>Barnabas Adejo</span>
            <span className="mono hidden text-[11px] font-normal tracking-[0.1em] text-[var(--dim)] sm:inline">
              / EEE · FUTA
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center gap-2 text-[13px] font-medium transition-colors duration-150 ${
                    active
                      ? "text-[var(--text)]"
                      : "text-[var(--muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-[1px] bg-[var(--blue)]"
                    />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <span className="mono ml-2 border-l border-[var(--line)] pl-6 text-[11px] tracking-[0.12em] text-[var(--dim)]">
              NIGERIA
            </span>
          </nav>

          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="mono inline-flex min-h-[40px] items-center gap-2.5 rounded-[3px] border border-[var(--line-strong)] bg-[var(--surface)] px-3.5 text-[11px] tracking-[0.14em] text-[var(--text)] uppercase md:hidden"
          >
            <span>Menu</span>
            <span aria-hidden="true" className="text-[var(--blue)]">
              +
            </span>
          </button>
        </div>
      </header>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="drawer-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setOpen(false)}
              className="drawer-backdrop"
            />
            <aside className="drawer-panel">
              <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
                <span className="mono text-[11px] tracking-[0.16em] text-[var(--muted)] uppercase">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mono inline-flex min-h-[36px] items-center gap-2 text-[11px] tracking-[0.14em] text-[var(--text)] uppercase"
                >
                  <span>Close</span>
                  <span aria-hidden="true" className="text-[var(--purple-soft)]">
                    ×
                  </span>
                </button>
              </div>

              <nav
                className="flex flex-1 flex-col justify-center"
                aria-label="Mobile navigation"
              >
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-[var(--line)] py-5"
                >
                  <span className="flex items-center gap-4">
                    <span className="mono w-6 text-[11px] text-[var(--dim)]">
                      00
                    </span>
                    <span className="text-xl font-semibold tracking-[-0.02em]">
                      Home
                    </span>
                  </span>
                  <span className="text-sm text-[var(--dim)]">↗</span>
                </Link>
                {navLinks.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between border-b border-[var(--line)] py-5"
                    >
                      <span className="flex items-center gap-4">
                        <span className="mono w-6 text-[11px] text-[var(--blue)]">
                          {item.number}
                        </span>
                        <span
                          className={`text-xl font-semibold tracking-[-0.02em] ${
                            active ? "text-[var(--text)]" : "text-[var(--text-secondary)]"
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>
                      <span
                        className={`text-sm ${
                          active ? "text-[var(--blue)]" : "text-[var(--dim)]"
                        }`}
                      >
                        ↗
                      </span>
                    </Link>
                  );
                })}
              </nav>

              <div className="border-t border-[var(--line)] pt-5">
                <p className="mono text-[11px] tracking-[0.12em] text-[var(--muted)]">
                  BARNABAS ADEJO · NIGERIA
                </p>
                <a
                  href="mailto:adejobarnabas0@gmail.com"
                  className="mt-2 block text-xs text-[var(--dim)] hover:text-[var(--text)]"
                >
                  adejobarnabas0@gmail.com
                </a>
              </div>
            </aside>
          </div>,
          document.body
        )}
    </>
  );
}
