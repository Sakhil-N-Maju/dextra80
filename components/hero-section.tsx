import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center crt-screen overflow-hidden">
      {/* Hero Image */}
      <div className="absolute inset-0">
        <Image
          src="/DEXTRA Grey Black Retro Hero.webp"
          alt="DEXTRA'80 Hero"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Screen curvature overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 0%, transparent 70%, rgba(0,0,0,0.4) 100%)",
        }}
      />

      {/* CTA Button at bottom center */}
      <div className="absolute bottom-[40px] sm:bottom-[60px] left-1/2 -translate-x-1/2 z-10 px-4">
        <button className="relative px-4 sm:px-8 py-3 sm:py-4 border-2 border-[#EFEFEF] text-[#EFEFEF] bg-transparent hover:bg-[#EFEFEF]/10 transition-all duration-300 neon-border-cyan group">
          <span
            className="font-[var(--font-press-start)] text-[8px] sm:text-xs tracking-widest whitespace-nowrap"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            VIEW EVENTS
          </span>
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00E5FF]" />
          <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#00E5FF]" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#00E5FF]" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00E5FF]" />
        </button>
      </div>

      {/* Smudge effect blend overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent via-[#050505]/50 to-[#0a0a0a] pointer-events-none" style={{ filter: 'blur(8px)' }} />
    </section>
  )
}
