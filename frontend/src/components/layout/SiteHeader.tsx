import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";
import { navItems } from "./navItems";

const linkBase =
  "inline-flex min-h-11 items-center rounded-lg px-3 text-[0.95rem] font-semibold transition-colors";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Close the mobile menu whenever the page changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="container-page flex h-18 items-center justify-between gap-4 py-3">
        <Logo />

        <nav aria-label="القائمة الرئيسية" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  className={linkBase}
                  activeProps={{
                    className: "bg-primary text-primary-foreground",
                    "aria-current": "page",
                  }}
                  inactiveProps={{ className: "text-ink hover:bg-secondary hover:text-primary" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Button
          variant="soft"
          size="icon-touch"
          className="xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5!" /> : <Menu className="size-5!" />}
        </Button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="قائمة الهاتف"
        className={cn(
          "border-t border-border/70 bg-background xl:hidden",
          open ? "block animate-in fade-in slide-in-from-top-2" : "hidden",
        )}
      >
        <ul className="container-page grid gap-1 py-3">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className={cn(linkBase, "w-full min-h-12 px-4 text-base")}
                activeProps={{
                  className: "bg-primary text-primary-foreground",
                  "aria-current": "page",
                }}
                inactiveProps={{ className: "text-ink hover:bg-secondary" }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
