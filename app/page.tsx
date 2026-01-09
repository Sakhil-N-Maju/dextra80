import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { EventsSection } from "@/components/events-section"
import { VisualStory } from "@/components/visual-story"
import { DateDisplay } from "@/components/date-display"
import { ContactSection } from "@/components/contact-section"
import { FooterSection } from "@/components/footer-section"

export default function DextraPage() {
  return (
    <main className="scanlines film-grain min-h-screen bg-[#050505] overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <EventsSection />
      <VisualStory />
      <DateDisplay />
      <ContactSection />
      <FooterSection />
    </main>
  )
}
