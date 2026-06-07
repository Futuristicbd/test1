import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

function FloatingOrb({ size, x, y, color, delay, duration = 8 }) {
  return (
    <motion.div
      style={{
        position: 'absolute', width: size, height: size, borderRadius: '50%',
        background: `radial-gradient(circle at 40% 40%, ${color}66 0%, ${color}11 60%, transparent 80%)`,
        left: x, top: y, filter: `blur(${parseInt(size) / 4}px)`,
        pointerEvents: 'none',
      }}
      animate={{ y: [0, -40, 0], x: [0, 20, 0], scale: [1, 1.1, 1] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

export default function Hero() {
  const ref = useRef(null)
  const canvasRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let W, H, pts = [], animId
    const mouse = { x: null, y: null }

    const resize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY })

    class Pt {
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * W; this.y = Math.random() * H
        this.vx = (Math.random() - .5) * .4; this.vy = (Math.random() - .5) * .4
        this.r = Math.random() * 1.5 + .3
        this.a = Math.random() * .5 + .05
        this.c = Math.random() > .5 ? '0,212,255' : '124,58,237'
      }
      tick() {
        this.x += this.vx; this.y += this.vy
        if (this.x < 0 || this.x > W) this.vx *= -1
        if (this.y < 0 || this.y > H) this.vy *= -1
        if (mouse.x) {
          const dx = this.x - mouse.x, dy = this.y - mouse.y
          const d = Math.hypot(dx, dy)
          if (d < 100) { this.x += dx / d * 2; this.y += dy / d * 2 }
        }
      }
      draw() {
        ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${this.c},${this.a})`; ctx.fill()
      }
    }

    pts = Array.from({ length: 120 }, () => new Pt())
    const loop = () => {
      ctx.clearRect(0, 0, W, H)
      pts.forEach(p => { p.tick(); p.draw() })
      for (let i = 0; i < pts.length; i++)
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)
          if (d < 110) {
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y)
            ctx.strokeStyle = `rgba(0,212,255,${.08 * (1 - d / 110)})`; ctx.lineWidth = .5; ctx.stroke()
          }
        }
      animId = requestAnimationFrame(loop)
    }
    loop()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  const container = { hidden: {}, show: { transition: { staggerChildren: .12, delayChildren: .3 } } }
  const item = { hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0, transition: { duration: .8, ease: [.16, 1, .3, 1] } } }

  return (
    <section id="hero" ref={ref} style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 0 }} />
      <motion.div style={{ y, position: 'absolute', inset: '-20%', zIndex: 1, backgroundImage: 'linear-gradient(rgba(0,212,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,.03) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <FloatingOrb size="500px" x="-10%" y="10%" color="#7c3aed" delay={0} duration={10} />
      <FloatingOrb size="350px" x="70%" y="60%" color="#00d4ff" delay={2} duration={8} />
      <FloatingOrb size="280px" x="80%" y="-5%" color="#ff2d78" delay={4} duration={12} />
      <FloatingOrb size="200px" x="40%" y="70%" color="#00ff88" delay={1} duration={9} />

      <motion.div style={{ position: 'absolute', right: '8%', top: '20%', width: 180, height: 180, border: '1px solid rgba(0,212,255,.15)', borderRadius: 8, zIndex: 2 }} animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} />
      <motion.div style={{ position: 'absolute', left: '6%', bottom: '20%', width: 120, height: 120, border: '1px solid rgba(124,58,237,.2)', borderRadius: '50%', zIndex: 2 }} animate={{ rotate: -360, scale: [1, 1.15, 1] }} transition={{ rotate: { duration: 20, repeat: Infinity, ease: 'linear' }, scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }} />
      <motion.div style={{ position: 'absolute', right: '15%', bottom: '30%', width: 60, height: 60, background: 'rgba(0,212,255,.06)', border: '1px solid rgba(0,212,255,.2)', transform: 'rotate(45deg)', zIndex: 2 }} animate={{ y: [-10, 10, -10], rotate: [45, 90, 45] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />

      <motion.div style={{ position: 'relative', zIndex: 3, textAlign: 'center', maxWidth: 1100, padding: '0 2rem' }} variants={container} initial="hidden" animate="show">
        <motion.div variants={item} style={{ display: 'inline-flex', alignItems: 'center', gap: '.5rem', padding: '.38rem 1.1rem', background: 'rgba(0,212,255,.07)', border: '1px solid var(--border)', borderRadius: 50, fontSize: '.72rem', fontWeight: 700, color: 'var(--c1)', letterSpacing: '.18em', textTransform: 'uppercase', marginBottom: '2rem' }}>
          <span style={{ width: 6, height: 6, background: 'var(--c1)', borderRadius: '50%', animation: 'pulse 2s infinite' }} />
          Next-Gen AI Video Production
        </motion.div>

        <motion.h1 variants={item} style={{ fontFamily: 'Orbitron, monospace', fontWeight: 900, fontSize: 'clamp(3rem, 9vw, 8rem)', lineHeight: 1.0, letterSpacing: '-.02em', marginBottom: '1.5rem' }}>
          <span style={{ display: 'block' }}>WE CREATE</span>
          <span className="grad" style={{ display: 'block' }}>AI VIDEOS</span>
          <span style={{ display: 'block' }}>THAT SELL</span>
        </motion.h1>

        <motion.p variants={item} style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', color: 'var(--dim)', maxWidth: 660, margin: '0 auto 2.8rem', lineHeight: 1.75 }}>
          AI video marketing, ads, UGC, product films &amp; documentaries — delivered in 72 hours at 80% less than traditional studios.
        </motion.p>

        <motion.div variants={item} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#contact" className="btn-primary">Start Your Project →</a>
          <a href="#work" className="btn-ghost">See Our Work</a>
        </motion.div>

        <motion.div variants={item} style={{ marginTop: '3.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {['AI Marketing', 'AI Ads', 'UGC Content', 'Product Video', 'Documentary', 'Brand Film'].map(s => (
            <span key={s} className="tag">{s}</span>
          ))}
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: .8 }} style={{ position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '4rem', zIndex: 3 }}>
        {[['500+', 'Videos Delivered'], ['98%', 'Satisfaction Rate'], ['72h', 'Avg. Delivery'], ['10x', 'Faster']].map(([v, l]) => (
          <div key={l} style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Orbitron, monospace', fontSize: 'clamp(1.4rem,3vw,1.9rem)', fontWeight: 700, background: 'linear-gradient(135deg,var(--c1),var(--c2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{v}</div>
            <div style={{ fontSize: '.68rem', color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '.12em', marginTop: '.2rem' }}>{l}</div>
          </div>
        ))}
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} style={{ position: 'absolute', bottom: '2.5rem', right: '5%', zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '.5rem', color: 'var(--dim)', fontSize: '.65rem', letterSpacing: '.2em', textTransform: 'uppercase' }}>
        <span>Scroll</span>
        <motion.div animate={{ height: [20, 50, 20] }} transition={{ duration: 2, repeat: Infinity }} style={{ width: 1, background: 'linear-gradient(to bottom, var(--c1), transparent)' }} />
      </motion.div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(1.7)} }`}</style>
    </section>
  )
}
