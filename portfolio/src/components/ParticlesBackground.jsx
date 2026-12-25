import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

const colors = ['210,250,255', '83,224,220', '88,211,176']

export default function ParticlesBackground() {
  const canvasRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!ctx) return

    let particles = []
    let frame
    let lastFrame = 0
    let width = 0
    let height = 0

    const createParticles = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
      const count = width < 640 ? 76 : width < 1024 ? 125 : 180
      particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.55 + Math.random() * 1.6,
        baseAlpha: 0.24 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2,
        shimmer: 0.3 + Math.random() * 0.8,
        color: colors[index % colors.length],
        vx: (index % 2 === 0 ? 1 : -1) * (0.12 + Math.random() * 0.35),
        vy: (Math.random() - 0.5) * 0.12,
      }))
    }

    const draw = (time) => {
      if (document.hidden) { frame = requestAnimationFrame(draw); return }
      if (!reducedMotion && time - lastFrame < 33) { frame = requestAnimationFrame(draw); return }
      const step = lastFrame ? Math.min((time - lastFrame) / 33, 2) : 1
      lastFrame = time
      ctx.clearRect(0, 0, width, height)
      for (const particle of particles) {
        if (!reducedMotion) {
          particle.x += particle.vx * step
          particle.y += particle.vy * step
          if (particle.x > width + 3) particle.x = -3
          if (particle.x < -3) particle.x = width + 3
          if (particle.y > height + 3) particle.y = -3
          if (particle.y < -3) particle.y = height + 3
        }
        const shimmer = reducedMotion ? 0 : Math.sin(time * 0.0006 * particle.shimmer + particle.phase) * 0.12
        const alpha = Math.max(0.16, Math.min(0.72, particle.baseAlpha + shimmer))
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${particle.color},${alpha})`
        ctx.fill()
        if (particle.radius > 1.65) {
          ctx.beginPath()
          ctx.arc(particle.x, particle.y, particle.radius * 2.8, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${particle.color},${alpha * 0.08})`
          ctx.fill()
        }
      }
      if (!reducedMotion) frame = requestAnimationFrame(draw)
    }

    const refresh = () => {
      createParticles()
      if (reducedMotion) draw(33)
    }
    refresh()
    if (!reducedMotion) frame = requestAnimationFrame(draw)
    window.addEventListener('resize', refresh)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', refresh)
    }
  }, [reducedMotion])

  return <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 pointer-events-none z-0" style={{ width: '100vw', height: '100vh' }} />
}
