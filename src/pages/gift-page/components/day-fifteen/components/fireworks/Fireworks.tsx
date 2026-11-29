import { useFireworks } from './useFireworks.ts'

export const Fireworks: React.FC = () => {
  const canvasRef = useFireworks()

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 h-svh w-full"
    />
  )
}
