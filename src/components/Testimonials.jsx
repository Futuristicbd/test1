import { useRef, useEffect, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const testimonials = [
  { name: 'Alex Rivera', role: 'Head of Growth', company: 'TechBrand Co.', text: "FUTURISTIC delivered 12 ad variants in 48 hours. Our ROAS jumped 4.2x in the first month. I've never seen production move this fast without compromising quality.", rating: 5, avatar: 'AR', color: '#00d4ff' },
  { name: 'Sarah Chen', role: 'CMO', company: 'GlowSkin Beauty', text: 'The UGC-style AI videos looked indistinguishable from real influencer content. Our TikTok CPM dropped 60% and engagement tripled. Truly game-changing.', rating: 5, avatar: 'SC', color: '#7c3aed' },
  { name: 'Marcus Webb', role: 'Founder', company: 'CloudScale SaaS', text: 'We replaced a $40k video production budget with FUTURISTIC. Same results, 80% cost reduction, and now we iterate weekly instead of quarterly.', rating: 5, avatar: 'MW', color: '#00ff88' },
  { name: 'Priya Sharma', role: 'Brand Director', company: 'NexaWatch', text: 'The 3D product showcase they created was stunning. Our e-commerce conversion rate increased 38% after replacing our old product photos with their AI video.', rating: 5, avatar: 'PS', color: '#ff2d78' },
  { name: "James O'Brien", role: 'VP Marketing', company: 'FinTechPro', text: 'We needed compliant financial content fast. FUTURISTIC understood the regulations and delivered polished, conversion-ready videos within our legal requirements.', rating: 5, avatar: 'JO', color: '#ffd700' },
  { name: 'Luna Torres', role: 'Creative Director', company: 'Luminary Agency', text: 'As a creative agency, we were sceptical about AI video. FUTURISTIC changed our minds completely. We now white-label their production for our own clients.', rating: 5, avatar: 'LT', color: '#00d4ff' },
]

function StarRating({ count }) {
  return <div style={{ display: 'flex', gap: '.2rem' }}>{Array.from({ length: count }).map((_, i) => <span key={i} style={{ color: '#ffd700', fontSize: '.85rem' }}>★</span>)}</div>
}

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [current, setCurrent] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!auto) return
    const t = setInterval(() => setCurrent(c => (c + 1) % testimonials.length), 4500)
    return () => clearInterval(t)
  }, [auto])

  return (
    <section className="section" style={{ background: 'var(--surface)', overflow: 'hidden' }} ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .7 }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="label">Client Stories</div>
          <h2 className="heading">Trusted by Growth Teams<br />Who Move Fast</h2>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .7, delay: .2 }}
          style={{ position: 'relative', maxWidth: 780, margin: '0 auto 3rem', minHeight: 200 }}
          onMouseEnter={() => setAuto(false)} onMouseLeave={() => setAuto(true)}
        >
          <AnimatePresence mode="wait">
            <motion.div key={current} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: .4 }}
              style={{ padding: '2.5rem 3rem', background: 'var(--bg)', border: `1px solid ${testimonials[current].color}30`, borderRadius: 20, position: 'relative', boxShadow: `0 24px 80px ${testimonials[current].color}10` }}
            >
              <div style={{ position: 'absolute', top: '-1px', left: '3rem', right: '3rem', height: 2, background: `linear-gradient(90deg, transparent, ${testimonials[current].color}, transparent)` }} />
              <div style={{ fontSize: '3rem', color: testimonials[current].color, opacity: .3, fontFamily: 'serif', lineHeight: 1, marginBottom: '1rem' }}>"</div>
              <p style={{ fontSize: '1.05rem', color: 'var(--text)', lineHeight: 1.8, marginBottom: '1.5rem', fontStyle: 'italic' }}>{testimonials[current].text}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: `${testimonials[current].color}25`, border: `2px solid ${testimonials[current].color}60`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Orbitron, monospace', fontSize: '.7rem', fontWeight: 700, color: testimonials[current].color }}>{testimonials[current].avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '.9rem' }}>{testimonials[current].name}</div>
                    <div style={{ fontSize: '.75rem', color: 'var(--dim)' }}>{testimonials[current].role} · {testimonials[current].company}</div>
                  </div>
                </div>
                <StarRating count={testimonials[current].rating} />
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '.6rem', marginBottom: '3rem' }}>
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => { setCurrent(i); setAuto(false) }}
              style={{ width: i === current ? 24 : 8, height: 8, borderRadius: 50, background: i === current ? 'var(--c1)' : 'var(--border)', border: 'none', cursor: 'pointer', transition: 'all .3s', padding: 0 }}
            />
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .5, delay: .3 + i * .06 }}
              onClick={() => { setCurrent(i); setAuto(false) }}
              style={{ padding: '1.4rem', background: current === i ? 'var(--bg)' : 'transparent', border: `1px solid ${current === i ? t.color + '40' : 'var(--border)'}`, borderRadius: 12, cursor: 'pointer', transition: 'all .3s' }}
              whileHover={{ borderColor: t.color + '50' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '.8rem', marginBottom: '.8rem' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: `${t.color}20`, border: `1px solid ${t.color}50`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Orbitron, monospace', fontSize: '.6rem', color: t.color, fontWeight: 700 }}>{t.avatar}</div>
                <div>
                  <div style={{ fontSize: '.82rem', fontWeight: 600 }}>{t.name}</div>
                  <div style={{ fontSize: '.7rem', color: 'var(--dim)' }}>{t.company}</div>
                </div>
              </div>
              <StarRating count={t.rating} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
