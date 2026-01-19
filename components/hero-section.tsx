"use client"

import { useEffect, useState } from "react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-secondary/30 via-background to-accent/20 px-4 py-20">
      <div
        className={`relative z-10 text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="mb-8 inline-block">
          <svg
            width="80"
            height="80"
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="animate-pulse-slow"
          >
            <path
              d="M40 70C40 70 10 50 10 30C10 15 20 10 30 10C35 10 40 15 40 15C40 15 45 10 50 10C60 10 70 15 70 30C70 50 40 70 40 70Z"
              fill="#b8937a"
              stroke="#8b6f47"
              strokeWidth="2"
            />
          </svg>
        </div>

        <h1 className="mb-6 font-serif text-5xl font-bold leading-tight text-primary md:text-7xl lg:text-8xl text-balance">
          Para Ti,
          <br />
          Sara Ivette
        </h1>

        <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl text-pretty">
          Mi lindura, mi cosita hermosa, mi preciosa. Eres mi corazón y esta página es solo un pequeño reflejo de todo
          lo que significas para mí.
        </p>
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent"></div>
    </section>
  )
}
