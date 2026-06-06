import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export default function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [type, setType] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(null)
  const videoTypes = ['AI Video Marketing', 'AI Ads Production', 'UGC Content', 'Product Video', 'Documentary', 'Custom Project']
  const handleSubmit = (e) => { e.preventDefault(); if (!email) return; setSubmitted(true) }
  const inputStyle = (field) => ({ width: '100%', padding: '.85rem 1.2rem', background: focused === field ? 'rgba(0,212,255,.04)' : 'var(--bg)', border: `1px solid ${focused === field ? 'rgba(0,212,255,.5)' : 'var(--border)'}`, borderRadius: 10, color: 'var(--text)', fontSize: '.88rem', outline: 'none', transition: 'all .2s', boxSizing: 'border-box', fontFamily: 'Space Grotesk, sans-serif' })

  return (
    <section id="contact" className="section" ref={ref} style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 800, height: 500, background: 'radial-gradient(ellipse, rgba(124,58,237,.08) 0%, transparent 65%)', pointerEvents: 'none' }} />
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }} style={{ position: 'absolute', top: '10%', right: '-5%', width: 300, height: 300, border: '1px solid rgba(0,212,255,.06)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: .7 }}>
            <div className="label">Let's Work Together</div>
            <h2 className="heading" style={{ textAlign: 'left' }}>Ready to Create<br />Videos That Sell?</h2>
            <p style={{ fontSize: '1rem', color: 'var(--dim)', lineHeight: 1.8, marginBottom: '2.5rem' }}>Get a free 60-second sample video for your brand. No commitment, no credit card. Just a cinematic taste of what AI can do for your marketing.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {[{icon:'⚡',text:'Sample video delivered in 48 hours'},{icon:'🎯',text:'Strategy call with a senior creative director'},{icon:'📊',text:'Free competitive video audit included'},{icon:'✅',text:'No agency fluff — just results'}].map(({icon,text}) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(0,212,255,.08)', border: '1px solid rgba(0,212,255,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 }}>{icon}</div>
                  <span style={{ fontSize: '.88rem', color: 'var(--dim)' }}>{text}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '2.5rem', padding: '1.2rem 1.5rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12 }}>
              <div style={{ fontSize: '.7rem', color: 'var(--c1)', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: '.4rem' }}>Direct Contact</div>
              <a href="mailto:contact.futuristicbd@gmail.com" style={{ color: 'var(--text)', fontSize: '.9rem' }}>contact.futuristicbd@gmail.com</a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: .7, delay: .15 }}>
            <div style={{ padding: '2.5rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-1px', left: '2rem', right: '2rem', height: 2, background: 'linear-gradient(90deg, transparent, var(--c1), var(--c2), transparent)' }} />
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '2rem 0' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎬</div>
                  <h3 style={{ fontFamily: 'Orbitron, monospace', fontSize: '1rem', fontWeight: 700, marginBottom: '.8rem' }}>You're In!</h3>
                  <p style={{ color: 'var(--dim)', fontSize: '.88rem', lineHeight: 1.7 }}>We'll review your brief and send your free sample video within 48 hours. Check your inbox at <strong style={{ color: 'var(--c1)' }}>{email}</strong>.</p>
                </motion.div>
              ) : (
                <>
                  <h3 style={{ fontFamily: 'Orbitron, monospace', fontSize: '.95rem', fontWeight: 700, marginBottom: '.4rem' }}>Get Your Free Sample Video</h3>
                  <p style={{ fontSize: '.8rem', color: 'var(--dim)', marginBottom: '1.8rem' }}>We'll create a personalised 60-second sample — free, no strings attached.</p>
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '.72rem', color: 'var(--dim)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: '.5rem' }}>Your Name</label>
                      <input type="text" placeholder="Jane Smith" value={name} onChange={e => setName(e.target.value)} onFocus={() => setFocused('name')} onBlur={() => setFocused(null)} style={inputStyle('name')} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '.72rem', color: 'var(--dim)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: '.5rem' }}>Business Email *</label>
                      <input type="email" placeholder="jane@company.com" value={email} required onChange={e => setEmail(e.target.value)} onFocus={() => setFocused('email')} onBlur={() => setFocused(null)} style={inputStyle('email')} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '.72rem', color: 'var(--dim)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: '.5rem' }}>Video Type</label>
                      <select value={type} onChange={e => setType(e.target.value)} onFocus={() => setFocused('type')} onBlur={() => setFocused(null)} style={{ ...inputStyle('type'), appearance: 'none' }}>
                        <option value="">Select a video type...</option>
                        {videoTypes.map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </div>
                    <motion.button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '.9rem', marginTop: '.5rem', border: 'none', cursor: 'pointer' }} whileHover={{ scale: 1.02 }} whileTap={{ scale: .98 }}>Get My Free Sample Video →</motion.button>
                    <p style={{ fontSize: '.7rem', color: 'var(--dim)', textAlign: 'center' }}>No spam. No credit card. Just results.</p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`@media(max-width:768px){#contact .container>div{grid-template-columns:1fr!important;gap:3rem!important}}select option{background:#0d0d1a;color:#e2e8f0}`}</style>
    </section>
  )
}
