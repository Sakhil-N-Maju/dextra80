export function DateDisplay() {
  return (
    <section className="relative py-20 px-4 bg-[#050505]">
      <div className="max-w-2xl mx-auto text-center">
        {/* Digital clock display */}
        <div className="inline-block bg-[#0a0a0a] border-2 border-[#2B2B2B] px-8 py-6 relative">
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

        {/* Subtitle */}
        <p
          className="font-[var(--font-ibm-plex)] text-xs text-[#EFEFEF] opacity-40 mt-6 tracking-wider"
          style={{ fontFamily: '"IBM Plex Mono", monospace' }}
        >
          MARK YOUR CALENDAR
        </p>
      </div>
    </section>
  )
}
