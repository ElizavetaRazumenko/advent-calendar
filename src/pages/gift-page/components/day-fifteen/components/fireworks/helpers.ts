import type { BurstOrigin, FireworkParticle } from './types.ts'

export const getBurstOrigin = (width: number, height: number): BurstOrigin => {
  return {
    x: width * (0.2 + Math.random() * 0.6),
    y: height * (0.06 + Math.random() * 0.28),
  }
}

export const createBurst = (
  x: number,
  y: number,
  color: string,
  sparkColor: string,
  count: number,
): FireworkParticle[] => {
  return Array.from({ length: count }, (_, index) => {
    const angle = (Math.PI * 2 * index) / count + (Math.random() - 0.5) * 0.4
    const speed = 50 + Math.random() * 150
    const life = 1.05 + Math.random() * 0.55

    return {
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life,
      maxLife: life,
      color: index % 5 === 0 ? sparkColor : color,
      size: 1.6 + Math.random() * 1.6,
    }
  })
}

export const stepParticle = (
  particle: FireworkParticle,
  dt: number,
  gravity: number,
  drag: number,
): FireworkParticle => {
  const decay = Math.exp(-drag * dt)

  return {
    ...particle,
    x: particle.x + particle.vx * dt,
    y: particle.y + particle.vy * dt,
    vx: particle.vx * decay,
    vy: particle.vy * decay + gravity * dt,
    life: particle.life - dt,
  }
}

export const isParticleAlive = (particle: FireworkParticle): boolean => particle.life > 0
