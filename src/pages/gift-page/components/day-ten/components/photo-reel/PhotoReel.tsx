import { useState } from 'react'

type Props = {
  label: string
  title: string
  photos: readonly string[]
}

export const PhotoReel: React.FC<Props> = ({ label, title, photos }) => {
  const [paused, setPaused] = useState(false)

  const togglePaused = () => {
    setPaused((current) => !current)
  }

  return (
    <section className="photo-reel-card relative overflow-hidden rounded-3xl border border-gold/80 bg-cream px-5 py-6 text-ink shadow-[0_16px_40px_rgba(0,0,0,0.18)] sm:px-7 sm:py-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-[1.15rem] border border-gold/70 sm:inset-3"
      />
      <div className="relative">
        <p className="text-center text-xs font-medium tracking-[0.22em] text-burgundy uppercase">{label}</p>
        <h2 className="mt-2 text-center font-display text-3xl leading-none font-semibold text-balance sm:text-4xl">
          {title}
        </h2>

        <div aria-hidden="true" className="mt-4 flex items-center justify-center gap-3 text-gold">
          <span className="h-px w-8 bg-burgundy/30" />
          <svg viewBox="0 0 16 16" className="size-3 fill-burgundy">
            <path d="M8 0 9.4 6.1 16 8 9.4 9.9 8 16 6.6 9.9 0 8 6.6 6.1 8 0Z" />
          </svg>
          <span className="h-px w-8 bg-burgundy/30" />
        </div>

        <div className="photo-reel-viewport mt-5 cursor-pointer" onClick={togglePaused}>
          <ul className={paused ? 'photo-reel is-paused' : 'photo-reel'}>
            {photos.map((src, index) => (
              <li key={src} className="photo-reel-item mr-3 shrink-0">
                <img
                  src={src}
                  alt={`Отпуск в Турции, фото ${index + 1}`}
                  draggable={false}
                  className="pointer-events-none block aspect-3/4 h-56 w-auto rounded-2xl object-cover sm:h-72"
                />
              </li>
            ))}
            {photos.map((src) => (
              <li key={`${src}-copy`} aria-hidden="true" className="photo-reel-item photo-reel-copy mr-3 shrink-0">
                <img
                  src={src}
                  alt=""
                  draggable={false}
                  className="pointer-events-none block aspect-3/4 h-56 w-auto rounded-2xl object-cover sm:h-72"
                />
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          aria-pressed={paused}
          onClick={togglePaused}
          className="photo-reel-toggle mt-4 min-h-11 w-full text-center text-sm leading-relaxed text-burgundy"
        >
          {paused ? 'Нажми, чтобы лента поехала дальше.' : 'Нажми, чтобы остановить кадр.'}
        </button>
      </div>
    </section>
  )
}
