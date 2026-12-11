import { useMemo } from 'react'

const particleColors = ['var(--color-lime)', 'var(--color-rest)']

export default function ParticleField() {
  const particles = useMemo(() => Array.from({ length: 25 }, (_, particleIndex) => ({
    id: particleIndex,
    left: `${Math.random() * 100}%`,
    size: `${3 + Math.random() * 5}px`,
    duration: `${14 + Math.random() * 12}s`,
    delay: `${-Math.random() * 24}s`,
    opacity: 0.22 + Math.random() * 0.42,
    color: particleColors[particleIndex % particleColors.length],
    drift: `${Math.round(Math.random() * 54 - 27)}px`,
  })), [])

  return (
    <div aria-hidden="true" className="particle-field pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {particles.map((particle) => (
        <span
          className="particle-dot"
          key={particle.id}
          style={{
            left: particle.left,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            '--particle-duration': particle.duration,
            '--particle-delay': particle.delay,
            '--particle-opacity': particle.opacity,
            '--particle-drift': particle.drift,
          }}
        />
      ))}
    </div>
  )
}
