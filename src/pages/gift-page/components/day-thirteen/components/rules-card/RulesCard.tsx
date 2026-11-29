type Props = {
  label: string
  title: string
  rules: readonly string[]
  note: string
}

export const RulesCard: React.FC<Props> = ({ label, title, rules, note }) => {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-gold/80 bg-cream px-5 py-6 text-ink shadow-[0_16px_40px_rgba(0,0,0,0.18)] sm:px-7 sm:py-8">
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
        <ol className="mt-5">
          {rules.map((rule, index) => (
            <li
              key={rule}
              className="flex gap-3 border-b border-burgundy/15 py-3 text-sm leading-relaxed last:border-b-0 sm:text-base"
            >
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-burgundy text-xs font-semibold text-cream">
                {index + 1}
              </span>
              <span className="text-pretty">{rule}</span>
            </li>
          ))}
        </ol>
        <p className="mt-5 border-t border-burgundy/15 pt-5 text-center text-sm leading-relaxed text-pretty text-burgundy sm:text-base">
          {note}
        </p>
      </div>
    </section>
  )
}
