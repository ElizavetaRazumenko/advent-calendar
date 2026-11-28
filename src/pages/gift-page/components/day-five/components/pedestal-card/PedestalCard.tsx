import type { PedestalCourse } from './types.ts'

type Props = {
  label: string
  title: string
  text: string
  courses: readonly PedestalCourse[]
  closing: string
  mask: string
}

export const PedestalCard: React.FC<Props> = ({ label, title, text, courses, closing, mask }) => {
  return (
    <section className="rounded-3xl border border-gold/40 bg-cream px-5 py-6 text-ink shadow-[0_16px_40px_rgba(0,0,0,0.18)] sm:px-7 sm:py-8">
      <p className="text-xs font-medium tracking-[0.22em] text-burgundy uppercase">{label}</p>
      <h2 className="mt-2 font-display text-3xl leading-none font-semibold text-balance sm:text-4xl">{title}</h2>
      <p className="mt-4 text-sm leading-relaxed text-pretty sm:text-base">{text}</p>
      <ul className="mt-5">
        {courses.map((course) => (
          <li key={course.id} className="border-b border-burgundy/15 py-3 last:border-b-0">
            <p className="text-sm font-medium leading-relaxed sm:text-base">{course.name}</p>
            <p className="mt-1 text-sm leading-relaxed text-pretty text-burgundy sm:text-base">{course.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 border-t border-burgundy/15 pt-5 text-sm leading-relaxed text-pretty sm:text-base">{closing}</p>
      <p className="mt-3 text-sm leading-relaxed text-pretty text-burgundy sm:text-base">{mask}</p>
    </section>
  )
}
