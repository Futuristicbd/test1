import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const trailX = useSpring(cursorX, { stiffness: 80, damping: 18 })
  const trailY = useSpring(cursorY, { stiffness: 80, damping: 18 })
  const isHovering = useRef(false)

  useEffect(() => {
    const move = (e) => { cursorX.set(e.clientX); cursorY.set(e.clientY) }
    const over = () => { isHovering.current = true }
    const out  = () => { isHovering.current = false }

    window.addEventListener('mousemove', move)
    document.querySelectorAll('a, button, [role="button"]').forEach(el => {
      el.addEventListener('mouseenter', over)
      el.addEventListener('mouseleave', out)
    })
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      <motion.div
        style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%' }}
        className="cursor-dot"
      />
      <motion.div
        style={{ x: trailX, y: trailY, translateX: '-50%', translateY: '-50%' }}
        className="cursor-ring"
      />
      <style>{`
        .cursor-dot {
          position: fixed; top: 0; left: 0; z-index: 99999; pointer-events: none;
          width: 6px; height: 6px; border-radius: 50%; background: #00d4ff;
        }
        .cursor-ring {
          position: fixed; top: 0; left: 0; z-index: 99998; pointer-events: none;
          width: 32px; height: 32px; border-radius: 50%;
          border: 1px solid rgba(0,212,255,.5);
        }
      `}</style>
    </>
  )
}
