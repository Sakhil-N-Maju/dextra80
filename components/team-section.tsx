export function TeamSection() {
  const members = ["SAKHIL N MAJU", "NIMA FATHIMA", "SWALIHA C A"]

  return (
    <section className="relative py-16 px-4 bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto text-center">
        {/* Team Name */}
        <h2
          className="font-[var(--font-orbitron)] text-3xl md:text-4xl uppercase tracking-[0.3em] text-[#EFEFEF] neon-cyan mb-12"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          EQUINOX
        </h2>

        {/* Team Members */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {members.map((member, index) => (
            <div key={index} className="flex flex-col items-center">
              <p
                className="font-[var(--font-ibm-plex)] text-sm md:text-base text-[#EFEFEF] tracking-wide uppercase"
                style={{ fontFamily: '"IBM Plex Mono", monospace' }}
              >
                {member}
              </p>
            </div>
          ))}
        </div>

        {/* Decorative line */}
        <div className="w-64 h-px bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent mx-auto mt-12 opacity-60" />
      </div>
    </section>
  )
}
