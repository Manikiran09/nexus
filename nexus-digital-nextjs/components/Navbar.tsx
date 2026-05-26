'use client'
import { useState, useEffect } from 'react'

const links = ['About', 'Services', 'Portfolio', 'Blog', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(245,243,238,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
      transition: 'all 0.4s ease',
      padding: '0 2rem',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        <a href="#" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.35rem', color: 'var(--color-ink)', textDecoration: 'none', letterSpacing: '-0.02em' }}>
          NEXUS<span style={{ color: 'var(--color-accent)' }}>.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex" style={{ gap: '2rem', alignItems: 'center' }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
          ))}
          <a href="#contact" style={{
            fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.875rem',
            background: 'var(--color-ink)', color: 'white',
            padding: '0.55rem 1.25rem', borderRadius: '2px',
            textDecoration: 'none', transition: 'background 0.2s',
            letterSpacing: '0.02em',
          }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-accent)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'var(--color-ink)')}
          >Start a project</a>
        </div>

        {/* Hamburger */}
        <button className="md:hidden" onClick={() => setOpen(!open)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}>
          <div style={{ width: 24, height: 2, background: 'var(--color-ink)', marginBottom: 5, transition: 'all 0.3s', transform: open ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
          <div style={{ width: 24, height: 2, background: 'var(--color-ink)', marginBottom: 5, transition: 'all 0.3s', opacity: open ? 0 : 1 }} />
          <div style={{ width: 24, height: 2, background: 'var(--color-ink)', transition: 'all 0.3s', transform: open ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: 'var(--color-paper)', borderTop: '1px solid var(--color-border)', padding: '1.5rem 2rem 2rem' }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
              style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.5rem', color: 'var(--color-ink)', textDecoration: 'none', padding: '0.5rem 0', borderBottom: '1px solid var(--color-border)' }}>
              {l}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} style={{ display: 'block', marginTop: '1.5rem', background: 'var(--color-accent)', color: 'white', padding: '0.75rem 1.5rem', textAlign: 'center', fontWeight: 500, textDecoration: 'none', borderRadius: '2px' }}>
            Start a project
          </a>
        </div>
      )}
    </nav>
  )
}
