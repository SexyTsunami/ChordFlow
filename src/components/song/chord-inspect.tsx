"use client";

import { Guitar, Music2, Piano } from "lucide-react";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { chordTones } from "@/lib/music/chords";
import { getChordDiagram, getUkuleleDiagram } from "@/lib/music/diagrams";
import { ChordDiagramView } from "./chord-diagram";
import { PianoKeyboard } from "./piano-keyboard";

export function ChordInspectDialog({
  chord,
  guitarChord,
  capo = 0,
  preferFlats,
  onClose,
}: {
  chord: string | null;
  guitarChord?: string | null;
  capo?: number;
  preferFlats?: boolean;
  onClose: () => void;
}) {
  const sounding = chord;
  const shape = guitarChord || chord;
  const open = Boolean(sounding);
  const guitar = shape ? getChordDiagram(shape) : null;
  const ukulele = sounding ? getUkuleleDiagram(sounding) : null;
  const tones = sounding ? chordTones(sounding, preferFlats) : null;
  const noteList = tones?.map((tone) => tone.name).join(" · ");
  const hasBass = Boolean(tones?.some((tone) => tone.role === "bass"));
  const capoHint = Boolean(capo > 0 && shape && shape !== sounding);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="chord-token text-xl">{sounding}</DialogTitle>
          <DialogDescription>
            {capoHint
              ? `Finger ${shape} on guitar with capo ${capo}. Ukulele and piano show sounding ${sounding}.`
              : "Guitar, ukulele, and piano fingerings."}
          </DialogDescription>
        </DialogHeader>
        <DialogBody className="space-y-5">
          {noteList ? (
            <p className="font-mono text-sm text-ink-muted">{noteList}</p>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <section className="space-y-2">
              <p className="flex items-center gap-1.5 text-[10px] font-medium tracking-[0.14em] text-ink-faint uppercase">
                <Guitar className="size-3.5" />
                Guitar
              </p>
              {guitar && shape ? (
                <div className="flex justify-center rounded-xl border border-line bg-surface-2/70 p-4">
                  <ChordDiagramView chord={shape} size="lg" showNotes />
                </div>
              ) : (
                <p className="text-sm text-ink-muted">No guitar shape for this symbol.</p>
              )}
            </section>

            <section className="space-y-2">
              <p className="flex items-center gap-1.5 text-[10px] font-medium tracking-[0.14em] text-ink-faint uppercase">
                <Music2 className="size-3.5" />
                Ukulele
              </p>
              {ukulele && sounding ? (
                <div className="flex justify-center rounded-xl border border-line bg-surface-2/70 p-4">
                  <ChordDiagramView
                    chord={sounding}
                    size="lg"
                    showNotes
                    instrument="ukulele"
                  />
                </div>
              ) : (
                <p className="text-sm text-ink-muted">No ukulele shape for this symbol.</p>
              )}
            </section>
          </div>

          <section className="space-y-2">
            <p className="flex items-center gap-1.5 text-[10px] font-medium tracking-[0.14em] text-ink-faint uppercase">
              <Piano className="size-3.5" />
              Piano
            </p>
            {sounding && tones?.length ? (
              <div className="rounded-xl border border-line bg-surface-2/70 p-3">
                <PianoKeyboard chord={sounding} preferFlats={preferFlats} />
                <p className="mt-2 text-[11px] leading-relaxed text-ink-faint">
                  {hasBass
                    ? "Amber is the root, rose is the slash bass, sage is the other notes."
                    : "Amber is the root. Sage is the other notes in the chord."}
                </p>
              </div>
            ) : (
              <p className="text-sm text-ink-muted">No piano notes for this symbol.</p>
            )}
          </section>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}
