'use client'
export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer style={{ background: '#050508', padding: '4rem 2rem 2.5rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', paddingBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.75rem', color: 'white', letterSpacing: '-0.03em', marginBottom: '1rem' }}>
              NEXUS<span style={{ color: 'var(--color-accent)' }}>.</span>
            </div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(255,255,255,0.35)', lineHeight: 1.7, fontWeight: 300, maxWidth: 280, margin: '0 0 1.5rem' }}>
              Premium digital experiences for brands that refuse to be ordinary. Strategy. Design. Development. Growth.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {['TW', 'IN', 'LI', 'DR'].map(s => (
                <a key={s} href="#" style={{
                  width: 34, height: 34, border: '1px solid rgba(255,255,255,0.12)', borderRadius: '2px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-body)', fontSize: '0.65rem', fontWeight: 500, letterSpacing: '0.05em',
                  color: 'rgba(255,255,255,0.35)', textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-accent)'; e.currentTarget.style.borderColor = 'var(--color-accent)'; e.currentTarget.style.color = 'white' }}
                  onMouseLeave={e => { e.currentTarget.style.background = ''; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = 'rgba(255,255,255,0.35)' }}
                >{s}</a>
              ))}
            </div>
          </div>
          {[
            { title: 'Services', links: ['Brand Strategy', 'UX/UI Design', 'Web Development', 'SEO & Growth', 'E-Commerce'] },
            { title: 'Company', links: ['About', 'Portfolio', 'Blog', 'Careers', 'Contact'] },
            { title: 'Contact', links: ['hello@nexusdigital.com', '+1 (555) 234-5678', 'New York', 'London', 'Singapore'] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', margin: '0 0 1.25rem' }}>{col.title}</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {col.links.map(l => (
                  <a key={l} href="#" style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(255,255,255,0.45)', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'white'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}
                  >{l}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'rgba(255,255,255,0.25)', margin: 0 }}>
            © {year} Nexus Digital. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '2rem' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
              <a key={l} href="#" style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'rgba(255,255,255,0.25)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.25)'}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
