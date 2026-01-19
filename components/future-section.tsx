export function FutureSection() {
  return (
    <section className="relative z-10 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/10 px-4 py-20 md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-8 inline-block">
          <svg
            width="100"
            height="100"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="animate-pulse-slow"
          >
            <circle cx="50" cy="50" r="45" stroke="#b8937a" strokeWidth="2" fill="none" strokeDasharray="4 4" />
            <path d="M50 20 L50 50 L70 50" stroke="#8b6f47" strokeWidth="3" strokeLinecap="round" />
            <circle cx="50" cy="50" r="3" fill="#8b6f47" />
          </svg>
        </div>

        <h2 className="mb-8 font-serif text-4xl font-bold text-primary md:text-5xl text-balance">
          Nuestro Futuro Juntos
        </h2>

        <div className="space-y-6 text-lg leading-relaxed text-foreground md:text-xl text-pretty">
          <p>
            Ive, aunque no somos la primera relación del otro, lo nuestro es diferente. Esto es el amor de verdad, el
            amor que dura para toda la vida. A nuestros 21 años, ya sé que quiero envejecer contigo.
          </p>

          <p className="text-muted-foreground">
            Sueño con todos los viajes que haremos juntos, con cada ciudad que conoceremos, con cada momento que
            viviremos. Quiero estar a tu lado en cada paso, en cada aventura, en cada amanecer.
          </p>

          <div className="mx-auto mt-12 max-w-2xl rounded-2xl bg-card p-8 border-2 border-border shadow-lg">
            <p className="font-serif text-2xl italic text-primary">
              "Nuestro amor será para toda la vida, porque tú eres mi persona para siempre"
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
