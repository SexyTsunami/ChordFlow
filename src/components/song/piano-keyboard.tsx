"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { chordTones, parseChord, type ChordTone } from "@/lib/music/chords";

const WHITE_W = 18;
const WHITE_H = 92;
const BLACK_W = 11;
const BLACK_H = 58;
const BLACK_PCS = new Set([1, 3, 6, 8, 10]);

type Key = {
  midi: number;
  pc: number;
  x: number;
};

function buildKeyboard(octaves = 2) {
  const start = 0;
  const end = octaves * 12;
  const whites: Key[] = [];
  const blacks: Key[] = [];
  for (let midi = start; midi <= end; midi += 1) {
    const pc = midi % 12;
    if (BLACK_PCS.has(pc)) blacks.push({ midi, pc, x: 0 });
    else whites.push({ midi, pc, x: whites.length * WHITE_W });
  }
  const whiteByMidi = new Map(whites.map((key) => [key.midi, key]));
  for (const black of blacks) {
    const left = whiteByMidi.get(black.midi - 1);
    black.x = (left?.x ?? 0) + WHITE_W - BLACK_W / 2;
  }
  return {
    whites,
    blacks,
    width: whites.length * WHITE_W,
    height: WHITE_H,
  };
}

const KEYBOARD = buildKeyboard(2);

function toneFor(pc: number, tones: ChordTone[]): ChordTone | undefined {
  return tones.find((tone) => tone.pc === pc);
}

function fillFor(tone: ChordTone | undefined, black: boolean): string {
  if (!tone) return black ? "#161310" : "#f4efe6";
  if (tone.role === "root") return "var(--color-amber)";
  if (tone.role === "bass") return "var(--color-rose)";
  return "var(--color-sage)";
}

function labelFill(tone: ChordTone, black: boolean): string {
  if (tone.role === "root") return "var(--color-amber-ink)";
  if (black && tone.role !== "bass") return "var(--color-surface)";
  return "var(--color-amber-ink)";
}

export function PianoKeyboard({
  chord,
  preferFlats,
  className,
}: {
  chord: string;
  preferFlats?: boolean;
  className?: string;
}) {
  const parsed = React.useMemo(() => parseChord(chord), [chord]);
  const tones = React.useMemo(
    () => chordTones(chord, preferFlats) ?? [],
    [chord, preferFlats],
  );
  if (!parsed || tones.length === 0) return null;

  const names = tones.map((tone) => tone.name).join(" ");
  const { whites, blacks, width, height } = KEYBOARD;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`${chord} piano keys: ${names}`}
      className={cn("h-auto w-full overflow-visible", className)}
    >
      {whites.map((key) => {
        const tone = toneFor(key.pc, tones);
        return (
          <g key={`w${key.midi}`}>
            <rect
              x={key.x}
              y={0}
              width={WHITE_W}
              height={WHITE_H}
              fill={fillFor(tone, false)}
              stroke="var(--color-line-strong)"
              strokeWidth={0.75}
              rx={1.2}
            />
            {tone ? (
              <text
                x={key.x + WHITE_W / 2}
                y={WHITE_H - 8}
                textAnchor="middle"
                fontSize={7}
                fontWeight={700}
                fill={labelFill(tone, false)}
                fontFamily="var(--font-sans)"
              >
                {tone.name}
              </text>
            ) : null}
          </g>
        );
      })}
      {blacks.map((key) => {
        const tone = toneFor(key.pc, tones);
        return (
          <g key={`b${key.midi}`}>
            <rect
              x={key.x}
              y={0}
              width={BLACK_W}
              height={BLACK_H}
              fill={fillFor(tone, true)}
              stroke={tone ? "var(--color-amber-ink)" : "#0b0908"}
              strokeWidth={0.6}
              rx={1}
            />
            {tone ? (
              <text
                x={key.x + BLACK_W / 2}
                y={BLACK_H - 7}
                textAnchor="middle"
                fontSize={6}
                fontWeight={700}
                fill={labelFill(tone, true)}
                fontFamily="var(--font-sans)"
              >
                {tone.name}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
