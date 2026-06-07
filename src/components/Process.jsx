import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  { num: '01', title: 'Discovery & Strategy', desc: 'We audit your brand, audience, and competition. Then we architect a video strategy built around your conversion goals — platform by platform.', icon: '🎯', detail: 'Brand audit · Competitor analysis · Platform mapping · KPI alignment · Creative brief' },
  { num: '02', title: 'AI Creative Direction', desc: 'Our creative team and AI models collaborate to produce scripts, storyboards, voiceovers, and visual concepts — all tuned to your brand voice.', icon: '✍️', detail: 'Script writing · AI voiceover · Storyboarding · Visual concept · Brand alignment' },
  { num: '03', title: 'AI Production', desc: 'We render cinematic video using the latest AI models — Sora, Runway, Kling, HeyGen, and our own custom pipelines for speed and quality.', icon: '⚡', detail: 'AI video generation · 3D rendering · Motion graphics · Color grading · Sound design' },
  { num: '04', title: 'Deploy & Optimise', desc: 'Videos go live across all channels. We track performance, run A/B tests on hooks and CTAs, and iterate continuously for maximum ROI.', icon: '🚀', detail: 'Multi-platform deploy · A/B testing · Performance tracking · Hook optimisation · Reporting' },
]

export default function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [active, setActive] = useState(0)

  return (
    <section id="process" className="section" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .7 }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="label">How We Work</div>
          <h2 className="heading">From Brief to Viral<br />in 72 Hours</h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--dim)', maxWidth: 520, margin: '0 auto', lineHeight: 1.75 }}>A streamlined 4-step process that delivers broadcast-quality AI video at startup speed.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {steps.map((s, i) => (
              <motion.div key={s.num} initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: .6, delay: i * .1 }}
                onClick={() => setActive(i)}
                style={{ padding: '1.6rem 2rem', background: active === i ? 'var(--surface)' : 'transparent', border: `1px solid ${active === i ? 'rgba(0,212,255,.2)' : 'var(--border)'}`, borderRadius: 14, cursor: 'pointer', transition: 'all .3s', borderLeft: active === i ? '3px solid var(--c1)' : '1px solid var(--border)' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ fontFamily: 'Orbitron, monospace', fontSize: '.6rem', color: 'var(--c1)', letterSpacing: '.15em', minWidth: 24 }}>{s.num}</div>
                  <div style={{ fontSize: '1.2rem' }}>{s.icon}</div>
                  <div>
                    <div style={{ fontFamily: 'Orbitron, monospace', fontSize: '.88rem', fontWeight: 700, marginBottom: '.3rem' }}>{s.title}</div>
                    <div style={{ fontSize: '.82rem', color: 'var(--dim)', lineHeight: 1.6 }}>{s.desc}</div>
                  </div>
                </div>
                {active === i && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', fontSize: '.75rem', color: 'var(--c1)', letterSpacing: '.08em' }}>{s.detail}</motion.div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, scale: .8 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: .8, delay: .3 }} style={{ position: 'relative', height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {[200, 280, 360].map((size, i) => (
              <motion.div key={size} animate={{ rotate: i % 2 === 0 ? 360 : -360 }} transition={{ duration: 20 + i * 8, repeat: Infinity, ease: 'linear' }}
                style={{ position: 'absolute', width: size, height: size, borderRadius: '50%', border: `1px solid rgba(0,212,255,${.15 - i * .04})` }}
              >
                <div style={{ position: 'absolute', top: -4, left: '50%', transform: 'translateX(-50%)', width: 8, height: 8, borderRadius: '50%', background: 'var(--c1)', boxShadow: '0 0 12px var(--c1)' }} />
              </motion.div>
            ))}
            <div style={{ width: 120, height: 120, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,212,255,.25) 0%, rgba(124,58,237,.15) 60%, transparent 100%)', border: '1px solid rgba(0,212,255,.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 60px rgba(0,212,255,.2)' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Orbitron, monospace', fontSize: '1.8rem', fontWeight: 900, background: 'linear-gradient(135deg,var(--c1),var(--c2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{steps[active].num}</div>
                <div style={{ fontSize: '.55rem', color: 'var(--dim)', letterSpacing: '.1em', marginTop: '.2rem' }}>ACTIVE</div>
              </div>
            </div>
            {steps.map((s, i) => {
              const angle = (i / 4) * Math.PI * 2 - Math.PI / 2
              const x = Math.cos(angle) * 180, y2 = Math.sin(angle) * 180
              return (
                <motion.div key={s.num} onClick={() => setActive(i)} style={{ position: 'absolute', transform: `translate(${x}px, ${y2}px)`, width: 44, height: 44, borderRadius: '50%', background: active === i ? 'rgba(0,212,255,.2)' : 'var(--surface)', border: `1px solid ${active === i ? 'var(--c1)' : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', cursor: 'pointer', transition: 'all .3s', boxShadow: active === i ? '0 0 20px rgba(0,212,255,.3)' : 'none' }}>{s.icon}</motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
      <style>{`@media(max-width:768px){#process .container>div:last-child{grid-template-columns:1fr!important}#process .container>div:last-child>div:last-child{display:none!important}}`}</style>
    </section>
  )
}
