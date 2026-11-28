type Props = {
  label: string
  title: string
  text: string
  href: string
  linkLabel: string
}

export const TaskCard: React.FC<Props> = ({ label, title, text, href, linkLabel }) => {
  return (
    <section className="rounded-3xl border border-[#c6a15c] bg-gold px-5 py-6 text-ink shadow-[0_16px_40px_rgba(0,0,0,0.18)] sm:px-7 sm:py-8">
      <div aria-hidden="true" className="mb-4 h-1 w-12 rounded-full bg-burgundy" />
      <p className="text-xs font-medium tracking-[0.22em] text-burgundy uppercase">{label}</p>
      <h2 className="mt-2 font-display text-3xl leading-none font-semibold text-balance sm:text-4xl">{title}</h2>
      <p className="mt-4 text-sm leading-relaxed text-pretty sm:text-base">{text}</p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 flex min-h-11 w-full items-center justify-center rounded-full bg-burgundy px-5 text-sm font-semibold text-cream transition hover:bg-ink"
      >
        {linkLabel}
      </a>
    </section>
  )
}
