const items = ['AI VIDEO MARKETING', 'AI ADS PRODUCTION', 'UGC CONTENT', 'PRODUCT VIDEOS', 'DOCUMENTARIES', 'BRAND STORYTELLING', 'AI AVATARS', 'SOCIAL ADS', '3D SHOWCASE', 'MOTION GRAPHICS']

export default function Marquee() {
  const all = [...items, ...items]
  return (
    <div style={{ padding: '1.2rem 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'rgba(0,212,255,.015)', overflow: 'hidden' }}>
      <div style={{ display: 'flex', gap: '3rem', animation: 'marquee 28s linear infinite', width: 'max-content' }}>
        {all.map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '.7rem', fontFamily: 'Orbitron, monospace', fontSize: '.68rem', fontWeight: 600, color: 'var(--dim)', letterSpacing: '.2em', whiteSpace: 'nowrap' }}>
            <span style={{ color: 'var(--c1)', fontSize: '1rem' }}>✦</span>
            {item}
          </div>
        ))}
      </div>
      <style>{`@keyframes marquee { 0%{transform:translateX(0)}100%{transform:translateX(-50%)} }`}</style>
    </div>
  )
}
