'use client'
import { useEffect, useRef } from 'react'

const marqueeItems = ['Strategy', 'Branding', 'Web Design', 'Development', 'SEO & Growth', 'UX Research', 'Digital Marketing', 'E-Commerce']

export default function Hero() {
  const counterRefs = useRef<HTMLSpanElement[]>([])

  useEffect(() => {
    const targets = [150, 98, 12, 40]
    const labels = ['Projects', 'Satisfaction', 'Years', 'Team']
    counterRefs.current.forEach((el, i) => {
      if (!el) return
      let start = 0
      const end = targets[i]
      const step = end / 60
      const timer = setInterval(() => {
        start = Math.min(start + step, end)
        el.textContent = Math.floor(start) + (i === 1 ? '%' : '+')
        if (start >= end) clearInterval(timer)
      }, 20)
    })
  }, [])

  return (
    <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', paddingTop: 68 }}>
      {/* Main hero content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 1200, margin: '0 auto', padding: '4rem 2rem 2rem', width: '100%' }}>
        <div className="section-label" style={{ marginBottom: '2rem' }}>Digital Excellence Agency</div>

        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 'clamp(3rem, 8vw, 7rem)', lineHeight: 1.0,
          letterSpacing: '-0.04em', color: 'var(--color-ink)',
          margin: 0, marginBottom: '2rem',
        }}>
          We build<br />
          <span style={{ color: 'var(--color-accent)' }}>digital</span><br />
          futures.
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'end' }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.15rem', color: 'var(--color-muted)', lineHeight: 1.7, margin: 0, fontWeight: 300, maxWidth: 420 }}>
            Strategy, design & technology fused together. We partner with ambitious brands to create digital experiences that convert, retain, and inspire.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <a href="#contact" style={{
              fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.95rem',
              background: 'var(--color-accent)', color: 'white',
              padding: '0.85rem 2rem', borderRadius: '2px', textDecoration: 'none',
              transition: 'transform 0.2s, box-shadow 0.2s',
              display: 'inline-block',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(232,82,26,0.3)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
            >Start your project →</a>
            <a href="#portfolio" style={{
              fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.95rem',
              background: 'transparent', color: 'var(--color-ink)',
              padding: '0.85rem 2rem', borderRadius: '2px', textDecoration: 'none',
              border: '1.5px solid var(--color-border)',
              transition: 'border-color 0.2s',
              display: 'inline-block',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--color-ink)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--color-border)'}
            >View work</a>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'var(--color-border)', marginTop: '4rem', border: '1px solid var(--color-border)' }}>
          {[{ val: '150+', label: 'Projects Delivered' }, { val: '98%', label: 'Client Satisfaction' }, { val: '12+', label: 'Years Experience' }, { val: '40+', label: 'Team Members' }].map((s, i) => (
            <div key={i} style={{ background: 'var(--color-paper)', padding: '1.5rem 2rem' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-ink)', letterSpacing: '-0.03em' }}>
                <span ref={el => { if (el) counterRefs.current[i] = el }}>{s.val}</span>
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--color-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee */}
      <div style={{ borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', background: 'var(--color-ink)', overflow: 'hidden', padding: '1rem 0' }}>
        <div className="marquee-inner">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0 3rem', whiteSpace: 'nowrap' }}>
              {item} <span style={{ color: 'var(--color-accent)' }}>◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
