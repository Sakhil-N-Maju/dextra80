export function VisualStory() {
  return (
    <section id="story" className="relative py-24 px-4 bg-[#0a0a0a] vhs-effect">
      <div className="max-w-4xl mx-auto">
        {/* Section heading */}
        <h2
          className="font-[var(--font-orbitron)] text-2xl md:text-3xl uppercase tracking-[0.2em] text-[#EFEFEF] neon-cyan mb-12 text-center"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          EVENT GALLERY
        </h2>

        {/* VHS frame grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="relative aspect-[4/3] bg-[#161616] border border-[#2B2B2B] overflow-hidden group"
              style={{ transform: `rotate(${i % 2 === 0 ? 0.5 : -0.5}deg)` }}
            >
              {/* Placeholder for VHS-style imagery */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#2B2B2B] to-[#161616]" />

              {/* VHS tracking lines */}
              <div className="absolute inset-0">
                <div className="absolute top-1/4 left-0 right-0 h-px bg-white opacity-10" />
                <div className="absolute top-2/4 left-0 right-0 h-px bg-white opacity-5" />
                <div className="absolute top-3/4 left-0 right-0 h-px bg-white opacity-10" />
              </div>

              {/* Grain overlay */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)'/%3E%3C/svg%3E")`,
                }}
              />

              {/* Timecode overlay */}
              <div className="absolute bottom-2 right-2">
                <span
                  className="font-[var(--font-press-start)] text-[6px] text-[#EFEFEF] opacity-60"
                  style={{ fontFamily: '"Press Start 2P", monospace' }}
                >
                  00:0{i}:80
                </span>
              </div>

              {/* Neon frame on hover */}
              <div
                className="absolute inset-0 border-2 border-[#FF1F8F] opacity-0 group-hover:opacity-100 transition-opacity duration-300 neon-border-cyan"
                style={{ boxShadow: "0 0 10px #FF1F8F, inset 0 0 10px rgba(255,31,143,0.2)" }}
              />

              {/* Play icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-60 transition-opacity">
                <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[16px] border-l-[#EFEFEF] border-b-[10px] border-b-transparent" />
              </div>
            </div>
          ))}
        </div>

        {/* VHS Label */}
        <div className="text-center mt-8">
          <p
            className="font-[var(--font-press-start)] text-[8px] text-[#EFEFEF] opacity-40 tracking-widest"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            ▶ REC ● 1980
          </p>
        </div>
      </div>
    </section>
  )
}
