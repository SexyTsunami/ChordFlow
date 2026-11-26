import { describe, expect, it } from "vitest";
import { chordTonePitchClasses, chordTones } from "./chords";

describe("chordTones", () => {
  it("names a G#m triad from the written sharp root", () => {
    expect(chordTones("G#m")?.map((tone) => tone.name)).toEqual(["G#", "B", "D#"]);
    expect(chordTones("G#m")?.map((tone) => tone.role)).toEqual(["root", "tone", "tone"]);
  });

  it("names Cmaj7 and a slash-chord bass", () => {
    expect(chordTones("Cmaj7")?.map((tone) => tone.name)).toEqual(["C", "E", "G", "B"]);
    const slash = chordTones("D/F#");
    expect(slash?.map((tone) => tone.name)).toEqual(["D", "F#", "A"]);
    expect(slash?.find((tone) => tone.role === "bass")?.name).toBe("F#");
  });

  it("adds a bass note that is not in the triad", () => {
    const tones = chordTones("D/C");
    expect(tones?.map((tone) => tone.name)).toEqual(["D", "F#", "A", "C"]);
    expect(tones?.find((tone) => tone.role === "bass")?.name).toBe("C");
  });
});

describe("chordTonePitchClasses", () => {
  it("returns null for non-chords", () => {
    expect(chordTonePitchClasses("N.C.")).toBeNull();
    expect(chordTonePitchClasses("Bridge")).toBeNull();
  });

  it("returns a minor-seventh set for Am7", () => {
    expect(chordTonePitchClasses("Am7")).toEqual([9, 0, 4, 7]);
  });
});
