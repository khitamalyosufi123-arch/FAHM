import { Link } from "@tanstack/react-router";

import { sections } from "@/data/sections";

const footerPaths = ["/basics", "/olympiad-topics", "/assistant", "/progress", "/explore"];

import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-brand-gradient text-primary-foreground">
      <div className="container-page grid gap-8 py-10 md:grid-cols-[1.2fr_2fr] md:items-start">
        <div className="space-y-3">
          <Logo tone="light" />
          <p className="max-w-xs text-sm text-primary-foreground/80">
            منصة فَهْم لتعليم الكيمياء والاستعداد لأولمبيادات الكيمياء.
          </p>
        </div>
        <nav aria-label="روابط الأقسام">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
            {sections.filter((s) => footerPaths.includes(s.to)).map((s) => (
              <li key={s.to}>
                <Link
                  to={s.to}
                  className="inline-flex min-h-11 items-center text-sm text-primary-foreground/85 transition-colors hover:text-gold"
                >
                  {s.titleAr}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-primary-foreground/15">
        <p className="container-page py-4 text-center text-xs text-primary-foreground/70">
          © {new Date().getFullYear()} فَهْم | FAHM
        </p>
      </div>
    </footer>
  );
}
