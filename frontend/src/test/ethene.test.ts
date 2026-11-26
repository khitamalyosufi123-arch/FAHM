import { describe, expect, it } from "vitest";
import { bondAngle, etheneAtoms, etheneBonds } from "@/data/ethene";

describe("ethene model", () => {
  it("has 2 C and 4 H atoms", () => {
    expect(etheneAtoms.filter((a) => a.element === "C")).toHaveLength(2);
    expect(etheneAtoms.filter((a) => a.element === "H")).toHaveLength(4);
  });
  it("has one C=C double bond and four C–H single bonds", () => {
    expect(etheneBonds.filter((b) => b.order === 2).map((b) => b.from + b.to)).toEqual(["C1C2"]);
    expect(etheneBonds.filter((b) => b.order === 1)).toHaveLength(4);
  });
  it("is planar", () => {
    etheneAtoms.forEach((a) => expect(a.position[2]).toBe(0));
  });
  it("bond angles around each carbon sum to 360° and are near 120°", () => {
    for (const [c, o, h1, h2] of [["C1", "C2", "H1", "H2"], ["C2", "C1", "H3", "H4"]] as const) {
      const angles = [bondAngle(o, c, h1), bondAngle(o, c, h2), bondAngle(h1, c, h2)];
      angles.forEach((x) => expect(Math.abs(x - 120)).toBeLessThan(4));
      expect(angles.reduce((s, x) => s + x, 0)).toBeCloseTo(360, 5);
    }
  });
});
