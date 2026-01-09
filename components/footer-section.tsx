export function FooterSection() {
  return (
    <footer className="relative py-16 px-4 bg-[#050505] border-t border-[#2B2B2B]">
      {/* Static noise background */}
      <div className="absolute inset-0 static-noise opacity-10" />

      <div className="relative text-center">
        {/* End of transmission text */}
        <p
          className="font-[var(--font-press-start)] text-xs text-[#EFEFEF] tracking-[0.3em] mb-4 flicker"
          style={{ fontFamily: '"Press Start 2P", monospace' }}
        >
          END OF TRANSMISSION
        </p>

        {/* Logo repeat */}
        <p
          className="font-[var(--font-orbitron)] text-lg uppercase tracking-[0.2em] text-[#EFEFEF] opacity-60"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          DEXTRA'80
        </p>

        {/* Neon underline */}
        <div className="w-48 h-px bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent mx-auto mt-6 opacity-60" />

        {/* Copyright */}
        <p
          className="font-[var(--font-ibm-plex)] text-[10px] text-[#EFEFEF] opacity-30 mt-8 tracking-wider"
          style={{ fontFamily: '"IBM Plex Mono", monospace' }}
        >
          © 1980 DEXTRA COMMITTEE
        </p>
      </div>
    </footer>
  )
}
