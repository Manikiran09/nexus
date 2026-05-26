'use client'
import { useEffect, useRef, useState } from 'react'

const services = [
  { num: '01', title: 'Brand Strategy', desc: 'We uncover what makes you unique and build a brand narrative that resonates deeply with your audience and drives business growth.', tags: ['Identity', 'Positioning', 'Voice', 'Visual'] },
  { num: '02', title: 'UX/UI Design', desc: 'Intuitive interfaces crafted with obsessive attention to detail. Every pixel serves a purpose, every interaction delights.', tags: ['Research', 'Wireframes', 'Prototyping', 'Testing'] },
  { num: '03', title: 'Web Development', desc: 'Lightning-fast, accessible, and scalable web applications built on modern stacks that grow with your business.', tags: ['Next.js', 'React', 'Node', 'Headless CMS'] },
  { num: '04', title: 'SEO & Growth', desc: 'Data-driven strategies that put you in front of the right people at the right moment — organically and paid.', tags: ['Technical SEO', 'Content', 'Analytics', 'PPC'] },
  { num: '05', title: 'E-Commerce', desc: 'End-to-end commerce solutions that convert browsers into buyers and buyers into loyal brand advocates.', tags: ['Shopify', 'WooCommerce', 'Checkout', 'Retention'] },
  { num: '06', title: 'Digital Marketing', desc: 'Full-funnel campaigns across every channel — social, email, search — unified under one cohesive strategy.', tags: ['Social', 'Email', 'Campaigns', 'Attribution'] },
]

export default function Services() {
  const ref = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={ref} style={{ background: 'var(--color-ink)', padding: '8rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <div className="section-label fade-up" style={{ color: 'rgba(232,82,26,1)', marginBottom: '1rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-accent)' }}>
                <span style={{ display: 'block', width: 24, height: 1.5, background: 'var(--color-accent)' }}></span>
                What We Do
              </span>
            </div>
            <h2 className="fade-up" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, color: 'white', letterSpacing: '-0.03em', lineHeight: 1.0, margin: 0 }}>
              Services built<br />for impact.
            </h2>
          </div>
          <p className="fade-up" style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, fontWeight: 300, maxWidth: 320 }}>
            Six interconnected disciplines working in concert to elevate your entire digital presence.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1px', background: 'rgba(255,255,255,0.06)' }}>
          {services.map((s, i) => (
            <div key={i}
              className="fade-up"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: hovered === i ? 'rgba(232,82,26,0.06)' : 'var(--color-ink)',
                padding: '2.5rem',
                cursor: 'default',
                transition: 'background 0.3s',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.08em' }}>{s.num}</span>
                <div style={{ width: 32, height: 32, borderRadius: '50%', border: `1.5px solid ${hovered === i ? 'var(--color-accent)' : 'rgba(255,255,255,0.15)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: hovered === i ? 'rotate(45deg)' : 'none', transition: 'all 0.3s' }}>
                  <span style={{ color: hovered === i ? 'var(--color-accent)' : 'rgba(255,255,255,0.4)', fontSize: '1rem' }}>+</span>
                </div>
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'white', margin: '0 0 0.75rem', letterSpacing: '-0.02em' }}>{s.title}</h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, margin: '0 0 1.5rem', fontWeight: 300 }}>{s.desc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {s.tags.map(t => (
                  <span key={t} style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.4)', padding: '0.3rem 0.75rem', borderRadius: '1px' }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
