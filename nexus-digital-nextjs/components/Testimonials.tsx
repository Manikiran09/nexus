'use client'
import { useEffect, useRef, useState } from 'react'

const testimonials = [
  { name: 'Sarah Chen', role: 'CEO, Verdure Organics', text: 'Nexus didn\'t just redesign our website — they redefined how we think about our digital presence. The results were beyond anything we imagined. Conversion up 180% in 3 months.', rating: 5 },
  { name: 'Marcus Rivera', role: 'CTO, FinFlow', text: 'The team\'s technical depth is extraordinary. They built a real-time dashboard for us that handles millions of transactions without breaking a sweat. True craftspeople.', rating: 5 },
  { name: 'Amara Osei', role: 'CMO, Lumara Cosmetics', text: 'Our launch campaign was a masterpiece. Every touchpoint was considered, every asset was world-class. We sold out in 48 hours — our entire first-quarter stock.', rating: 5 },
  { name: 'David Park', role: 'Founder, EdTech Connect', text: 'What sets Nexus apart is their ability to understand complex problems and translate them into elegant solutions. Our platform serves 80k students seamlessly now.', rating: 5 },
  { name: 'Isabelle Laurent', role: 'Director, Helix Architecture', text: 'They truly listened. The site captures everything that makes our firm unique — the aesthetic, the philosophy, the work. Our clients immediately notice the difference.', rating: 5 },
]

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % testimonials.length), 5000)
    return () => clearInterval(t)
  }, [])

  const t = testimonials[current]

  return (
    <section id="testimonials" ref={ref} style={{ background: 'var(--color-paper)', padding: '8rem 2rem', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="section-label fade-up" style={{ marginBottom: '1rem' }}>Testimonials</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'start' }}>
          <div>
            <h2 className="fade-up" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05, margin: 0 }}>
              Clients who trust us to deliver.
            </h2>
            {/* Client logos strip */}
            <div className="fade-up" style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '0px' }}>
              {testimonials.map((t, i) => (
                <button key={i} onClick={() => setCurrent(i)} style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  padding: '1rem 0', borderBottom: '1px solid var(--color-border)',
                  display: 'flex', alignItems: 'center', gap: '1rem',
                  transition: 'all 0.2s', textAlign: 'left',
                }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: current === i ? 'var(--color-accent)' : 'var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.3s' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.8rem', color: current === i ? 'white' : 'var(--color-muted)' }}>
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.875rem', color: current === i ? 'var(--color-ink)' : 'var(--color-muted)' }}>{t.name}</div>
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--color-muted)' }}>{t.role}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Active testimonial */}
          <div className="fade-up">
            <div style={{ background: 'var(--color-ink)', padding: '3rem', borderRadius: '2px', position: 'relative' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '5rem', fontWeight: 800, color: 'var(--color-accent)', lineHeight: 0.8, marginBottom: '1.5rem', opacity: 0.6 }}>"</div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.15rem', color: 'white', lineHeight: 1.75, fontWeight: 300, margin: '0 0 2rem' }}>{t.text}</p>
              <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.5rem' }}>
                {Array(t.rating).fill(0).map((_, i) => <span key={i} style={{ color: 'var(--color-accent)', fontSize: '1rem' }}>★</span>)}
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'white', fontSize: '1rem' }}>{t.name}</div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)' }}>{t.role}</div>
              </div>
            </div>

            {/* Navigation dots */}
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} style={{
                  width: i === current ? 24 : 6, height: 6, borderRadius: '3px',
                  background: i === current ? 'var(--color-accent)' : 'var(--color-border)',
                  border: 'none', cursor: 'pointer', transition: 'all 0.3s', padding: 0,
                }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
