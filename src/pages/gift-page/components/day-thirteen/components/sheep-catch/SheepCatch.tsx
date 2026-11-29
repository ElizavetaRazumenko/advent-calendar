import sheepUrl from 'src/assets/sheep.png'
import { getSheepLeft } from './helpers.ts'
import type { SheepFortune } from './types.ts'
import { useSheepCatch } from './useSheepCatch.ts'

type Props = {
  label: string
  title: string
  text: string
  catchLabel: string
  fortunes: readonly SheepFortune[]
}

export const SheepCatch: React.FC<Props> = ({ label, title, text, catchLabel, fortunes }) => {
  const { position, running, caughtIndex, onPress } = useSheepCatch(fortunes.length)
  const caught = fortunes[caughtIndex]
  const caption = running ? catchLabel : caught.text

  return (
    <section className="rounded-3xl border border-[#c6a15c] bg-gold px-5 py-6 text-ink shadow-[0_16px_40px_rgba(0,0,0,0.18)] sm:px-7 sm:py-8">
      <div aria-hidden="true" className="mb-4 h-1 w-12 rounded-full bg-burgundy" />
      <p className="text-xs font-medium tracking-[0.22em] text-burgundy uppercase">{label}</p>
      <h2 className="mt-2 font-display text-3xl leading-none font-semibold text-balance sm:text-4xl">{title}</h2>
      <p className="mt-4 text-sm leading-relaxed text-pretty sm:text-base">{text}</p>
      <button
        type="button"
        onClick={onPress}
        aria-pressed={!running}
        className="mt-5 w-full cursor-pointer rounded-2xl text-center focus-visible:ring-2 focus-visible:ring-burgundy/40 focus-visible:outline-none"
      >
        <div className="relative overflow-hidden rounded-2xl bg-burgundy">
          <div className="relative aspect-[4285/3825] w-full">
            {fortunes.map((fortune, index) => {
              const left = getSheepLeft(index, position, fortunes.length)

              if (left <= -1 || left >= 1) {
                return null
              }

              return (
                <div
                  key={fortune.id}
                  className="absolute top-0 left-0 h-full w-full will-change-transform"
                  style={{ transform: `translate3d(${left * 100}%, 0, 0)` }}
                >
                  <img src={sheepUrl} alt="" draggable={false} className="pointer-events-none h-full w-full" />
                  <p
                    aria-hidden="true"
                    className="absolute top-[33%] left-[37%] flex h-[28%] w-[50%] items-center justify-center text-center font-display text-xs leading-tight font-semibold text-balance text-ink sm:text-base"
                  >
                    {fortune.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
        <p
          aria-live="polite"
          aria-atomic="true"
          className="mt-4 min-h-12 font-display text-xl leading-snug font-medium text-balance text-burgundy"
        >
          {caption}
        </p>
      </button>
    </section>
  )
}
