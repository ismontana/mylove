import { Card } from "@/components/ui/card"

export function TimelineSection() {
  const moments = [
    {
      date: "16 de Septiembre, 2025",
      title: "El Primer Hola",
      description:
        "El día que te mandé ese primer mensaje. No sabía que ese simple 'Hola' cambiaría mi vida para siempre.",
      icon: "💌",
    },
    {
      date: "2 de Octubre, 2025",
      title: "Nuestra Primera Cita",
      description:
        "Fuimos a comer sushi. Ese día descubrí que le tienes miedo a las alturas, pero también descubrí que quería estar contigo en cada momento.",
      icon: "🍣",
    },
    {
      date: "31 de Octubre, 2025",
      title: "Nos Hicimos Novios",
      description:
        "En el cine te pedí que fueras mi novia. Luego fuimos a pintar figuritas y ahí nos dimos nuestro primer beso. El momento más mágico de mi vida.",
      icon: "💏",
    },
    {
      date: "16-17 de Diciembre, 2025",
      title: "Chignahuapan - Tu Cumpleaños",
      description:
        "Te llevé a Chignahuapan para tu cumpleaños número 21. Vimos axolotes en la laguna, la gran esfera, el árbol de navidad. Vimos 'Orgullo y Prejuicio' antes de dormirnos abrazados. Al día siguiente el mirador al Mictlán y Casa Esmeralda. Espero que te haya gustado.",
      icon: "🎂",
    },
    {
      date: "Hoy",
      title: "Cada Día Contigo",
      description:
        "Cada momento a tu lado es un regalo. Seguimos construyendo nuestra historia, día a día, paso a paso.",
      icon: "💝",
    },
  ]

  return (
    <section className="relative z-10 bg-card px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-16 text-center font-serif text-4xl font-bold text-primary md:text-5xl text-balance">
          Nuestra Historia de Amor
        </h2>

        <div className="relative">
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-accent via-primary to-accent hidden md:block"></div>

          <div className="space-y-12 md:space-y-16">
            {moments.map((moment, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="flex-1">
                  <Card className="bg-gradient-to-br from-secondary/30 to-accent/20 p-8 border-2 border-border hover:shadow-lg transition-all duration-300">
                    <div className="mb-4 text-5xl">{moment.icon}</div>
                    <p className="mb-2 text-sm font-semibold text-accent uppercase tracking-wide">{moment.date}</p>
                    <h3 className="mb-3 font-serif text-2xl font-bold text-primary">{moment.title}</h3>
                    <p className="leading-relaxed text-muted-foreground">{moment.description}</p>
                  </Card>
                </div>

                <div className="hidden md:block relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary shadow-lg">
                  <div className="h-3 w-3 rounded-full bg-primary-foreground"></div>
                </div>

                <div className="flex-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
