import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 500, suffix: '+', label: 'Videos Delivered', sub: 'Across 30+ industries', color: 'var(--c1)', icon: '🎬' },
  { value: 150, suffix: '+', label: 'Brands Served', sub: 'From startups to Fortune 500', color: 'var(--c2)', icon: '🏢' },
  { value: 10, suffix: 'x', label: 'Faster Delivery', sub: 'vs. traditional studios', color: '#00ff88', icon: '⚡' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate', sub: 'Based on client surveys', color: '#ffd700', icon: '⭐' },
  { value: 80, suffix: '%', label: 'Cost Savings', sub: 'Compared to live production', color: '#ff2d78', icon: '💰' },
  { value: 72, suffix: 'h', label: 'Avg. Turnaround', sub: 'Brief to finished video', color: 'var(--c1)', icon: '🕐' },
]

function Counter({ value, suffix, color, inView }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) return
    const steps = 60, inc = value / steps
    let cur = 0
    const id = setInterval(() => {
      cur += inc
      if (cur >= value) { setCount(value); clearInterval(id) }
      else setCount(Math.floor(cur))
    }, 1800 / steps)
    return () => clearInterval(id)
  }, [inView, value])
  return <span style={{ fontFamily: 'Orbitron, monospace', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, color }}>{count}{suffix}</span>
}

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <section ref={ref} style={{ padding: '5rem 0', background: 'var(--surface)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 300, background: 'radial-gradient(ellipse, rgba(0,212,255,.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .7 }} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="label">By The Numbers</div>
          <h2 className="heading" style={{ fontSize: 'clamp(1.8rem,4vw,3rem)' }}>Results That Speak<br />For Themselves</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .6, delay: i * .08 }}
              style={{ padding: '2rem 1.5rem', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 16, textAlign: 'center', position: 'relative', overflow: 'hidden' }}
              whileHover={{ y: -6, borderColor: s.color + '55', boxShadow: `0 20px 50px ${s.color}15` }}
            >
              <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 0%, ${s.color}08 0%, transparent 60%)`, pointerEvents: 'none' }} />
              <div style={{ fontSize: '1.8rem', marginBottom: '.8rem' }}>{s.icon}</div>
              <Counter value={s.value} suffix={s.suffix} color={s.color} inView={inView} />
              <div style={{ fontFamily: 'Orbitron, monospace', fontSize: '.75rem', fontWeight: 700, marginTop: '.6rem', marginBottom: '.3rem' }}>{s.label}</div>
              <div style={{ fontSize: '.72rem', color: 'var(--dim)' }}>{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
