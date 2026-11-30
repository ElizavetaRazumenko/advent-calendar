type Props = {
  day: number
  openLabel: string
}

export const LockedDay = ({ day, openLabel }: Props) => {
  return (
    <div className="px-2 pt-10 text-center sm:pt-16">
      <p className="font-display text-6xl leading-none font-semibold text-gold">{day}</p>
      <h1 className="mt-6 font-display text-4xl leading-none font-semibold text-balance text-cream sm:text-5xl">
        Не торопись, этот день ещё впереди
      </h1>
      <div className="mx-auto mt-5 h-px w-16 bg-gold/70" />
      <p className="mx-auto mt-5 text-sm leading-relaxed text-cream/80 sm:text-lg">Откроется {openLabel}</p>
    </div>
  )
}
