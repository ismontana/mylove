import { Card } from "@/components/ui/card"

export function ReasonsSection() {
  const reasons = [
    {
      title: "Tu Forma de Ser Conmigo",
      description: "Eres seria con los demás, pero conmigo eres la persona más risueña y linda del mundo",
      icon: "😊",
    },
    {
      title: "Tu Belleza Única",
      description: "Tu cabello cobrizo, tus lentes. Todo en ti es perfecto",
      icon: "✨",
    },
    {
      title: "Tu Talento",
      description: "Eres una diseñadora de modas increíble. Admiro tu creatividad y pasión",
      icon: "👗",
    },
    {
      title: "Nuestras Aventuras",
      description: "Desde el sushi de nuestra primera cita hasta Chignahuapan, cada momento es especial",
      icon: "🗺️",
    },
    {
      title: "Tu Amor por lo Pequeño",
      description: "Los axolotes, las gerberas, los tulipanes, las rosas. Amas las cosas hermosas de la vida",
      icon: "🌺",
    },
    {
      title: "Nuestro Futuro",
      description: "Viajar juntos, estar juntos, amarnos para toda la vida. Ese es nuestro sueño",
      icon: "❤️",
    },
  ]

  return (
    <section className="relative z-10 bg-gradient-to-br from-accent/10 via-background to-secondary/20 px-4 py-20 md:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-6 text-center font-serif text-4xl font-bold text-primary md:text-5xl text-balance">
          Por Qué Te Amo, Corazón
        </h2>

        <p className="mb-16 text-center text-lg text-muted-foreground md:text-xl text-pretty">
          Las razones son infinitas, pero aquí están algunas de las más especiales
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <Card
              key={index}
              className="group bg-card p-8 text-center border-2 border-border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/30"
            >
              <div className="mb-4 text-6xl transition-transform duration-300 group-hover:scale-110">{reason.icon}</div>

              <h3 className="mb-3 font-serif text-2xl font-bold text-primary">{reason.title}</h3>

              <p className="leading-relaxed text-muted-foreground">{reason.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
