"use client"

import { useEffect, useState } from "react"

const useDraw = (length = 600) => {
  const [offset, setOffset] = useState(length)

  useEffect(() => {
    const i = setInterval(() => {
      setOffset((o) => (o <= 0 ? length : o - 6))
    }, 30)
    return () => clearInterval(i)
  }, [length])

  return offset
}

export default function FlowersAnimation() {
  const offset = useDraw()

  return (
    <svg width="100%" height={420} viewBox="0 0 900 420" preserveAspectRatio="xMidYMid meet" className="w-full h-auto">
      {/* ================= TALLOS ================= */}
      {[100, 220, 340, 460, 580, 700, 820].map((x, i) => (
        <path
          key={i}
          d={`M${x} 420 C ${x - 10} 320, ${x + 10} 240, ${x} 180`}
          fill="none"
          stroke="oklch(0.45 0.08 30)"
          strokeWidth={5}
          strokeDasharray={600}
          strokeDashoffset={offset}
        />
      ))}

      {/* ================= ROSA (para Sara) ================= */}
      <g transform="translate(100 160)">
        <path
          d="
            M0 0
            C 18 -20, 40 -10, 35 15
            C 30 40, -10 45, -20 20
            C -35 -10, -15 -30, 0 0
          "
          fill="none"
          stroke="oklch(0.55 0.15 25)"
          strokeWidth={4}
          strokeDasharray={300}
          strokeDashoffset={offset}
        />
        <path
          d="M0 0 C 10 -8, 20 0, 10 10"
          fill="none"
          stroke="oklch(0.45 0.12 20)"
          strokeWidth={3}
          strokeDasharray={200}
          strokeDashoffset={offset}
        />
      </g>

      {/* ================= LIRIO ================= */}
      <g transform="translate(220 160)">
        {[0, 60, 120, 180, 240, 300].map((r, i) => (
          <path
            key={i}
            d="M0 0 C 15 -40, 30 -60, 0 -90"
            transform={`rotate(${r})`}
            fill="none"
            stroke="oklch(0.62 0.12 340)"
            strokeWidth={4}
            strokeDasharray={200}
            strokeDashoffset={offset}
          />
        ))}
      </g>

      {/* ================= HORTENSIA ================= */}
      <g transform="translate(340 150)">
        {[
          [-20, 0],
          [20, 0],
          [0, -20],
          [0, 20],
        ].map(([x, y], i) => (
          <path
            key={i}
            d={`M${x} ${y} c 10 -10, 20 0, 10 10 c -10 10,-20 0,-10 -10`}
            fill="none"
            stroke="oklch(0.68 0.1 15)"
            strokeWidth={3}
            strokeDasharray={120}
            strokeDashoffset={offset}
          />
        ))}
      </g>

      {/* ================= GARDENIA ================= */}
      <g transform="translate(460 160)">
        {[0, 72, 144, 216, 288].map((r, i) => (
          <path
            key={i}
            d="M0 0 C 25 -20, 35 -40, 0 -60"
            transform={`rotate(${r})`}
            fill="none"
            stroke="oklch(0.88 0.04 60)"
            strokeWidth={4}
            strokeDasharray={220}
            strokeDashoffset={offset}
          />
        ))}
      </g>

      {/* ================= GERBERA (favorita de Sara) ================= */}
      <g transform="translate(580 160)">
        {[...Array(20)].map((_, i) => (
          <line
            key={i}
            x1={0}
            y1={0}
            x2={0}
            y2={-70}
            transform={`rotate(${i * 18})`}
            stroke="oklch(0.65 0.15 30)"
            strokeWidth={3}
            strokeDasharray={80}
            strokeDashoffset={offset}
          />
        ))}
        <circle
          r={15}
          fill="none"
          stroke="oklch(0.50 0.12 25)"
          strokeWidth={4}
          strokeDasharray={100}
          strokeDashoffset={offset}
        />
      </g>

      {/* ================= CRISANTEMO ================= */}
      <g transform="translate(700 160)">
        {[...Array(30)].map((_, i) => (
          <path
            key={i}
            d="M0 0 C 5 -30, 10 -50, 0 -80"
            transform={`rotate(${i * 12})`}
            fill="none"
            stroke="oklch(0.52 0.14 22)"
            strokeWidth={2.5}
            strokeDasharray={150}
            strokeDashoffset={offset}
          />
        ))}
      </g>

      {/* ================= TULIPÁN (favorito de Sara) ================= */}
      <g transform="translate(820 160)">
        <path
          d="
            M -25 0
            Q -10 -25 0 0
            Q 10 -25 25 0
            Q 10 25 0 10
            Q -10 25 -25 0
          "
          fill="none"
          stroke="oklch(0.58 0.13 28)"
          strokeWidth={4}
          strokeDasharray={200}
          strokeDashoffset={offset}
        />
      </g>
    </svg>
  )
}
