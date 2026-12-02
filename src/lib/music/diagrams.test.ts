import { describe, expect, it } from "vitest";
import { getUkuleleDiagram } from "./diagrams";

describe("getUkuleleDiagram", () => {
  it("uses the open C shape 0003", () => {
    const diagram = getUkuleleDiagram("C");
    expect(diagram?.frets).toEqual([0, 0, 0, 3]);
    expect(diagram?.instrument).toBe("ukulele");
  });

  it("uses the open Am and G#m shapes", () => {
    expect(getUkuleleDiagram("Am")?.frets).toEqual([2, 0, 0, 0]);
    expect(getUkuleleDiagram("G#m")?.frets).toEqual([1, 3, 4, 2]);
  });

  it("still returns a 4-string shape for an unusual quality", () => {
    const diagram = getUkuleleDiagram("Cmaj9");
    expect(diagram?.frets).toHaveLength(4);
    expect(diagram?.approximated).toBe(true);
  });

  it("returns null for non-chords", () => {
    expect(getUkuleleDiagram("N.C.")).toBeNull();
  });
});
