import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const services = [
  { num: '01', icon: '📢', title: 'AI Video Marketing', desc: 'Data-driven video campaigns engineered for reach and ROI. Full-funnel strategy across YouTube, Meta, TikTok, and CTV.', tags: ['YouTube', 'Meta Ads', 'TikTok', 'CTV'], color: 'var(--c1)' },
  { num: '02', icon: '⚡', title: 'AI Ads Production', desc: 'High-converting ad creatives at scale — multiple variants per day, rapid A/B testing, performance-optimised hooks.', tags: ['Performance', 'Scale', 'A/B Testing'], color: 'var(--c2)' },
  { num: '03', icon: '🎭', title: 'UGC Video Content', desc: 'Authentic-feeling user-generated content powered by AI avatars — no casting, no shoot days, unlimited scalability.', tags: ['AI Avatars', 'Authentic', 'Scalable'], color: 'var(--c3)' },
  { num: '04', icon: '📦', title: 'Product Videos', desc: 'Stunning 3D product showcases with AI-generated environments, photorealistic renders, and compelling narration.', tags: ['3D Render', 'E-commerce', 'Photorealistic'], color: '#00ff88' },
  { num: '05', icon: '🎬', title: 'AI Documentaries', desc: 'Full-length brand documentaries with AI voiceover, generated B-roll, editorial pacing, and cinematic grade.', tags: ['Storytelling', 'Brand Film', 'Long-form'], color: '#ffd700' },
  { num: '06', icon: '🚀', title: 'Custom AI Production', desc: 'Bespoke AI video workflows built around your brand, goals, and platform — full creative direction included.', tags: ['Custom', 'Strategy', 'Full-service'], color: 'var(--c1)' },
]

function Card({ s, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 60 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .7, delay: index * .08, ease: [.16, 1, .3, 1] }}
      style={{ position: 'relative', padding: '2.4rem', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden', transition: 'all .4s' }}
      whileHover={{ y: -8, borderColor: s.color + '66', boxShadow: `0 24px 60px ${s.color}15` }}
    >
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${s.color}08 0%, transparent 60%)`, pointerEvents: 'none' }} />
      <div style={{ width: 52, height: 52, borderRadius: 12, background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: '1.3rem' }}>{s.icon}</div>
      <div style={{ position: 'absolute', top: '1.8rem', right: '1.8rem', fontFamily: 'Orbitron, monospace', fontSize: '.65rem', color: 'var(--dim)', letterSpacing: '.1em' }}>{s.num}</div>
      <h3 style={{ fontFamily: 'Orbitron, monospace', fontSize: '.95rem', fontWeight: 700, marginBottom: '.8rem', color: 'var(--text)' }}>{s.title}</h3>
      <p style={{ fontSize: '.86rem', color: 'var(--dim)', lineHeight: 1.7, marginBottom: '1.3rem' }}>{s.desc}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem' }}>
        {s.tags.map(t => <span key={t} className="tag" style={{ borderColor: `${s.color}33`, color: s.color, background: `${s.color}08` }}>{t}</span>)}
      </div>
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <section id="services" className="section" style={{ background: 'var(--surface)' }}>
      <div className="container">
        <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .7 }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="label">What We Do</div>
          <h2 className="heading">AI Video Services<br />Built for Results</h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--dim)', maxWidth: 560, margin: '0 auto', lineHeight: 1.75 }}>Every video is crafted with cutting-edge AI models, human creative direction, and a conversion-first strategy.</p>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.2rem' }}>
          {services.map((s, i) => <Card key={s.num} s={s} index={i} />)}
        </div>
      </div>
    </section>
  )
}
