import { useEffect, useRef, useState } from 'react'
import { SETTLE_MS, SHEEP_PER_SECOND } from './constants.ts'
import { getCenteredSheepIndex, getCenterShift, getSnappedPosition, wrapSheepPosition } from './helpers.ts'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

type Mode = 'run' | 'settle' | 'stop'

const prefersReducedMotion = (): boolean => window.matchMedia(REDUCED_MOTION_QUERY).matches

export const useSheepCatch = (count: number) => {
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion)
  const [running, setRunning] = useState(() => !prefersReducedMotion())
  const [position, setPosition] = useState(0)
  const [caughtIndex, setCaughtIndex] = useState(0)

  const positionRef = useRef(0)
  const modeRef = useRef<Mode>(prefersReducedMotion() ? 'stop' : 'run')
  const frameRef = useRef(0)
  const lastRef = useRef(0)
  const settleRef = useRef({ from: 0, delta: 0, startedAt: 0 })
  const startLoopRef = useRef<() => void>(() => {})

  useEffect(() => {
    const media = window.matchMedia(REDUCED_MOTION_QUERY)

    const onChange = () => {
      setReducedMotion(media.matches)
    }

    media.addEventListener('change', onChange)

    return () => {
      media.removeEventListener('change', onChange)
    }
  }, [])

  useEffect(() => {
    const tick = (now: number) => {
      if (modeRef.current === 'run') {
        const delta = Math.min(0.05, (now - lastRef.current) / 1000)
        lastRef.current = now
        const next = wrapSheepPosition(positionRef.current + delta * SHEEP_PER_SECOND, count)
        positionRef.current = next
        setPosition(next)
        frameRef.current = requestAnimationFrame(tick)
        return
      }

      if (modeRef.current === 'settle') {
        const { from, delta, startedAt } = settleRef.current
        const progress = Math.min(1, (now - startedAt) / SETTLE_MS)
        const eased = 1 - (1 - progress) ** 3
        const next = wrapSheepPosition(from + delta * eased, count)
        positionRef.current = next
        setPosition(next)

        if (progress < 1) {
          frameRef.current = requestAnimationFrame(tick)
          return
        }

        modeRef.current = 'stop'
      }
    }

    startLoopRef.current = () => {
      cancelAnimationFrame(frameRef.current)
      lastRef.current = performance.now()
      frameRef.current = requestAnimationFrame(tick)
    }

    if (reducedMotion) {
      cancelAnimationFrame(frameRef.current)
      modeRef.current = 'stop'
      const index = getCenteredSheepIndex(positionRef.current, count)
      const next = getSnappedPosition(index, count)
      positionRef.current = next
      setPosition(next)
      setCaughtIndex(index)
      setRunning(false)
      return
    }

    modeRef.current = 'run'
    setRunning(true)
    startLoopRef.current()

    return () => {
      cancelAnimationFrame(frameRef.current)
    }
  }, [count, reducedMotion])

  const onPress = () => {
    if (reducedMotion) {
      const nextIndex = (caughtIndex + 1) % count
      const nextPosition = getSnappedPosition(nextIndex, count)
      positionRef.current = nextPosition
      setCaughtIndex(nextIndex)
      setPosition(nextPosition)
      return
    }

    if (modeRef.current === 'settle') {
      return
    }

    if (modeRef.current === 'run') {
      const current = positionRef.current
      const index = getCenteredSheepIndex(current, count)
      const delta = getCenterShift(index, current, count)

      setCaughtIndex(index)
      setRunning(false)

      if (Math.abs(delta) < 0.01) {
        modeRef.current = 'stop'
        cancelAnimationFrame(frameRef.current)
        return
      }

      settleRef.current = { from: current, delta, startedAt: performance.now() }
      modeRef.current = 'settle'
      return
    }

    modeRef.current = 'run'
    setRunning(true)
    startLoopRef.current()
  }

  return { position, running, caughtIndex, reducedMotion, onPress }
}
