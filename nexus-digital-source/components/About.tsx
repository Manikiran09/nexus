'use client'
import { useEffect, useRef } from 'react'

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={ref} style={{ padding: '8rem 2rem', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
        {/* Left: visual */}
        <div className="fade-up" style={{ position: 'relative' }}>
          <div style={{ position: 'relative', background: 'var(--color-ink)', borderRadius: '4px', overflow: 'hidden', aspectRatio: '4/5' }}>
            {/* Geometric abstract background */}
            <svg width="100%" height="100%" viewBox="0 0 500 625" style={{ position: 'absolute', inset: 0 }}>
              <rect width="500" height="625" fill="#0a0a0f" />
              <circle cx="250" cy="200" r="180" fill="none" stroke="rgba(232,82,26,0.15)" strokeWidth="1" />
              <circle cx="250" cy="200" r="120" fill="none" stroke="rgba(232,82,26,0.2)" strokeWidth="1" />
              <circle cx="250" cy="200" r="60" fill="rgba(232,82,26,0.08)" stroke="rgba(232,82,26,0.3)" strokeWidth="1" />
              <line x1="0" y1="0" x2="500" y2="625" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              <line x1="500" y1="0" x2="0" y2="625" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              <rect x="60" y="380" width="380" height="200" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </svg>
            {/* Overlay content */}
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '2.5rem' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', fontWeight: 800, color: 'white', lineHeight: 1, letterSpacing: '-0.04em' }}>EST.<br />2012</div>
              <div style={{ width: 40, height: 2, background: 'var(--color-accent)', margin: '1.5rem 0' }} />
              <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', lineHeight: 1.6, fontWeight: 300 }}>
                Over a decade of shaping digital landscapes for forward-thinking companies.
              </p>
            </div>
          </div>

          {/* Floating badge */}
          <div style={{ position: 'absolute', top: '2rem', right: '-1.5rem', background: 'var(--color-accent)', color: 'white', padding: '1.25rem', borderRadius: '2px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800 }}>150+</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Projects</div>
          </div>
        </div>

        {/* Right: content */}
        <div>
          <div className="section-label fade-up" style={{ marginBottom: '1.5rem' }}>About Nexus</div>
          <h2 className="fade-up" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, margin: '0 0 1.5rem' }}>
            Digital transformation is what we do — every day.
          </h2>
          <p className="fade-up" style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', color: 'var(--color-muted)', lineHeight: 1.75, fontWeight: 300, marginBottom: '1.5rem' }}>
            Founded in 2012, Nexus Digital is a full-service digital agency specializing in crafting premium digital experiences for businesses that refuse to be ordinary.
          </p>
          <p className="fade-up" style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', color: 'var(--color-muted)', lineHeight: 1.75, fontWeight: 300, marginBottom: '2.5rem' }}>
            We blend strategic thinking with exceptional craft — building products that look beautiful, perform brilliantly, and drive measurable results for our clients.
          </p>

          {/* Core values */}
          <div className="fade-up" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'var(--color-border)', border: '1px solid var(--color-border)', marginBottom: '2.5rem' }}>
            {['Craft-Driven', 'Results-Focused', 'Transparent', 'Innovative'].map(v => (
              <div key={v} style={{ background: 'var(--color-paper)', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-accent)', flexShrink: 0 }} />
                <span style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.9rem' }}>{v}</span>
              </div>
            ))}
          </div>

          <a className="fade-up" href="#contact" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.9rem',
            color: 'var(--color-ink)', textDecoration: 'none',
            borderBottom: '1.5px solid var(--color-ink)', paddingBottom: '2px',
          }}>Meet our team →</a>
        </div>
      </div>
    </section>
  )
}
