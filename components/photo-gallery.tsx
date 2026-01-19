import Image from "next/image"
import { Card } from "@/components/ui/card"

export function PhotoGallery() {
  const photos = [
    { id: 1, src: "/images/1.jpeg" },
    { id: 2, src: "/images//2.jpeg" },
    { id: 3, src: "/images//3.jpeg" },
    { id: 4, src: "/images//4.jpeg" },
    { id: 5, src: "/images//5.jpeg" },
    { id: 6, src: "/images//6.jpeg" },
    { id: 7, src: "/images//7.jpeg" },
    { id: 8, src: "/images//8.jpeg" },
  ]

  return (
    <section className="relative z-10 bg-secondary/20 px-4 py-20 md:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-6 text-center font-serif text-4xl font-bold text-primary md:text-5xl text-balance">
          Galería de Nuestro Amor
        </h2>

        <p className="mb-12 text-center text-lg text-muted-foreground md:text-xl text-pretty">
          Cada foto cuenta nuestra historia
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((photo, index) => (
            <Card
              key={photo.id}
              className="group relative aspect-square overflow-hidden border-2 border-border bg-muted transition-all duration-300 hover:scale-105 hover:shadow-xl"
              style={{ animationDelay: `${index * 100}ms`, position: "relative" }}
            >
              <Image
                src={photo.src}
                alt={`Foto ${photo.id}`}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                priority={photo.id <= 4}
              />
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
