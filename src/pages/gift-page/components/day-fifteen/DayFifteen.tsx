import { DayHero } from 'src/components/common/day-hero/DayHero.tsx'
import { LetterCard } from 'src/components/common/letter-card/LetterCard.tsx'
import { PracticeCard } from 'src/components/common/practice-card/PracticeCard.tsx'
import { formatOpenLabel } from 'src/helpers/dates.ts'
import type { AdventDay } from 'src/types/main.ts'
import { Fireworks } from './components/fireworks/Fireworks.tsx'
import { GreetingCard } from './components/greeting-card/GreetingCard.tsx'
import {
  DAY_FIFTEEN_GREETING_LABEL,
  DAY_FIFTEEN_GREETING_TEXT,
  DAY_FIFTEEN_GREETING_TITLE,
  DAY_FIFTEEN_LETTER,
  DAY_FIFTEEN_PRACTICE_LABEL,
  DAY_FIFTEEN_PRACTICE_STEPS,
  DAY_FIFTEEN_PRACTICE_TEXT,
  DAY_FIFTEEN_PRACTICE_TITLE,
} from './constants.ts'

type Props = {
  day: AdventDay
}

export const DayFifteen: React.FC<Props> = ({ day }) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <Fireworks />
      <DayHero day={day.day} dateLabel={formatOpenLabel(day.openDate)} title={day.title} />
      <LetterCard text={DAY_FIFTEEN_LETTER} />
      <PracticeCard
        label={DAY_FIFTEEN_PRACTICE_LABEL}
        title={DAY_FIFTEEN_PRACTICE_TITLE}
        text={DAY_FIFTEEN_PRACTICE_TEXT}
        steps={DAY_FIFTEEN_PRACTICE_STEPS}
      />
      <GreetingCard
        label={DAY_FIFTEEN_GREETING_LABEL}
        title={DAY_FIFTEEN_GREETING_TITLE}
        text={DAY_FIFTEEN_GREETING_TEXT}
      />
    </div>
  )
}
