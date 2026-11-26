import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

/** FAHM wordmark with a small atom mark. */
export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <Link
      to="/"
      aria-label="فَهْم — الصفحة الرئيسية"
      className={cn("group inline-flex items-center gap-2.5 rounded-lg", className)}
    >
      <span
        className={cn(
          "grid size-10 place-items-center rounded-xl transition-transform group-hover:rotate-12",
          tone === "dark" ? "bg-primary text-primary-foreground" : "bg-surface/10 text-gold",
        )}
      >
        <svg viewBox="0 0 40 40" className="size-7" fill="none" aria-hidden="true">
          <ellipse cx="20" cy="20" rx="15" ry="6" stroke="currentColor" strokeWidth="1.6" />
          <ellipse
            cx="20"
            cy="20"
            rx="15"
            ry="6"
            stroke="currentColor"
            strokeWidth="1.6"
            transform="rotate(60 20 20)"
          />
          <ellipse
            cx="20"
            cy="20"
            rx="15"
            ry="6"
            stroke="currentColor"
            strokeWidth="1.6"
            transform="rotate(-60 20 20)"
          />
          <circle cx="20" cy="20" r="3.2" className="fill-gold" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-2xl font-extrabold",
            tone === "dark" ? "text-primary" : "text-primary-foreground",
          )}
        >
          فَهْم
        </span>
        <span
          className={cn(
            "mt-1 text-[0.65rem] font-bold tracking-[0.3em]",
            tone === "dark" ? "text-gold" : "text-gold",
          )}
          dir="ltr"
        >
          FAHM
        </span>
      </span>
    </Link>
  );
}
