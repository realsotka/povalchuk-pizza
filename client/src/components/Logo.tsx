import { useId } from "react";
import { FISH_PATH, D_PATH, WORD_PATHS } from "./logo-paths";

type Tone = "color" | "white" | "dark";

/** Логотип Povalchuk з логобука. tone: color (основний), white (на кольоровому/темному), dark (монохром). */
export function Logo({
  tone = "color",
  variant = "full",
  className,
  animated = false,
}: {
  tone?: Tone;
  variant?: "full" | "mark";
  className?: string;
  animated?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const gD = `pvD${uid}`;
  const gW = `pvW${uid}`;
  const fish = tone === "color" ? "#76BCF3" : tone === "white" ? "#fff" : "#1E1E1E";
  const d = tone === "color" ? `url(#${gD})` : tone === "white" ? "#fff" : "#1E1E1E";
  const word = tone === "color" ? `url(#${gW})` : tone === "white" ? "#fff" : "#1E1E1E";
  const viewBox = variant === "mark" ? "1293 405 311 170" : "1241 405 398 270";
  return (
    <svg viewBox={viewBox} className={className} overflow="visible" role="img" aria-label="Povalchuk">
      <defs>
        <linearGradient id={gD} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2b2e31" />
          <stop offset="1" stopColor="#5a636a" />
        </linearGradient>
        <linearGradient id={gW} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#474e54" />
          <stop offset="1" stopColor="#7a8892" />
        </linearGradient>
      </defs>
      <path className={animated ? "pv-fish" : undefined} d={FISH_PATH} fill={fish} />
      <path className={animated ? "pv-d" : undefined} d={D_PATH} fill={d} />
      {variant === "full" && (
        <g className={animated ? "pv-word" : undefined}>
          {WORD_PATHS.map((p, i) => (
            <path key={i} d={p} fill={word} />
          ))}
        </g>
      )}
    </svg>
  );
}
