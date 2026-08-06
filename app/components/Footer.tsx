"use client";

export default function Footer() {
  return (
    <footer
      className="border-t border-white/5 bg-background px-6 py-16 lg:px-8"
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1 text-2xl font-semibold tracking-tight"
            >
              <span className="text-white font-[family-name:var(--font-space-grotesk)]">
                ocijeni
              </span>
              <span className="gradient-text font-[family-name:var(--font-space-grotesk)]">
                .ba
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-foreground/50">
              Najveca platforma za recenzije tvrtki u Bosni i Hercegovini.
              Povezujemo korisnike s provjerenim uslugama i pomazemo tvrtkama
              da izgrade povjerenje.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white">
              Istrazi
            </h4>
            <ul className="mt-5 space-y-3">
              {[
                { label: "Kategorije", href: "#kategorije" },
                { label: "Prednosti", href: "#prednosti" },
                { label: "Paketi", href: "#paketi" },
                { label: "Priče", href: "#testimonials" },
                { label: "Kontakt", href: "#kontakt" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-sm text-foreground/60 transition-colors hover:text-emerald-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white">
              Kontakt
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-foreground/60">
              <li>info@ocijeni.ba</li>
              <li>+387 33 123 456</li>
              <li>Sarajevo, Bosna i Hercegovina</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-foreground/40">
            © {new Date().getFullYear()} ocijeni.ba. Fiktivni dizajn koncept.
          </p>
          <p className="text-center text-xs text-foreground/40 sm:text-right">
            Fotografije preko{" "}
            <a
              href="https://unsplash.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline transition-colors hover:text-foreground/70"
            >
              Unsplash Source
            </a>{" "}
            i{" "}
            <a
              href="https://pexels.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline transition-colors hover:text-foreground/70"
            >
              Pexels
            </a>
            . Besplatne fotografije za upotrebu.
          </p>
        </div>
      </div>
    </footer>
  );
}
