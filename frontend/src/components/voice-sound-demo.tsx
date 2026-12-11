"use client";

import { useEffect, useState } from "react";
import { AudioLines, Music2, Sparkles } from "lucide-react";

interface MixMode {
  id: string;
  label: string;
  voiceLabel: string;
  timbreBadge: string;
  atmosphereBadge: string;
  statusText: string;
}

const MIX_MODES: MixMode[] = [
  {
    id: "hindi",
    label: "Hindi Dub",
    voiceLabel: "Cloned Voice · Hindi",
    timbreBadge: "Voice transfer",
    atmosphereBadge: "BGM + SFX Intact",
    statusText: "Blending cloned Hindi voice with original atmosphere",
  },
  {
    id: "bengali",
    label: "Bengali Dub",
    voiceLabel: "Cloned Voice · Bengali",
    timbreBadge: "Voice transfer",
    atmosphereBadge: "BGM + SFX Intact",
    statusText: "Blending cloned Bengali voice with original atmosphere",
  },
  {
    id: "original",
    label: "Original",
    voiceLabel: "Source Dialogue · English",
    timbreBadge: "Reference Speaker",
    atmosphereBadge: "Original Mix",
    statusText: "Extracting vocal timbre & isolating background stem",
  },
];

const VOICE_BARS = [0.45, 0.82, 0.6, 0.95, 0.7, 0.88, 0.5, 0.78, 0.92, 0.55, 0.84, 0.65, 0.76, 0.48];
const BGM_BARS = [0.35, 0.42, 0.5, 0.46, 0.38, 0.52, 0.48, 0.4, 0.44, 0.5, 0.42, 0.36, 0.45, 0.4];

export function VoiceSoundDemo({ eyebrow }: { eyebrow: string }) {
  const [modeId, setModeId] = useState<string>("hindi");
  const [tick, setTick] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const activeMode = MIX_MODES.find((m) => m.id === modeId) ?? MIX_MODES[0];

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    motionQuery.addEventListener("change", handleChange);
    return () => motionQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setTick((t) => (t + 1) % 1000);
    }, 140);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  const phaseIndex = Math.floor(tick / 18) % 3;
  const phaseLabel =
    phaseIndex === 0
      ? "Isolating vocals & ambience…"
      : phaseIndex === 1
        ? "Transferring speaker timbre…"
        : activeMode.statusText;

  return (
    <div className="flex h-full w-full flex-col justify-between gap-2.5 rounded-[20px] border border-navy/[0.06] bg-paper/85 p-4 sm:gap-3 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-sub text-[11px] font-semibold tracking-[0.14em] text-navy/60 sm:text-xs">
          {eyebrow}
        </span>
        <div
          className="flex flex-wrap items-center justify-end gap-1"
          role="group"
          aria-label="Audio mix mode"
        >
          {MIX_MODES.map((mode) => {
            const isSelected = mode.id === modeId;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setModeId(mode.id)}
                aria-pressed={isSelected}
                className={`rounded-full px-2 py-0.5 font-sub text-[11px] font-semibold transition-colors duration-150 ${
                  isSelected
                    ? "bg-accent text-paper shadow-sm"
                    : "bg-navy/[0.05] text-navy/70 hover:bg-navy/[0.1] hover:text-ink"
                }`}
              >
                {mode.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-2">
        <div className="rounded-xl border border-accent/25 bg-accent/[0.05] px-3.5 py-2.5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 font-sub text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
              <AudioLines aria-hidden="true" className="h-3 w-3" />
              {activeMode.voiceLabel}
            </span>
            <span className="rounded-full bg-accent/15 px-2 py-0.5 font-sub text-[10px] font-semibold text-accent">
              {activeMode.timbreBadge}
            </span>
          </div>
          <div className="flex h-7 items-end gap-1" aria-hidden="true">
            {VOICE_BARS.map((base, i) => {
              const wave = reducedMotion
                ? base
                : Math.max(
                    0.22,
                    Math.min(
                      1,
                      base *
                        (0.65 +
                          0.35 * Math.sin(tick * 0.45 + i * 0.7) +
                          0.15 * Math.cos(tick * 0.25 - i * 0.4)),
                    ),
                  );
              return (
                <span
                  key={i}
                  className="flex-1 rounded-full bg-accent/80 transition-all duration-150"
                  style={{ height: `${Math.round(wave * 100)}%` }}
                />
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-navy/[0.08] bg-panel/60 px-3.5 py-2.5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 font-sub text-[10px] font-semibold uppercase tracking-[0.12em] text-navy/65">
              <Music2 aria-hidden="true" className="h-3 w-3" />
              Soundtrack &amp; Atmosphere
            </span>
            <span className="rounded-full bg-navy/[0.07] px-2 py-0.5 font-sub text-[10px] font-semibold text-navy/70">
              {activeMode.atmosphereBadge}
            </span>
          </div>
          <div className="flex h-5 items-end gap-1" aria-hidden="true">
            {BGM_BARS.map((base, i) => {
              const wave = reducedMotion
                ? base
                : Math.max(
                    0.2,
                    Math.min(
                      0.85,
                      base * (0.78 + 0.22 * Math.sin(tick * 0.25 + i * 0.5)),
                    ),
                  );
              return (
                <span
                  key={i}
                  className="flex-1 rounded-full bg-navy/35 transition-all duration-150"
                  style={{ height: `${Math.round(wave * 100)}%` }}
                />
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 rounded-lg bg-navy/[0.04] px-3 py-1.5">
        <span className="flex items-center gap-1.5 truncate font-sub text-[11px] font-medium text-ink-soft">
          <Sparkles aria-hidden="true" className="h-3 w-3 shrink-0 text-accent" />
          <span className="truncate">{reducedMotion ? activeMode.statusText : phaseLabel}</span>
        </span>
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80" />
      </div>
    </div>
  );
}
