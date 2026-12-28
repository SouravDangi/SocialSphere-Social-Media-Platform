import React from "react";

// Solid muted colours picked from the username — no gradients.
const COLORS = ["#0e7c5b", "#1d6fb8", "#b8541d", "#7a4a21", "#4a5d23", "#8a3b5e", "#33526b", "#6b4a8a"];

export default function Avatar({ name = "?", size = 42, ring = false }) {
  const clean = String(name || "?").trim();
  const initials = clean
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("") || "?";
  let hash = 0;
  for (const ch of clean) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  const bg = COLORS[hash % COLORS.length];
  return (
    <span
      className={ring ? "avatar avatar-ring" : "avatar"}
      style={{ width: size, height: size, background: bg, fontSize: Math.max(12, size * 0.38) }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
