import { useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const reelItems = [
  { label: 'AI Ad Campaign', client: 'TechBrand Co.', type: 'Performance Ad', duration: '0:30', color1: '#050520', color2: '#1a0850', glow: '#7c3aed' },
  { label: 'UGC Product Review', client: 'GlowSkin', type: 'UGC Content', duration: '0:45', color1: '#051a05', color2: '#0a3015', glow: '#00ff88' },
  { label: 'SaaS Launch Reel', client: 'CloudScale', type: 'Brand Film', duration: '1:20', color1: '#050510', color2: '#0a1530', glow: '#00d4ff' },
  { label: 'Product Showcase', client: 'NexaWatch', type: '3D Product', duration: '0:60', color1: '#1a0505', color2: '#300a15', glow: '#ff2d78' },
]

function VideoCard({ item, index }) {
  const [hovered, setHovered] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, scale: .94, y: 40 }} animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}} transition={{ duration: .6, delay: index * .1, ease: [.16, 1, .3, 1] }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)', cursor: 'pointer', aspectRatio: index === 0 ? '16/9' : '9/16', gridColumn: index === 0 ? '1 / 3' : 'auto' }}
      whileHover={{ borderColor: item.glow + '80' }}
    >
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${item.color1}, ${item.color2})` }} />
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 40% 40%, ${item.glow}40 0%, transparent 65%)`, transition: 'opacity .4s', opacity: hovered ? 1 : .6 }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,.15) 0px, rgba(0,0,0,.15) 1px, transparent 1px, transparent 3px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.02) 1px, transparent 1px)', backgroundSize: '30px 30px', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 12, left: 12, width: 18, height: 18, borderTop: `2px solid ${item.glow}`, borderLeft: `2px solid ${item.glow}` }} />
      <div style={{ position: 'absolute', top: 12, right: 12, width: 18, height: 18, borderTop: `2px solid ${item.glow}`, borderRight: `2px solid ${item.glow}` }} />
      <div style={{ position: 'absolute', bottom: 12, left: 12, width: 18, height: 18, borderBottom: `2px solid ${item.glow}`, borderLeft: `2px solid ${item.glow}` }} />
      <div style={{ position: 'absolute', bottom: 12, right: 12, width: 18, height: 18, borderBottom: `2px solid ${item.glow}`, borderRight: `2px solid ${item.glow}` }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div animate={{ scale: hovered ? 1.15 : 1 }} style={{ width: 56, height: 56, borderRadius: '50%', background: `${item.glow}25`, border: `1px solid ${item.glow}80`, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)', boxShadow: hovered ? `0 0 30px ${item.glow}60` : 'none', transition: 'box-shadow .3s' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill={item.glow}><polygon points="5 3 19 12 5 21 5 3" /></svg>
        </motion.div>
      </div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '2.5rem 1.2rem .9rem', background: 'linear-gradient(to top, rgba(5,5,15,.95) 0%, transparent 100%)' }}>
        <div style={{ fontSize: '.62rem', color: item.glow, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.12em', marginBottom: '.3rem' }}>{item.type}</div>
        <div style={{ fontFamily: 'Orbitron, monospace', fontSize: '.9rem', fontWeight: 700 }}>{item.label}</div>
        <div style={{ fontSize: '.75rem', color: 'var(--dim)', marginTop: '.2rem', display: 'flex', justifyContent: 'space-between' }}><span>{item.client}</span><span>{item.duration}</span></div>
      </div>
      <motion.div animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1.5, repeat: Infinity }} style={{ position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: '.3rem', fontSize: '.58rem', fontFamily: 'Orbitron, monospace', color: '#ff4444', letterSpacing: '.15em' }}>
        <span style={{ width: 5, height: 5, background: '#ff4444', borderRadius: '50%' }} /> REC
      </motion.div>
    </motion.div>
  )
}

export default function VideoReel() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, .4], [.92, 1])
  return (
    <section id="work" className="section" ref={ref}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <motion.div className="label" initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: .6 }}>Our Work</motion.div>
            <motion.h2 className="heading" initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: .6, delay: .1 }}>Cinematic AI Videos<br />That Drive Results</motion.h2>
          </div>
          <motion.a href="#contact" className="btn-ghost" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: .6, delay: .2 }}>View All Projects</motion.a>
        </div>
        <motion.div style={{ scale, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          {reelItems.map((item, i) => <VideoCard key={item.label} item={item} index={i} />)}
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .6, delay: .5 }}
          style={{ marginTop: '3rem', padding: '2rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}
        >
          <div>
            <div style={{ fontFamily: 'Orbitron, monospace', fontSize: '1rem', fontWeight: 700, marginBottom: '.4rem' }}>Ready to see a demo reel?</div>
            <div style={{ fontSize: '.88rem', color: 'var(--dim)' }}>We'll create a personalised 60-second sample video for your brand — free.</div>
          </div>
          <a href="#contact" className="btn-primary">Get Free Sample</a>
        </motion.div>
      </div>
    </section>
  )
}
