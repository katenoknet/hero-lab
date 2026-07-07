"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Главная" },
  { href: "/kids", label: "Kids" },
  { href: "/hero-card", label: "Карта" },
  { href: "/hero-path", label: "Путь героя" },
  { href: "/pricing", label: "Прайс" }
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-grayline bg-white/90 backdrop-blur-xl">
      <nav className="section-shell py-3">
        <div className="flex min-h-10 items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="HERO LAB"
            onClick={() => setIsOpen(false)}
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet text-sm font-bold text-white shadow-glow">
              HL
            </span>
            <span className="leading-none">
              <span className="block text-sm font-bold text-ink">HERO LAB</span>
              <span className="hidden text-xs font-medium text-muted sm:block">creative AI studio</span>
            </span>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ink transition hover:text-violet"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-[#eeeaf7] bg-white text-ink shadow-[0_12px_34px_rgba(29,18,45,0.08)] transition hover:border-[#cfc3df] md:hidden"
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
            <div className="mt-3 rounded-[1.5rem] border border-[#eeeaf7] bg-white p-2 shadow-[0_18px_58px_rgba(29,18,45,0.08)]">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-[1.1rem] px-4 py-3 text-sm font-semibold text-ink transition hover:bg-[#fbfaff] hover:text-violet"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
