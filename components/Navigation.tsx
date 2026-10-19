"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/", label: "Главная" },
  { href: "/private", label: "Путь героя" },
  { href: "/kids", label: "Kids" },
  { href: "/pricing", label: "Прайс" }
];

const highlightedItem = { href: "/hero-card", label: "Карта дня" };
const supportItem = { href: "/support", label: "Поддержать" };

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const pathname = usePathname();
  const isHiddenPage = pathname.startsWith("/herokriss");

  useEffect(() => {
    if (isHiddenPage) return;

    const updateHeaderState = () => setIsCompact(window.scrollY > 28);

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });

    return () => window.removeEventListener("scroll", updateHeaderState);
  }, [isHiddenPage]);

  if (isHiddenPage) return null;

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[rgba(117,104,232,0.14)] bg-white/76 backdrop-blur-xl transition-all duration-300 ${
        isCompact ? "shadow-[0_8px_28px_rgba(31,24,61,0.06)]" : "shadow-none"
      }`}
    >
      <nav className={`section-shell transition-all duration-300 ${isCompact ? "py-2" : "py-3"}`}>
        <div className="flex min-h-10 items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="HERO LAB"
            onClick={() => setIsOpen(false)}
          >
            <span
              className={`grid place-items-center rounded-xl bg-[var(--hl-accent)] text-sm font-bold text-white shadow-glow transition-all duration-300 ${
                isCompact ? "h-8 w-8" : "h-9 w-9"
              }`}
            >
              HL
            </span>
            <span className="leading-none">
              <span className="block text-sm font-bold text-ink">HERO LAB</span>
              <span className="hidden text-xs font-medium text-muted sm:block">creative AI studio</span>
            </span>
          </Link>

          <div className="hidden items-center gap-3 md:flex">
            <div className="flex items-center gap-1 rounded-[14px] bg-[#f3f2f6] p-[5px]">
              {navItems.map((item) => {
                const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative rounded-[10px] px-3 py-2.5 text-sm font-semibold transition-colors duration-200 hover:bg-[#f0edff] hover:text-[var(--hl-accent)] ${
                      isActive ? "bg-[#f0edff] text-[var(--hl-accent)] after:absolute after:bottom-1 after:left-3 after:right-3 after:h-px after:rounded-full after:bg-[var(--hl-accent)]" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <Link
              href={supportItem.href}
              className={`inline-flex h-10 items-center justify-center rounded-[24px] border border-[#dcd6fa] bg-[#faf9ff] px-4 text-sm font-semibold text-[#39245d] transition duration-200 hover:border-[#c6baf2] hover:bg-[#f3f0ff] ${
                pathname.startsWith(supportItem.href) ? "bg-[#f0edff]" : ""
              }`}
            >
              <span aria-hidden="true" className="mr-1.5 text-base leading-none">♡</span>
              {supportItem.label}
            </Link>

            <Link
              href={highlightedItem.href}
              className={`rounded-full px-5 py-2.5 text-sm font-bold shadow-[0_8px_22px_rgba(117,104,232,0.16)] transition duration-200 hover:shadow-[0_10px_26px_rgba(117,104,232,0.2)] ${
                pathname.startsWith(highlightedItem.href)
                  ? "bg-[var(--hl-accent)] text-white"
                  : "bg-[var(--hl-accent)] text-white hover:bg-lilac"
              }`}
            >
              {highlightedItem.label}
            </Link>
          </div>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-[#eeeaf7] bg-white/90 text-ink shadow-[0_12px_34px_rgba(29,18,45,0.08)] transition hover:border-[#cfc3df] hover:bg-[#f8f6ff] hover:text-violet md:hidden"
            aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
          >
            <span className="relative h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition duration-300 ${
                  isOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition duration-300 ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-5 rounded-full bg-current transition duration-300 ${
                  isOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        <div
          className={`md:hidden ${
            isOpen ? "grid grid-rows-[1fr] opacity-100" : "grid grid-rows-[0fr] opacity-0"
          } transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]`}
        >
          <div className="overflow-hidden">
            <div className="mt-3 rounded-[22px] border border-[#e8e6ee] bg-white/92 p-2 shadow-[0_8px_28px_rgba(31,24,61,0.06)] backdrop-blur-xl">
              <div className="rounded-[14px] bg-[#f3f2f6] p-[5px]">
                {navItems.map((item) => {
                  const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`relative block rounded-[10px] px-3 py-2.5 text-sm font-semibold transition-colors duration-200 hover:bg-[#f0edff] hover:text-[var(--hl-accent)] ${
                        isActive ? "bg-[#f0edff] text-[var(--hl-accent)] after:absolute after:bottom-1 after:left-3 after:right-3 after:h-px after:rounded-full after:bg-[var(--hl-accent)]" : "text-ink"
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <Link
                href={supportItem.href}
                className="mt-2 flex h-10 items-center justify-center rounded-[24px] border border-[#dcd6fa] bg-[#faf9ff] px-4 text-sm font-semibold text-[#39245d] transition hover:border-[#c6baf2] hover:bg-[#f3f0ff]"
                onClick={() => setIsOpen(false)}
              >
                <span aria-hidden="true" className="mr-1.5 text-base leading-none">♡</span>
                {supportItem.label}
              </Link>

              <Link
                href={highlightedItem.href}
                className="mt-2 block rounded-full bg-[var(--hl-accent)] px-5 py-3 text-center text-sm font-bold text-white shadow-[0_8px_22px_rgba(117,104,232,0.16)] transition duration-200 hover:bg-lilac hover:shadow-[0_10px_26px_rgba(117,104,232,0.2)]"
                onClick={() => setIsOpen(false)}
              >
                {highlightedItem.label}
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
