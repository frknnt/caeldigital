"use client";

import { useEffect, useState } from "react";

/* Butondaki piksel animasyonunun kareleri (30x15 alanda 3x3'lük hücreler). */
const PIXEL_FRAMES = [
  "3,0 6,0 6,3 9,9 3,12 6,12 9,3 9,6 12,6 6,9 15,0 18,0 18,3 21,9 15,12 18,12 21,3 21,6 24,6 18,9",
  "6,0 9,9 6,12 9,3 12,6 9,0 12,3 9,12 15,6 12,9 18,0 21,9 18,12 21,3 24,6 21,0 24,3 27,6 24,9 21,12",
  "9,0 12,0 12,3 15,9 9,12 12,12 15,3 15,6 18,6 12,9 21,0 24,0 24,3 27,3 27,6 27,9 24,9 24,12 21,12",
  "12,0 15,9 12,12 15,3 18,6 15,0 18,3 15,12 21,6 18,9 24,0 27,3 27,9 24,12",
  "15,0 18,0 18,3 21,9 15,12 18,12 21,3 21,6 24,6 18,9 27,0 27,12",
  "18,0 21,9 18,12 21,3 24,6 21,0 24,3 27,6 24,9 21,12",
  "0,6 21,0 24,0 24,3 27,3 27,6 27,9 24,9 24,12 21,12",
  "0,3 3,6 0,6 0,9 24,0 27,0 27,3 27,9 27,12 24,12",
  "0,0 0,3 3,3 3,6 6,6 3,9 0,9 0,12 27,0 27,12",
  "3,0 6,3 3,12 9,6 6,9 0,0 3,3 6,6 3,9 0,12",
  "3,0 6,0 6,3 9,9 3,12 6,12 9,3 9,6 12,6 6,9 0,6",
  "6,0 9,9 6,12 9,3 12,6 9,0 12,3 9,12 15,6 12,9 0,3 3,6 0,6 0,9",
  "9,0 12,0 12,3 15,9 9,12 12,12 15,3 15,6 18,6 12,9 0,0 0,3 3,3 3,6 6,6 3,9 0,9 0,12",
  "3,0 6,3 3,12 9,6 6,9 12,0 15,9 12,12 15,3 18,6 15,0 18,3 15,12 21,6 18,9 0,0 3,3 6,6 3,9 0,12",
].map((f) => f.split(" ").map((c) => c.split(",").map(Number) as [number, number]));

export default function PixelIcon({
  fill = "#1f1f1f",
  stroke = "#fff",
}: {
  fill?: string;
  stroke?: string;
}) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % PIXEL_FRAMES.length), 225);
    return () => clearInterval(id);
  }, []);

  return (
    <svg
      viewBox="0 0 30 15"
      width={30}
      height={15}
      aria-hidden
      style={{ imageRendering: "pixelated", overflow: "visible" }}
    >
      {PIXEL_FRAMES[frame].map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={3}
          height={3}
          fill={fill}
          stroke={stroke}
          strokeWidth={0.2}
        />
      ))}
    </svg>
  );
}
