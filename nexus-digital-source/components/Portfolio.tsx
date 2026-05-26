'use client'
import { useEffect, useRef, useState } from 'react'

const projects = [
  { cat: 'Branding', title: 'Verdure Organics', desc: 'Complete rebrand and e-commerce overhaul for a premium organic food brand.', tags: ['Brand', 'E-Commerce', 'UX'], color: '#c8e6c9', accent: '#1b5e20', year: '2024' },
  { cat: 'Web App', title: 'FinFlow Dashboard', desc: 'Real-time analytics platform for fintech startup processing $2B in transactions.', tags: ['Product', 'React', 'Data Viz'], color: '#bbdefb', accent: '#0d47a1', year: '2024' },
  { cat: 'Campaign', title: 'Lumara Cosmetics', desc: 'Multi-channel launch campaign that drove 340% increase in first-quarter sales.', tags: ['Campaign', 'Social', 'Email'], color: '#f8bbd0', accent: '#880e4f', year: '2023' },
  { cat: 'Platform', title: 'EdTech Connect', desc: 'Learning management system serving 80,000+ students across 12 countries.', tags: ['Platform', 'LMS', 'Scale'], color: '#fff9c4', accent: '#f57f17', year: '2023' },
  { cat: 'Branding', title: 'Volta Motors', desc: 'Brand identity system for an EV startup disrupting the urban mobility sector.', tags: ['Identity', 'Motion', 'Web'], color: '#e1bee7', accent: '#4a148c', year: '2023' },
  { cat: 'Web Design', title: 'Helix Architecture', desc: 'Portfolio site balancing elegance and technical capability for a leading firm.', tags: ['Design', 'CMS', 'SEO'], color: '#d7ccc8', accent: '#3e2723', year: '2022' },
]

const filters = ['All', 'Branding', 'Web App', 'Campaign', 'Platform', 'Web Design']

export default function Portfolio() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState('All')

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.05 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const filtered = active === 'All' ? projects : projects.filter(p => p.cat === active)

  return (
    <section id="portfolio" ref={ref} style={{ padding: '8rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <div className="section-label fade-up" style={{ marginBottom: '1rem' }}>Selected Work</div>
            <h2 className="fade-up" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.0, margin: 0 }}>
              Work that<br />speaks.
            </h2>
          </div>
          {/* Filters */}
          <div className="fade-up" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {filters.map(f => (
              <button key={f} onClick={() => setActive(f)} style={{
                fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 500, letterSpacing: '0.06em',
                padding: '0.45rem 1rem', borderRadius: '1px', cursor: 'pointer',
                border: '1.5px solid',
                borderColor: active === f ? 'var(--color-ink)' : 'var(--color-border)',
                background: active === f ? 'var(--color-ink)' : 'transparent',
                color: active === f ? 'white' : 'var(--color-muted)',
                transition: 'all 0.2s',
              }}>{f}</button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
          {filtered.map((p, i) => (
            <article key={p.title} className="fade-up" style={{
              background: 'var(--color-surface)', border: '1px solid var(--color-border)',
              borderRadius: '2px', overflow: 'hidden',
              transition: 'transform 0.3s, box-shadow 0.3s', cursor: 'pointer',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.08)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
            >
              {/* Visual */}
              <div style={{ background: p.color, height: 220, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '3.5rem', fontWeight: 800, color: 'rgba(255,255,255,0.25)', letterSpacing: '-0.04em', userSelect: 'none' }}>
                  {p.title.split(' ')[0]}
                </div>
                <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(255,255,255,0.85)', padding: '0.3rem 0.75rem', borderRadius: '1px' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: p.accent }}>{p.cat}</span>
                </div>
                <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'rgba(0,0,0,0.4)' }}>{p.year}</div>
              </div>
              {/* Content */}
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, margin: '0 0 0.5rem', letterSpacing: '-0.02em' }}>{p.title}</h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--color-muted)', lineHeight: 1.6, margin: '0 0 1rem', fontWeight: 300 }}>{p.desc}</p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {p.tags.map(t => (
                    <span key={t} style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', background: 'var(--color-paper)', color: 'var(--color-muted)', padding: '0.25rem 0.6rem', borderRadius: '1px' }}>{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="fade-up" style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a href="#contact" style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.9rem', color: 'var(--color-ink)', borderBottom: '1.5px solid var(--color-ink)', paddingBottom: '2px', textDecoration: 'none' }}>
            See all case studies →
          </a>
        </div>
      </div>
    </section>
  )
}
