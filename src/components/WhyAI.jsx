import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const advantages = [
  { icon: '⚡', title: '10x Faster', desc: 'Go from brief to final video in 72 hours — not 3-6 weeks.' },
  { icon: '💰', title: '80% Cost Reduction', desc: 'No crew, no studio, no travel. Just results at a fraction of the cost.' },
  { icon: '♾️', title: 'Infinite Scale', desc: "Generate 50 ad variants overnight. Traditional studios simply can't compete." },
  { icon: '🎯', title: 'Data-Driven Creative', desc: 'Every creative decision is backed by performance data, not gut feel.' },
  { icon: '🌍', title: 'Multilingual by Default', desc: 'Localise your video to 40+ languages with perfect lip-sync and voiceover.' },
  { icon: '🔄', title: 'Instant Iterations', desc: 'Change the script, swap a product, update the CTA — live in hours.' },
]

const comparison = [
  { feature: 'Delivery Time', ai: '48–72 hours', trad: '3–6 weeks' },
  { feature: 'Cost per Video', ai: 'From $500', trad: '$5,000–$50,000' },
  { feature: 'Variants / Month', ai: 'Unlimited', trad: '1–3' },
  { feature: 'Languages', ai: '40+ natively', trad: 'Extra cost' },
  { feature: 'Revisions', ai: 'Instant', trad: '5–10 business days' },
  { feature: 'Quality', ai: 'Cinematic 4K', trad: 'Variable' },
]

const tools = ['Sora', 'Runway', 'Kling', 'HeyGen', 'ElevenLabs', 'Midjourney', 'Pika', 'Stable Video']

export default function WhyAI() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const tableRef = useRef(null)
  const tableInView = useInView(tableRef, { once: true, margin: '-60px' })
  return (
    <section id="why-ai" className="section" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .7 }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="label">Why AI Video</div>
          <h2 className="heading">The Unfair Advantage<br />Your Competitors Don’t Have Yet</h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--dim)', maxWidth: 560, margin: '0 auto', lineHeight: 1.75 }}>AI video isn’t just cheaper — it’s structurally better for modern marketing. Here’s why.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.2rem', marginBottom: '5rem' }}>
          {advantages.map((a, i) => (
            <motion.div key={a.title} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .6, delay: i * .07 }}
              style={{ padding: '2rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14 }}
              whileHover={{ y: -4, borderColor: 'rgba(0,212,255,.3)' }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{a.icon}</div>
              <div style={{ fontFamily: 'Orbitron, monospace', fontSize: '.88rem', fontWeight: 700, marginBottom: '.6rem', color: 'var(--c1)' }}>{a.title}</div>
              <div style={{ fontSize: '.85rem', color: 'var(--dim)', lineHeight: 1.7 }}>{a.desc}</div>
            </motion.div>
          ))}
        </div>

        <div ref={tableRef}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={tableInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .7 }} style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h3 style={{ fontFamily: 'Orbitron, monospace', fontSize: 'clamp(1.1rem,2.5vw,1.5rem)', fontWeight: 700 }}>AI Production vs. Traditional Studio</h3>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={tableInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .6, delay: .2 }}
            style={{ border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden', maxWidth: 760, margin: '0 auto' }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', background: 'var(--surface)', padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontSize: '.72rem', color: 'var(--dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.1em' }}>Feature</div>
              <div style={{ fontSize: '.72rem', color: 'var(--c1)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', textAlign: 'center' }}>✦ AI Production</div>
              <div style={{ fontSize: '.72rem', color: 'var(--dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.1em', textAlign: 'center' }}>Traditional</div>
            </div>
            {comparison.map((row, i) => (
              <div key={row.feature} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '.9rem 1.5rem', borderBottom: i < comparison.length - 1 ? '1px solid var(--border)' : 'none', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,.01)' }}>
                <div style={{ fontSize: '.83rem', color: 'var(--text)', fontWeight: 500 }}>{row.feature}</div>
                <div style={{ fontSize: '.83rem', color: '#00ff88', fontWeight: 600, textAlign: 'center' }}>{row.ai}</div>
                <div style={{ fontSize: '.83rem', color: 'var(--dim)', textAlign: 'center' }}>{row.trad}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={tableInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .6, delay: .4 }} style={{ marginTop: '4rem', textAlign: 'center' }}>
          <div style={{ fontSize: '.72rem', color: 'var(--dim)', letterSpacing: '.18em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Powered by the world’s leading AI models</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '.8rem' }}>
            {tools.map((t, i) => (
              <motion.span key={t} initial={{ opacity: 0, scale: .8 }} animate={tableInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: .4, delay: .5 + i * .06 }}
                style={{ padding: '.45rem 1.1rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 50, fontSize: '.78rem', fontFamily: 'Orbitron, monospace', fontWeight: 600, color: 'var(--dim)', letterSpacing: '.06em' }}
              >{t}</motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
