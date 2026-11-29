import { DayHero } from 'src/components/common/day-hero/DayHero.tsx'
import { KitCard } from 'src/components/common/kit-card/KitCard.tsx'
import { LetterCard } from 'src/components/common/letter-card/LetterCard.tsx'
import { PracticeCard } from 'src/components/common/practice-card/PracticeCard.tsx'
import { formatOpenLabel } from 'src/helpers/dates.ts'
import type { AdventDay } from 'src/types/main.ts'
import {
  DAY_SIX_KIT_ITEMS,
  DAY_SIX_KIT_TITLE,
  DAY_SIX_LETTER,
  DAY_SIX_PRACTICE_LABEL,
  DAY_SIX_PRACTICE_STEPS,
  DAY_SIX_PRACTICE_TEXT,
  DAY_SIX_PRACTICE_TITLE,
} from './constants.ts'

type Props = {
  day: AdventDay
}

export const DaySix: React.FC<Props> = ({ day }) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <DayHero day={day.day} dateLabel={formatOpenLabel(day.openDate)} title={day.title} />
      <LetterCard text={DAY_SIX_LETTER} />
      <PracticeCard
        label={DAY_SIX_PRACTICE_LABEL}
        title={DAY_SIX_PRACTICE_TITLE}
        text={DAY_SIX_PRACTICE_TEXT}
        steps={DAY_SIX_PRACTICE_STEPS}
      />
      <KitCard title={DAY_SIX_KIT_TITLE} items={DAY_SIX_KIT_ITEMS} />
    </div>
  )
}
