"use client"

import Link from "next/link"
import { useState } from "react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-sm border-b border-[#00E5FF]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span
              className="font-[var(--font-orbitron)] text-2xl font-bold text-[#EFEFEF] neon-cyan tracking-wider"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              DEXTRA'80
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="#about"
              className="font-[var(--font-ibm-plex)] text-sm text-[#EFEFEF] hover:text-[#00E5FF] transition-colors duration-300"
              style={{ fontFamily: '"IBM Plex Mono", monospace' }}
            >
              ABOUT
            </Link>
            <Link
              href="#events"
              className="font-[var(--font-ibm-plex)] text-sm text-[#EFEFEF] hover:text-[#00E5FF] transition-colors duration-300"
              style={{ fontFamily: '"IBM Plex Mono", monospace' }}
            >
              EVENTS
            </Link>
            <Link
              href="#story"
              className="font-[var(--font-ibm-plex)] text-sm text-[#EFEFEF] hover:text-[#00E5FF] transition-colors duration-300"
              style={{ fontFamily: '"IBM Plex Mono", monospace' }}
            >
              STORY
            </Link>
            <Link
              href="#contact"
              className="font-[var(--font-ibm-plex)] text-sm text-[#EFEFEF] hover:text-[#00E5FF] transition-colors duration-300"
              style={{ fontFamily: '"IBM Plex Mono", monospace' }}
            >
              CONTACT
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#EFEFEF] hover:text-[#00E5FF] transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-[#0a0a0a] border-t border-[#00E5FF]/20">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href="#about"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 font-[var(--font-ibm-plex)] text-sm text-[#EFEFEF] hover:text-[#00E5FF] hover:bg-[#161616] transition-colors duration-300"
              style={{ fontFamily: '"IBM Plex Mono", monospace' }}
            >
              ABOUT
            </Link>
            <Link
              href="#events"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 font-[var(--font-ibm-plex)] text-sm text-[#EFEFEF] hover:text-[#00E5FF] hover:bg-[#161616] transition-colors duration-300"
              style={{ fontFamily: '"IBM Plex Mono", monospace' }}
            >
              EVENTS
            </Link>
            <Link
              href="#story"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 font-[var(--font-ibm-plex)] text-sm text-[#EFEFEF] hover:text-[#00E5FF] hover:bg-[#161616] transition-colors duration-300"
              style={{ fontFamily: '"IBM Plex Mono", monospace' }}
            >
              STORY
            </Link>
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 font-[var(--font-ibm-plex)] text-sm text-[#EFEFEF] hover:text-[#00E5FF] hover:bg-[#161616] transition-colors duration-300"
              style={{ fontFamily: '"IBM Plex Mono", monospace' }}
            >
              CONTACT
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
