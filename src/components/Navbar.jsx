import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const links = ['Services', 'Work', 'Process', 'Why AI', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: .7, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: scrolled ? '.9rem 5%' : '1.4rem 5%',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(5,5,15,.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : 'none',
        transition: 'all .4s ease',
      }}
    >
      <a href="#hero" style={{ fontFamily: 'Orbitron, monospace', fontWeight: 900, fontSize: '1.3rem', letterSpacing: '.12em' }}>
        <span className="grad">FUTURISTIC</span>
      </a>

      <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none' }} className="nav-desktop">
        {links.map(l => (
          <li key={l}>
            <a href={`#${l.toLowerCase().replace(' ', '-')}`}
              style={{ color: 'var(--dim)', fontSize: '.88rem', fontWeight: 500, letterSpacing: '.05em', transition: 'color .3s' }}
              onMouseEnter={e => e.target.style.color = 'var(--c1)'}
              onMouseLeave={e => e.target.style.color = 'var(--dim)'}
            >{l}</a>
          </li>
        ))}
      </ul>

      <a href="#contact" className="btn-primary" style={{ padding: '.55rem 1.4rem', fontSize: '.85rem' }}>
        Start a Project
      </a>

      <style>{`
        @media(max-width:768px){ .nav-desktop { display:none!important; } }
      `}</style>
    </motion.nav>
  )
}
