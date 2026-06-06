const cols = [
  { title: 'Services', links: [['AI Video Marketing','#services'],['AI Ads Production','#services'],['UGC Video Content','#services'],['Product Videos','#services'],['AI Documentaries','#services'],['Custom Production','#services']] },
  { title: 'Company', links: [['Our Work','#work'],['How We Work','#process'],['Why AI Video','#why-ai'],['Pricing','#contact'],['Case Studies','#work']] },
  { title: 'Connect', links: [['Start a Project','#contact'],['Get Free Sample','#contact'],['Email Us','mailto:contact.futuristicbd@gmail.com'],['Instagram','#'],['LinkedIn','#'],['TikTok','#']] },
]
const badges = ['SOC 2 Compliant', 'GDPR Friendly', '72h Delivery', 'White-label Available']

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)', padding: '5rem 0 2rem', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 800, height: 300, background: 'radial-gradient(ellipse at 50% 100%, rgba(124,58,237,.08) 0%, transparent 65%)', pointerEvents: 'none' }} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '4rem' }}>
          <div>
            <a href="#hero" style={{ display: 'inline-block', fontFamily: 'Orbitron, monospace', fontWeight: 900, fontSize: '1.5rem', letterSpacing: '.12em', marginBottom: '1.2rem' }}><span className="grad">FUTURISTIC</span></a>
            <p style={{ fontSize: '.85rem', color: 'var(--dim)', lineHeight: 1.8, maxWidth: 280, marginBottom: '1.5rem' }}>Next-generation AI video production for brands that demand cinematic quality at startup speed. Delivering results since 2023.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem' }}>
              {badges.map(b => <span key={b} style={{ padding: '.3rem .8rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 50, fontSize: '.65rem', color: 'var(--dim)', letterSpacing: '.06em' }}>{b}</span>)}
            </div>
          </div>
          {cols.map(col => (
            <div key={col.title}>
              <div style={{ fontFamily: 'Orbitron, monospace', fontSize: '.7rem', fontWeight: 700, color: 'var(--c1)', letterSpacing: '.15em', textTransform: 'uppercase', marginBottom: '1.3rem' }}>{col.title}</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '.7rem' }}>
                {col.links.map(([label, href]) => (
                  <li key={label}><a href={href} style={{ color: 'var(--dim)', fontSize: '.85rem', textDecoration: 'none', transition: 'color .2s' }} onMouseEnter={e => e.target.style.color='var(--text)'} onMouseLeave={e => e.target.style.color='var(--dim)'}>{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.8rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ fontSize: '.75rem', color: 'var(--dim)' }}>© 2025 FUTURISTIC. All rights reserved. Powered by AI + Human Creativity.</div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            {['Privacy Policy','Terms of Service','Cookie Policy'].map(link => (
              <a key={link} href="#" style={{ fontSize: '.75rem', color: 'var(--dim)', textDecoration: 'none', transition: 'color .2s' }} onMouseEnter={e => e.target.style.color='var(--text)'} onMouseLeave={e => e.target.style.color='var(--dim)'}>{link}</a>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:900px){footer .container>div:first-child{grid-template-columns:1fr 1fr!important}}@media(max-width:600px){footer .container>div:first-child{grid-template-columns:1fr!important}}`}</style>
    </footer>
  )
}
