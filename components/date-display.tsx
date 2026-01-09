export function DateDisplay() {
  return (
    <section className="relative py-20 px-4 bg-[#050505]">
      <div className="max-w-3xl mx-auto text-center">
        {/* Section heading */}
        <div className="mb-8">
          <p
            className="font-[var(--font-press-start)] text-[10px] md:text-xs text-[#00E5FF] tracking-[0.3em] mb-3 opacity-80"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            ▶ REC • 1980
          </p>
          <h2
            className="font-[var(--font-orbitron)] text-2xl md:text-3xl uppercase tracking-[0.2em] text-[#EFEFEF] neon-cyan"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            SAVE THE DATE
          </h2>
        </div>

        {/* Digital clock display */}
        <div className="inline-block bg-[#0a0a0a] border-2 border-[#2B2B2B] px-8 py-6 relative mb-8">
          {/* Seven-segment style date */}
          <div className="flicker">
            <p
              className="font-[var(--font-press-start)] text-2xl md:text-4xl text-[#00E5FF] tracking-[0.3em] neon-cyan"
              style={{ fontFamily: '"Press Start 2P", monospace' }}
            >
              09 JAN 1980
            </p>
          </div>

          {/* Decorative dots */}
          <div className="absolute top-2 left-2 w-1 h-1 bg-[#00E5FF] opacity-50" />
          <div className="absolute top-2 right-2 w-1 h-1 bg-[#00E5FF] opacity-50" />
          <div className="absolute bottom-2 left-2 w-1 h-1 bg-[#00E5FF] opacity-50" />
          <div className="absolute bottom-2 right-2 w-1 h-1 bg-[#00E5FF] opacity-50" />
        </div>

        {/* Description */}
        <div className="max-w-2xl mx-auto space-y-4">
          <p
            className="font-[var(--font-ibm-plex)] text-sm md:text-base text-[#EFEFEF] opacity-80 tracking-wide leading-relaxed"
            style={{ fontFamily: '"IBM Plex Mono", monospace' }}
          >
            Join us for an unforgettable journey back to the golden age of technology and innovation. 
            Dextra'80 awaits you with thrilling competitions, groundbreaking workshops, and endless opportunities to connect with fellow tech enthusiasts.
          </p>
          <p
            className="font-[var(--font-ibm-plex)] text-xs text-[#EFEFEF] opacity-50 tracking-wider uppercase"
            style={{ fontFamily: '"IBM Plex Mono", monospace' }}
          >
            /// Your presence will make the difference ///
          </p>
        </div>
      </div>
    </section>
  )
}
