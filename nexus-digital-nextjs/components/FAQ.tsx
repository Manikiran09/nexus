'use client'
import { useEffect, useRef, useState } from 'react'

const faqs = [
  { q: 'How long does a typical project take?', a: 'Project timelines vary by scope. A brand identity project typically takes 4–6 weeks. A full website design and development engagement runs 8–14 weeks. We\'ll give you a precise timeline after our initial discovery session.' },
  { q: 'What does a project with Nexus typically cost?', a: 'Our projects start at $8,000 for focused engagements and scale upward depending on scope, complexity, and ongoing requirements. We\'re transparent about pricing from day one — no surprises.' },
  { q: 'Do you work with startups or only established companies?', a: 'Both. We love working with ambitious startups at critical growth stages, and we partner with established companies looking to evolve their digital presence. What matters most is ambition and alignment, not company size.' },
  { q: 'Can you help if we already have a website and just need improvements?', a: 'Absolutely. Many of our most impactful projects are optimization and evolution engagements — improving performance, conversion, UX, and design for existing digital products rather than starting from scratch.' },
  { q: 'Do you offer ongoing support and maintenance?', a: 'Yes. We offer monthly retainer partnerships that include maintenance, content updates, performance monitoring, SEO, and strategic advisory. Most clients continue working with us long after their initial project.' },
  { q: 'What information do you need to get started?', a: 'We start with a discovery call to understand your goals, challenges, and timeline. From there, we\'ll create a tailored proposal. The more context you can share upfront — competitors, target audience, budget — the more precise our proposal will be.' },
]

export default function FAQ() {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<number | null>(0)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="faq" ref={ref} style={{ padding: '8rem 2rem', background: 'var(--color-paper)', borderTop: '1px solid var(--color-border)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '6rem', alignItems: 'start' }}>
        <div>
          <div className="section-label fade-up" style={{ marginBottom: '1rem' }}>FAQ</div>
          <h2 className="fade-up" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05, margin: '0 0 1.5rem' }}>
            Questions worth asking.
          </h2>
          <p className="fade-up" style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-muted)', lineHeight: 1.7, fontWeight: 300 }}>
            Can't find what you're looking for? Just reach out directly — we reply within 24 hours.
          </p>
          <a className="fade-up" href="mailto:hello@nexusdigital.com" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            marginTop: '2rem', fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.875rem',
            color: 'var(--color-ink)', textDecoration: 'none', borderBottom: '1.5px solid var(--color-ink)', paddingBottom: '2px',
          }}>hello@nexusdigital.com →</a>
        </div>

        <div className="fade-up">
          {faqs.map((f, i) => (
            <div key={i} style={{ borderBottom: '1px solid var(--color-border)' }}>
              <button onClick={() => setOpen(open === i ? null : i)} style={{
                width: '100%', background: 'none', border: 'none', cursor: 'pointer',
                padding: '1.5rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem',
                textAlign: 'left',
              }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 600, color: 'var(--color-ink)', letterSpacing: '-0.01em' }}>{f.q}</span>
                <span style={{
                  width: 28, height: 28, borderRadius: '50%', border: '1.5px solid var(--color-border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  fontSize: '1rem', color: open === i ? 'white' : 'var(--color-ink)',
                  background: open === i ? 'var(--color-accent)' : 'transparent',
                  borderColor: open === i ? 'var(--color-accent)' : 'var(--color-border)',
                  transition: 'all 0.3s',
                  transform: open === i ? 'rotate(45deg)' : 'none',
                }}>+</span>
              </button>
              {open === i && (
                <div style={{ paddingBottom: '1.5rem' }}>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.925rem', color: 'var(--color-muted)', lineHeight: 1.75, margin: 0, fontWeight: 300 }}>{f.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
