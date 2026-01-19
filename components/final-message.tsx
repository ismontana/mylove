export function FinalMessage() {
  return (
    <section className="relative z-10 bg-gradient-to-br from-secondary/30 via-background to-accent/20 px-4 py-32 md:py-40">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-12">
          <svg
            width="120"
            height="120"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mx-auto animate-pulse-slow"
          >
            <path
              d="M60 105C60 105 15 75 15 45C15 22.5 30 15 45 15C52.5 15 60 22.5 60 22.5C60 22.5 67.5 15 75 15C90 15 105 22.5 105 45C105 75 60 105 60 105Z"
              fill="#b8937a"
              stroke="#8b6f47"
              strokeWidth="3"
            />
            <path d="M60 55L65 60L70 50" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <h2 className="mb-8 font-serif text-5xl font-bold text-primary md:text-6xl text-balance">Te Amo, Sara</h2>

        <p className="mb-12 text-xl leading-relaxed text-muted-foreground md:text-2xl text-pretty">
          Gracias por ser quien eres, mi lindura, mi cosita hermosa, mi preciosa, mi corazón. Gracias por estar en mi
          vida, por hacerme sonreír cada día, por ser seria con el mundo pero risueña conmigo. Eres mi todo, mi amor, mi
          mejor amiga, mi compañera de aventuras.
        </p>

        <div className="rounded-3xl bg-card/80 backdrop-blur-sm p-10 border-2 border-primary/20 shadow-2xl">
          <p className="font-serif text-3xl font-bold italic text-primary md:text-4xl text-balance">
            Con todo mi corazón, hoy y siempre
          </p>

          <div className="mt-8 flex justify-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary animate-pulse"></div>
            <div className="h-3 w-3 rounded-full bg-primary animate-pulse" style={{ animationDelay: "0.2s" }}></div>
            <div className="h-3 w-3 rounded-full bg-primary animate-pulse" style={{ animationDelay: "0.4s" }}></div>
          </div>
        </div>
      </div>
    </section>
  )
}
