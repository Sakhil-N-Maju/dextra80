import Image from "next/image"

const events = [
  {
    name: "MIND THE BUG",
    description: "Test your debugging skills in this intense problem-solving challenge. Hunt down bugs, optimize code, and prove your technical prowess in a race against time.",
    image: "/mindn to win retro 1980s.jpg",
  },
  {
    name: "MINUTE TO WIN",
    description: "Race against the clock in this fast-paced challenge. Complete quick tasks and games within 60 seconds to claim victory and showcase your speed and precision.",
    image: "/minute to win.jpeg",
  },
  {
    name: "DEAD LOCK",
    description: "Navigate through complex scenarios where timing is everything. Break free from circular dependencies and resource conflicts in this ultimate concurrency challenge.",
    image: "/dead lock.jpeg",
  },
]

export function EventsSection() {
  return (
    <section id="events" className="relative py-24 px-4 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        {/* Section title */}
        <h2
          className="font-[var(--font-orbitron)] text-2xl md:text-3xl uppercase tracking-[0.2em] text-[#EFEFEF] neon-violet mb-4 text-center"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          EVENT PROGRAM
        </h2>

        <p
          className="font-[var(--font-press-start)] text-[8px] text-[#EFEFEF] opacity-50 text-center mb-12 tracking-widest"
          style={{ fontFamily: '"Press Start 2P", monospace' }}
        >
          SELECT YOUR CHALLENGE
        </p>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {events.map((event, index) => (
            <div
              key={index}
              className="relative border-2 border-[#2B2B2B] bg-[#0a0a0a] overflow-hidden hover:border-[#6C5BFF] transition-colors duration-300 group"
            >
              {/* Event Image */}
              <div className="relative w-full aspect-[3/4]">
                <Image
                  src={event.image}
                  alt={event.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Event Content */}
              <div className="p-6">
                {/* Event name */}
                <h3
                  className="font-[var(--font-orbitron)] text-xl sm:text-2xl md:text-3xl uppercase tracking-[0.1em] sm:tracking-[0.15em] text-[#EFEFEF] mb-3 neon-violet"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  {event.name}
                </h3>

                {/* Description */}
                <p
                  className="font-[var(--font-ibm-plex)] text-xs sm:text-sm text-[#EFEFEF] opacity-70 tracking-wide mb-6 leading-relaxed"
                  style={{ fontFamily: '"IBM Plex Mono", monospace' }}
                >
                  {event.description}
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="relative px-4 sm:px-6 py-3 border-2 border-[#EFEFEF] text-[#EFEFEF] bg-transparent hover:bg-[#EFEFEF]/10 transition-all duration-300 neon-border-cyan group/btn flex-1">
                    <span
                      className="font-[var(--font-press-start)] text-[8px] sm:text-[10px] tracking-widest"
                      style={{ fontFamily: '"Press Start 2P", monospace' }}
                    >
                      REGISTER EVENT
                    </span>
                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00E5FF]" />
                    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#00E5FF]" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#00E5FF]" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00E5FF]" />
                  </button>

                  <button className="relative px-4 sm:px-6 py-3 border-2 border-[#6C5BFF] text-[#EFEFEF] bg-transparent hover:bg-[#6C5BFF]/10 transition-all duration-300 group/btn flex-1">
                    <span
                      className="font-[var(--font-press-start)] text-[8px] sm:text-[10px] tracking-widest"
                      style={{ fontFamily: '"Press Start 2P", monospace' }}
                    >
                      VIEW DETAILS
                    </span>
                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#6C5BFF]" />
                    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#6C5BFF]" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#6C5BFF]" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#6C5BFF]" />
                  </button>
                </div>
              </div>

              {/* Corner accents for card */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#EFEFEF] opacity-30 group-hover:border-[#6C5BFF] group-hover:opacity-100 transition-all" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#EFEFEF] opacity-30 group-hover:border-[#6C5BFF] group-hover:opacity-100 transition-all" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
