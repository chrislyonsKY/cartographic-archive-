import { sitePath } from "@/lib/paths";

export function SiteFooter() {
  return (
    <footer className="border-t border-paper/15 bg-ink text-paper">
      <div className="mx-auto grid max-w-[96rem] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1fr_auto] md:items-end lg:px-12">
        <div>
          <p className="font-serif text-3xl tracking-tight">The Cartographic Archive</p>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-paper/60">
            A small digital exhibition about how maps became instruments of memory,
            navigation, administration, analysis, and computation.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/65">
          <a className="footer-link" href={sitePath("/methodology/")}>Sources & methodology</a>
          <a className="footer-link" href="https://github.com/chrislyonsKY/cartographic-archive-">Source code</a>
          <a className="footer-link" href={sitePath("/#top")}>Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
