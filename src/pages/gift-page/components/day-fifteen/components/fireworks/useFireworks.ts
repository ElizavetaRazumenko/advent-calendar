import { useEffect, useRef } from 'react'
import {
  FIREWORK_BURST_DELAYS_MS,
  FIREWORK_COLORS,
  FIREWORK_DRAG,
  FIREWORK_DURATION_MS,
  FIREWORK_GRAVITY,
  FIREWORK_SPARK_COLOR,
  FIREWORK_SPARK_COUNT,
  REDUCED_MOTION_QUERY,
} from './constants.ts'
import { createBurst, getBurstOrigin, isParticleAlive, stepParticle } from './helpers.ts'
import type { FireworkParticle } from './types.ts'

const resizeCanvas = (canvas: HTMLCanvasElement) => {
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  const width = window.innerWidth
  const height = window.innerHeight

  canvas.width = Math.floor(width * ratio)
  canvas.height = Math.floor(height * ratio)

  const context = canvas.getContext('2d')

  if (!context) {
    return null
  }

  context.setTransform(ratio, 0, 0, ratio, 0, 0)

  return { context, width, height }
}

const drawParticles = (
  context: CanvasRenderingContext2D,
  particles: readonly FireworkParticle[],
  width: number,
  height: number,
) => {
  context.clearRect(0, 0, width, height)
  context.globalCompositeOperation = 'lighter'
  context.lineCap = 'round'

  particles.forEach((particle) => {
    const alpha = Math.max(particle.life / particle.maxLife, 0)

    context.globalAlpha = alpha
    context.fillStyle = particle.color
    context.beginPath()
    context.arc(particle.x, particle.y, particle.size * 0.7, 0, Math.PI * 2)
    context.fill()

    context.strokeStyle = particle.color
    context.lineWidth = Math.max(particle.size * 0.55, 1)
    context.beginPath()
    context.moveTo(particle.x, particle.y)
    context.lineTo(particle.x - particle.vx * 0.04, particle.y - particle.vy * 0.04)
    context.stroke()
  })

  context.globalAlpha = 1
  context.globalCompositeOperation = 'source-over'
}

export const useFireworks = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas) {
      return
    }

    const media = window.matchMedia(REDUCED_MOTION_QUERY)
    const view = resizeCanvas(canvas)

    if (!view || media.matches) {
      return
    }

    let { context, width, height } = view
    let particles: FireworkParticle[] = []
    let burstIndex = 0
    let frame = 0
    let stopped = false
    const startedAt = performance.now()
    let last = startedAt

    const onResize = () => {
      const next = resizeCanvas(canvas)

      if (!next) {
        return
      }

      context = next.context
      width = next.width
      height = next.height
    }

    const stop = () => {
      stopped = true
      cancelAnimationFrame(frame)
      context.clearRect(0, 0, width, height)
    }

    const onMotionChange = () => {
      if (media.matches) {
        stop()
      }
    }

    const tick = (now: number) => {
      if (stopped) {
        return
      }

      const dt = Math.min((now - last) / 1000, 0.05)
      const elapsed = now - startedAt
      last = now

      while (burstIndex < FIREWORK_BURST_DELAYS_MS.length && elapsed >= FIREWORK_BURST_DELAYS_MS[burstIndex]) {
        const origin = getBurstOrigin(width, height)
        const color = FIREWORK_COLORS[burstIndex % FIREWORK_COLORS.length]

        particles.push(...createBurst(origin.x, origin.y, color, FIREWORK_SPARK_COLOR, FIREWORK_SPARK_COUNT))
        burstIndex += 1
      }

      particles = particles
        .map((particle) => stepParticle(particle, dt, FIREWORK_GRAVITY, FIREWORK_DRAG))
        .filter(isParticleAlive)

      drawParticles(context, particles, width, height)

      if (elapsed >= FIREWORK_DURATION_MS && particles.length === 0) {
        return
      }

      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('resize', onResize)
    media.addEventListener('change', onMotionChange)
    frame = requestAnimationFrame(tick)

    return () => {
      stopped = true
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', onResize)
      media.removeEventListener('change', onMotionChange)
    }
  }, [])

  return canvasRef
}
