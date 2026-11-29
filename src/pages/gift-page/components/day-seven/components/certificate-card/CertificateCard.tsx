import type { CertificateClause, CertificateRemedy } from './types.ts'

type Props = {
  label: string
  title: string
  number: string
  issuedTo: string
  clauses: readonly CertificateClause[]
  remedies: readonly CertificateRemedy[]
  closing: string
}

export const CertificateCard: React.FC<Props> = ({
  label,
  title,
  number,
  issuedTo,
  clauses,
  remedies,
  closing,
}) => {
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
        <p className="mt-3 text-center font-display text-lg text-burgundy">{number}</p>
        <div aria-hidden="true" className="mt-4 flex items-center justify-center gap-3 text-gold">
          <span className="h-px w-8 bg-burgundy/30" />
          <svg viewBox="0 0 16 16" className="size-3 fill-burgundy">
            <path d="M8 0 9.4 6.1 16 8 9.4 9.9 8 16 6.6 9.9 0 8 6.6 6.1 8 0Z" />
          </svg>
          <span className="h-px w-8 bg-burgundy/30" />
        </div>
        <p className="mt-4 text-center text-sm leading-relaxed text-pretty sm:text-base">{issuedTo}</p>
        <dl className="mt-5">
          {clauses.map((clause) => (
            <div key={clause.id} className="border-b border-burgundy/15 py-3 last:border-b-0">
              <dt className="text-xs font-medium tracking-[0.16em] text-burgundy uppercase">{clause.label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-pretty sm:text-base">{clause.text}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-2 border-t border-burgundy/15">
          {remedies.map((remedy) => (
            <li key={remedy.id} className="border-b border-burgundy/15 py-3 last:border-b-0">
              <p className="text-sm font-medium leading-relaxed sm:text-base">{remedy.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-pretty text-burgundy sm:text-base">{remedy.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col items-center gap-4 border-t border-burgundy/15 pt-5">
          <div
            aria-hidden="true"
            className="flex size-16 items-center justify-center rounded-full border-2 border-dashed border-burgundy/50"
          >
            <svg viewBox="0 0 16 16" className="size-5 fill-burgundy">
              <path d="M8 0 9.4 6.1 16 8 9.4 9.9 8 16 6.6 9.9 0 8 6.6 6.1 8 0Z" />
            </svg>
          </div>
          <p className="text-center font-display text-2xl leading-snug font-medium text-balance">{closing}</p>
        </div>
      </div>
    </section>
  )
}
