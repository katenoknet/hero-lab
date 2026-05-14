import Link from "next/link";

const navItems = [
  { href: "/", label: "Главная" },
  { href: "/kids", label: "Kids" },
  { href: "/#projects", label: "Проекты" }
];

export function Navigation() {
  return (
    <header className="sticky top-0 z-50 border-b border-grayline bg-white/90 backdrop-blur-xl">
      <nav className="section-shell flex min-h-16 items-center justify-between gap-4 py-3">
        <Link href="/" className="group flex items-center gap-3" aria-label="HERO LAB">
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
        <a
          href="https://coreapp.ai/app/player/course/69a32a19a7faf301295811b8"
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-violet px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-lilac"
        >
          Начать
        </a>
      </nav>
    </header>
  );
}
