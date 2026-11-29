import { DayHero } from 'src/components/common/day-hero/DayHero.tsx'
import { KitCard } from 'src/components/common/kit-card/KitCard.tsx'
import { LetterCard } from 'src/components/common/letter-card/LetterCard.tsx'
import { PracticeCard } from 'src/components/common/practice-card/PracticeCard.tsx'
import { formatOpenLabel } from 'src/helpers/dates.ts'
import type { AdventDay } from 'src/types/main.ts'
import { FactsCard } from './components/facts-card/FactsCard.tsx'
import {
  DAY_ELEVEN_FACTS,
  DAY_ELEVEN_FACTS_LABEL,
  DAY_ELEVEN_FACTS_TITLE,
  DAY_ELEVEN_KIT_ITEMS,
  DAY_ELEVEN_KIT_TITLE,
  DAY_ELEVEN_LETTER,
  DAY_ELEVEN_PRACTICE_LABEL,
  DAY_ELEVEN_PRACTICE_STEPS,
  DAY_ELEVEN_PRACTICE_TEXT,
  DAY_ELEVEN_PRACTICE_TITLE,
} from './constants.ts'

type Props = {
  day: AdventDay
}

export const DayEleven: React.FC<Props> = ({ day }) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <DayHero day={day.day} dateLabel={formatOpenLabel(day.openDate)} title={day.title} />
      <LetterCard text={DAY_ELEVEN_LETTER} />
      <PracticeCard
        label={DAY_ELEVEN_PRACTICE_LABEL}
        title={DAY_ELEVEN_PRACTICE_TITLE}
        text={DAY_ELEVEN_PRACTICE_TEXT}
        steps={DAY_ELEVEN_PRACTICE_STEPS}
      />
      <KitCard title={DAY_ELEVEN_KIT_TITLE} items={DAY_ELEVEN_KIT_ITEMS} />
      <FactsCard label={DAY_ELEVEN_FACTS_LABEL} title={DAY_ELEVEN_FACTS_TITLE} facts={DAY_ELEVEN_FACTS} />
    </div>
  )
}
