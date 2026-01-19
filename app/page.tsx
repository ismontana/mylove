import { HeroSection } from "@/components/hero-section"
import { MessageSection } from "@/components/message-section"
import { PhotoGallery } from "@/components/photo-gallery"
import { TimelineSection } from "@/components/timeline-section"
import { ReasonsSection } from "@/components/reasons-section"
import { FutureSection } from "@/components/future-section"
import { FinalMessage } from "@/components/final-message"
import { FloatingFlowers } from "@/components/floating-flowers"
import FlowersAnimation from "@/components/flowers-animation"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <FloatingFlowers />
      <HeroSection />
      <MessageSection />
      <section className="py-16 bg-gradient-to-b from-background to-secondary">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-4xl md:text-5xl text-center mb-8 text-primary">Flores para ti, Ive</h2>
          <div className="flex justify-center">
            <FlowersAnimation />
          </div>
        </div>
      </section>
      <PhotoGallery />
      <TimelineSection />
      <ReasonsSection />
      <FutureSection />
      <FinalMessage />
    </main>
  )
}
