import Image from "next/image"

const coordinators = [
  { name: "Mike", role: "Lead Coordinator", image: "/mike.png" },
  { name: "Jully", role: "Event Manager", image: "/jully.png" },
]

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 px-4 bg-[#0a0a0a]">
      {/* Bulletin board texture */}
      <div
        className="absolute inset-0 opacity-3"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h60v60H0z' fill='none' stroke='%23333' strokeWidth='0.5'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-4xl mx-auto">
        {/* Section heading */}
        <h2
          className="font-[var(--font-orbitron)] text-xl md:text-2xl uppercase tracking-[0.2em] text-[#EFEFEF] mb-12 text-center"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          EVENT COORDINATORS
        </h2>

        {/* Two column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {coordinators.map((coordinator, index) => (
            <div
              key={coordinator.name}
              className="flex flex-col items-center"
            >
              {/* Coordinator Image */}
              <div className="relative w-64 h-80 mb-6 border-4 border-[#2B2B2B] hover:border-[#FF1F8F] transition-colors duration-300 overflow-hidden">
                <Image
                  src={coordinator.image}
                  alt={coordinator.name}
                  fill
                  className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>

              {/* Coordinator Name */}
              <p
                className="font-[var(--font-orbitron)] text-lg md:text-xl text-[#EFEFEF] tracking-wide text-center uppercase"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                {coordinator.name}
              </p>
            </div>
          ))}
        </div>

        {/* Notice footer */}
        <p
          className="font-[var(--font-press-start)] text-[6px] text-[#EFEFEF] opacity-30 text-center mt-8 tracking-widest"
          style={{ fontFamily: '"Press Start 2P", monospace' }}
        >
          POSTED: JAN 1980
        </p>
      </div>
    </section>
  )
}
