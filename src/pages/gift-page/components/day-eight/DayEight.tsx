import { DayHero } from 'src/components/common/day-hero/DayHero.tsx'
import { LetterCard } from 'src/components/common/letter-card/LetterCard.tsx'
import { PracticeCard } from 'src/components/common/practice-card/PracticeCard.tsx'
import { formatOpenLabel } from 'src/helpers/dates.ts'
import type { AdventDay } from 'src/types/main.ts'
import { DedicationCard } from './components/dedication-card/DedicationCard.tsx'
import {
  DAY_EIGHT_DEDICATION_LABEL,
  DAY_EIGHT_DEDICATION_TEXT,
  DAY_EIGHT_DEDICATION_TITLE,
  DAY_EIGHT_LETTER,
  DAY_EIGHT_PRACTICE_LABEL,
  DAY_EIGHT_PRACTICE_STEPS,
  DAY_EIGHT_PRACTICE_TEXT,
  DAY_EIGHT_PRACTICE_TITLE,
} from './constants.ts'

type Props = {
  day: AdventDay
}

export const DayEight: React.FC<Props> = ({ day }) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <DayHero day={day.day} dateLabel={formatOpenLabel(day.openDate)} title={day.title} />
      <LetterCard text={DAY_EIGHT_LETTER} />
      <PracticeCard
        label={DAY_EIGHT_PRACTICE_LABEL}
        title={DAY_EIGHT_PRACTICE_TITLE}
        text={DAY_EIGHT_PRACTICE_TEXT}
        steps={DAY_EIGHT_PRACTICE_STEPS}
      />
      <DedicationCard
        label={DAY_EIGHT_DEDICATION_LABEL}
        title={DAY_EIGHT_DEDICATION_TITLE}
        text={DAY_EIGHT_DEDICATION_TEXT}
      />
    </div>
  )
}
