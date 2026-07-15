import { sitePath } from "@/lib/paths";

const links = [
  { href: "/#chronology", label: "Chronology" },
  { href: "/#archive", label: "Archive" },
  { href: "/#compare", label: "Compare" },
  { href: "/methodology/", label: "Methodology" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-[96rem] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href={sitePath("/")}
          className="group flex items-center gap-3 text-ink no-underline"
          aria-label="The Cartographic Archive, home"
        >
          <span className="grid size-9 place-items-center border border-ink bg-ink font-mono text-[10px] font-semibold tracking-[0.12em] text-paper transition-colors group-hover:bg-rust">
            CA
          </span>
          <span className="font-serif text-[1.12rem] font-semibold tracking-[-0.015em]">
            The Cartographic Archive
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={sitePath(link.href)}
              className="nav-link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <details className="mobile-menu relative md:hidden">
          <summary className="cursor-pointer list-none border border-ink/25 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.15em]">
            Menu
          </summary>
          <nav
            className="absolute right-0 top-[calc(100%+0.75rem)] grid w-52 border border-ink/20 bg-paper p-2 shadow-xl"
            aria-label="Mobile navigation"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={sitePath(link.href)}
                className="border-b border-ink/10 px-3 py-3 text-sm font-medium text-ink no-underline last:border-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
