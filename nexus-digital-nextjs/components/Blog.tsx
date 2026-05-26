'use client'
import { useEffect, useRef } from 'react'

const posts = [
  { cat: 'Strategy', title: 'Why most digital transformations fail — and how to avoid it', excerpt: 'The gap between digital ambition and execution is where most projects die. Here\'s our framework for bridging it.', readTime: '6 min', date: 'May 18, 2025', color: '#e8f4fd' },
  { cat: 'Design', title: 'The psychology of color in high-converting landing pages', excerpt: 'Color isn\'t decoration — it\'s communication. We break down the science behind color choices that move people to act.', readTime: '8 min', date: 'May 10, 2025', color: '#fef3e2' },
  { cat: 'Development', title: 'Core Web Vitals in 2025: what actually matters', excerpt: 'Google\'s algorithm update shifted the goalposts again. Here\'s what changed, what stayed, and how to stay ahead.', readTime: '10 min', date: 'Apr 28, 2025', color: '#f0fdf4' },
  { cat: 'Growth', title: 'Building a content engine that scales without burning out', excerpt: 'Sustainable content production requires systems, not just motivation. Our playbook after growing 15 clients to 100k+ monthly visitors.', readTime: '7 min', date: 'Apr 15, 2025', color: '#fdf4f4' },
]

export default function Blog() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.05 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="blog" ref={ref} style={{ padding: '8rem 2rem', background: 'var(--color-surface)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <div className="section-label fade-up" style={{ marginBottom: '1rem' }}>Journal</div>
            <h2 className="fade-up" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05, margin: 0 }}>
              Thinking out loud.
            </h2>
          </div>
          <a className="fade-up" href="#" style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.875rem', color: 'var(--color-ink)', borderBottom: '1.5px solid var(--color-ink)', paddingBottom: '2px', textDecoration: 'none' }}>
            All articles →
          </a>
        </div>

        {/* Featured post */}
        <div className="fade-up" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, marginBottom: '1.5rem', border: '1px solid var(--color-border)', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{ background: posts[0].color, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 280, padding: '3rem' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', fontWeight: 800, color: 'rgba(0,0,0,0.08)', letterSpacing: '-0.04em', lineHeight: 1, textAlign: 'center' }}>NEXUS<br />THINKS</div>
          </div>
          <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: '1rem', display: 'block' }}>{posts[0].cat} · Featured</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, margin: '0 0 1rem', letterSpacing: '-0.025em', lineHeight: 1.2 }}>{posts[0].title}</h3>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--color-muted)', lineHeight: 1.65, margin: '0 0 1.5rem', fontWeight: 300 }}>{posts[0].excerpt}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--color-muted)' }}>{posts[0].date}</span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--color-muted)' }}>·</span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--color-muted)' }}>{posts[0].readTime} read</span>
            </div>
          </div>
        </div>

        {/* Rest of posts */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
          {posts.slice(1).map((p, i) => (
            <article key={i} className="fade-up" style={{
              border: '1px solid var(--color-border)', borderRadius: '2px', overflow: 'hidden', cursor: 'pointer',
              transition: 'transform 0.3s, box-shadow 0.3s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.06)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
            >
              <div style={{ background: p.color, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2rem', color: 'rgba(0,0,0,0.07)', letterSpacing: '-0.03em' }}>{p.cat}</span>
              </div>
              <div style={{ padding: '1.5rem' }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-accent)', display: 'block', marginBottom: '0.5rem' }}>{p.cat}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.75rem', letterSpacing: '-0.02em', lineHeight: 1.25 }}>{p.title}</h3>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'var(--color-muted)' }}>{p.date}</span>
                  <span style={{ color: 'var(--color-border)' }}>·</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'var(--color-muted)' }}>{p.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
