import Image from "next/image"

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 px-4 bg-[#0a0a0a] overflow-hidden">
      {/* Paper texture overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.04' numOctaves='5'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paper)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left side - Radio Image */}
          <div className="relative hidden lg:block mt-16">
            <div className="relative w-full h-[450px]" style={{ transform: 'rotate(-5deg)' }}>
              <Image
                src="/radio.png"
                alt="Retro Radio"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Right side - Content */}
          <div className="relative z-10">
            {/* Section heading */}
            <h2
              className="font-[var(--font-orbitron)] text-2xl md:text-3xl uppercase tracking-[0.2em] text-[#EFEFEF] neon-magenta mb-8"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              ABOUT DEXTRA'80
            </h2>

            {/* Decorative line */}
            <div className="w-32 h-px bg-[#FF1F8F] mb-12 opacity-60" />

            {/* Body text */}
            <div className="space-y-6">
              <p
                className="font-[var(--font-ibm-plex)] text-sm md:text-base text-[#EFEFEF] opacity-80 leading-relaxed tracking-wide"
                style={{ fontFamily: '"IBM Plex Mono", monospace' }}
              >
                Dextra'80 is where innovation meets celebration – a premier technical and cultural extravaganza that brings together the brightest minds and most creative talents under one roof.
              </p>

              <p
                className="font-[var(--font-ibm-plex)] text-sm md:text-base text-[#EFEFEF] opacity-80 leading-relaxed tracking-wide"
                style={{ fontFamily: '"IBM Plex Mono", monospace' }}
              >
                More than just an event, Dextra'80 is a vibrant platform where technology enthusiasts, innovators, and artists converge to showcase their skills, exchange ideas, and push the boundaries of what's possible. From cutting-edge technical competitions and hands-on workshops to electrifying cultural performances and interactive exhibitions, Dextra'80 offers an unparalleled experience that ignites passion and fosters creativity.
              </p>

              <p
                className="font-[var(--font-ibm-plex)] text-sm md:text-base text-[#EFEFEF] opacity-80 leading-relaxed tracking-wide"
                style={{ fontFamily: '"IBM Plex Mono", monospace' }}
              >
                Whether you're a tech wizard looking to crack challenging problems, a creative soul eager to express yourself, or someone who simply loves the thrill of competition and collaboration – Dextra'80 has something extraordinary in store for you.
              </p>

              <p
                className="font-[var(--font-ibm-plex)] text-sm md:text-base text-[#EFEFEF] opacity-80 leading-relaxed tracking-wide"
                style={{ fontFamily: '"IBM Plex Mono", monospace' }}
              >
                Join us in 1980 for an unforgettable journey of learning, innovation, and celebration. Be part of the movement. Be part of Dextra'80.
              </p>

              <p
                className="font-[var(--font-ibm-plex)] text-base md:text-lg text-[#EFEFEF] opacity-90 leading-relaxed tracking-wide mt-8 font-semibold"
                style={{ fontFamily: '"IBM Plex Mono", monospace' }}
              >
                Where Talent Meets Opportunity. Where Ideas Come Alive.
              </p>

              <p
                className="font-[var(--font-ibm-plex)] text-xs text-[#EFEFEF] opacity-50 tracking-wider mt-8"
                style={{ fontFamily: '"IBM Plex Mono", monospace' }}
              >
                /// SYSTEM INITIALIZED ///
              </p>
            </div>
          </div>
        </div>

        {/* Corner frame decorations */}
        <div className="absolute top-8 left-8 w-8 h-8 border-t border-l border-[#2B2B2B]" />
        <div className="absolute top-8 right-8 w-8 h-8 border-t border-r border-[#2B2B2B]" />
        <div className="absolute bottom-8 left-8 w-8 h-8 border-b border-l border-[#2B2B2B]" />
        <div className="absolute bottom-8 right-8 w-8 h-8 border-b border-r border-[#2B2B2B]" />
      </div>
    </section>
  )
}
