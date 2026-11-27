/** Ethene (C2H4) ball-and-stick geometry. Planar (z = 0); lengths in Å, H–C–C ≈ 121.5°, H–C–H ≈ 117°. */
export type AtomElement = "C" | "H";

export interface EtheneAtom {
  id: string;
  element: AtomElement;
  label: string;
  position: [number, number, number];
  bondedTo: string[];
}

const CC = 1.339;
const CH = 1.087;
const HCC = (121.5 * Math.PI) / 180;
const hx = CC / 2 - CH * Math.cos(HCC); // cos(121.5°) < 0 → H sits outward
const hy = CH * Math.sin(HCC);

export const etheneAtoms: EtheneAtom[] = [
  { id: "C1", element: "C", label: "C₁", position: [-CC / 2, 0, 0], bondedTo: ["C2", "H1", "H2"] },
  { id: "C2", element: "C", label: "C₂", position: [CC / 2, 0, 0], bondedTo: ["C1", "H3", "H4"] },
  { id: "H1", element: "H", label: "H₁", position: [-hx, hy, 0], bondedTo: ["C1"] },
  { id: "H2", element: "H", label: "H₂", position: [-hx, -hy, 0], bondedTo: ["C1"] },
  { id: "H3", element: "H", label: "H₃", position: [hx, hy, 0], bondedTo: ["C2"] },
  { id: "H4", element: "H", label: "H₄", position: [hx, -hy, 0], bondedTo: ["C2"] },
];

export interface EtheneBond {
  from: string;
  to: string;
  order: 1 | 2;
}

export const etheneBonds: EtheneBond[] = [
  { from: "C1", to: "C2", order: 2 },
  { from: "C1", to: "H1", order: 1 },
  { from: "C1", to: "H2", order: 1 },
  { from: "C2", to: "H3", order: 1 },
  { from: "C2", to: "H4", order: 1 },
];

export const elementInfo: Record<AtomElement, { nameAr: string; nameEn: string; atomicNumber: number; radius: number; color: string }> = {
  C: { nameAr: "كربون", nameEn: "Carbon", atomicNumber: 6, radius: 0.34, color: "#243746" },
  H: { nameAr: "هيدروجين", nameEn: "Hydrogen", atomicNumber: 1, radius: 0.22, color: "#FFFFFF" },
};

export const BOND_COLOR = "#D6AD60";

/** Angle in degrees at atom b between atoms a and c. */
export function bondAngle(a: string, b: string, c: string): number {
  const p = (id: string) => etheneAtoms.find((x) => x.id === id)!.position;
  const [A, B, C] = [p(a), p(b), p(c)];
  const u = A.map((v, i) => v - B[i]!);
  const w = C.map((v, i) => v - B[i]!);
  const dot = u.reduce((s, v, i) => s + v * w[i]!, 0);
  const len = (v: number[]) => Math.hypot(...v);
  return (Math.acos(dot / (len(u) * len(w))) * 180) / Math.PI;
}
