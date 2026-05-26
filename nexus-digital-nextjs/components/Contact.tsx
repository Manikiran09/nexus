'use client'
import { useEffect, useRef, useState } from 'react'

const services = ['Web Design', 'Branding', 'Development', 'SEO & Growth', 'E-Commerce', 'Digital Marketing', 'Other']
const budgets = ['Under $5k', '$5k – $15k', '$15k – $50k', '$50k+', 'Let\'s discuss']

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', budget: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.05 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setSent(true)
    setLoading(false)
  }

  const inputStyle = {
    width: '100%', fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 400,
    background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '2px', padding: '0.9rem 1rem', outline: 'none',
    transition: 'border-color 0.2s',
  }

  return (
    <section id="contact" ref={ref} style={{ background: 'var(--color-ink)', padding: '8rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '6rem', alignItems: 'start' }}>
          {/* Left */}
          <div>
            <div className="fade-up" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: '1.5rem' }}>
              <span style={{ display: 'block', width: 24, height: 1.5, background: 'var(--color-accent)' }}></span>
              Start a Project
            </div>
            <h2 className="fade-up" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, color: 'white', letterSpacing: '-0.03em', lineHeight: 1.0, margin: '0 0 1.5rem' }}>
              Let's build something great.
            </h2>
            <p className="fade-up" style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, fontWeight: 300, marginBottom: '3rem' }}>
              Tell us about your project and we'll respond within 24 hours with a tailored approach.
            </p>

            {/* Contact info */}
            <div className="fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                { label: 'Email', val: 'hello@nexusdigital.com' },
                { label: 'Phone', val: '+1 (555) 234-5678' },
                { label: 'Office', val: 'New York · London · Singapore' },
              ].map(c => (
                <div key={c.label} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', fontWeight: 500 }}>{c.label}</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'rgba(255,255,255,0.75)' }}>{c.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="fade-up">
            {sent ? (
              <div style={{ background: 'rgba(232,82,26,0.08)', border: '1px solid rgba(232,82,26,0.2)', borderRadius: '2px', padding: '4rem', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', fontWeight: 800, color: 'var(--color-accent)', marginBottom: '1rem' }}>✓</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'white', margin: '0 0 0.75rem' }}>Message received!</h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'rgba(255,255,255,0.45)', margin: 0 }}>We'll be in touch within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: '0.5rem' }}>Name *</label>
                    <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" style={inputStyle as React.CSSProperties}
                      onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                  </div>
                  <div>
                    <label style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: '0.5rem' }}>Email *</label>
                    <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" style={inputStyle as React.CSSProperties}
                      onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                  </div>
                </div>
                <div>
                  <label style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: '0.5rem' }}>Company</label>
                  <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="Your company name" style={inputStyle as React.CSSProperties}
                    onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: '0.5rem' }}>Service</label>
                    <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} style={{ ...inputStyle, cursor: 'pointer' } as React.CSSProperties}>
                      <option value="">Select a service</option>
                      {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: '0.5rem' }}>Budget</label>
                    <select value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} style={{ ...inputStyle, cursor: 'pointer' } as React.CSSProperties}>
                      <option value="">Select budget range</option>
                      {budgets.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: '0.5rem' }}>Message *</label>
                  <textarea required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your project..." rows={5} style={{ ...inputStyle, resize: 'vertical' } as React.CSSProperties}
                    onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                </div>
                <button type="submit" disabled={loading} style={{
                  fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.9rem', letterSpacing: '0.02em',
                  background: loading ? 'rgba(232,82,26,0.5)' : 'var(--color-accent)', color: 'white',
                  border: 'none', padding: '1rem 2rem', borderRadius: '2px', cursor: loading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s', marginTop: '0.5rem',
                }}
                  onMouseEnter={e => { if (!loading) e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = '' }}
                >
                  {loading ? 'Sending…' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
