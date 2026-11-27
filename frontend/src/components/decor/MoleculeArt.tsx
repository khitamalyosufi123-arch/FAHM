import { cn } from "@/lib/utils";

/** Hero illustration: a central atom with orbits plus a small bonded molecule. Purely decorative. */
export function MoleculeArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className={cn("h-auto w-full", className)}>
      {/* soft backdrop disc */}
      <circle cx="200" cy="200" r="170" className="fill-mint" />
      <circle cx="200" cy="200" r="170" className="stroke-primary/15" strokeWidth="1" strokeDasharray="4 8" />

      {/* orbits */}
      <g className="animate-orbit">
        <ellipse cx="200" cy="200" rx="140" ry="52" className="stroke-primary" strokeWidth="2" />
        <circle cx="340" cy="200" r="9" className="fill-gold" />
      </g>
      <g className="animate-orbit-reverse">
        <ellipse
          cx="200"
          cy="200"
          rx="140"
          ry="52"
          className="stroke-primary/70"
          strokeWidth="2"
          transform="rotate(60 200 200)"
        />
        <circle cx="130" cy="79" r="7" className="fill-primary" />
      </g>
      <g className="animate-orbit">
        <ellipse
          cx="200"
          cy="200"
          rx="140"
          ry="52"
          className="stroke-primary/45"
          strokeWidth="2"
          transform="rotate(-60 200 200)"
        />
      </g>

      {/* nucleus */}
      <circle cx="200" cy="200" r="30" className="fill-primary" />
      <circle cx="191" cy="192" r="9" className="fill-gold" />
      <circle cx="210" cy="206" r="8" className="fill-surface/90" />

      {/* small molecule, top corner */}
      <g className="animate-float">
        <line x1="62" y1="70" x2="100" y2="44" className="stroke-ink/40" strokeWidth="3" />
        <line x1="62" y1="70" x2="58" y2="114" className="stroke-ink/40" strokeWidth="3" />
        <circle cx="62" cy="70" r="14" className="fill-primary" />
        <circle cx="100" cy="44" r="9" className="fill-gold" />
        <circle cx="58" cy="114" r="9" className="fill-surface stroke-primary" strokeWidth="2" />
      </g>

      {/* hexagon ring, bottom corner */}
      <g className="animate-float" style={{ animationDelay: "-3s" }}>
        <polygon
          points="330,300 352,313 352,339 330,352 308,339 308,313"
          className="stroke-gold"
          strokeWidth="3"
          fill="none"
        />
        <circle cx="330" cy="300" r="5" className="fill-primary" />
        <circle cx="308" cy="339" r="5" className="fill-primary" />
        <circle cx="352" cy="339" r="5" className="fill-primary" />
      </g>
    </svg>
  );
}

/** Very faint scattered atoms used as a page-corner ornament. */
export function AtomOrnament({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={cn("pointer-events-none", className)}>
      <ellipse cx="60" cy="60" rx="50" ry="18" className="stroke-current" strokeWidth="1.5" />
      <ellipse cx="60" cy="60" rx="50" ry="18" className="stroke-current" strokeWidth="1.5" transform="rotate(60 60 60)" />
      <ellipse cx="60" cy="60" rx="50" ry="18" className="stroke-current" strokeWidth="1.5" transform="rotate(-60 60 60)" />
      <circle cx="60" cy="60" r="6" className="fill-current" />
    </svg>
  );
}
