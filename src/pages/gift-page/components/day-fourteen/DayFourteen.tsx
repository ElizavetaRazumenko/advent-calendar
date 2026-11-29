import { DayHero } from 'src/components/common/day-hero/DayHero.tsx'
import { KitCard } from 'src/components/common/kit-card/KitCard.tsx'
import { LetterCard } from 'src/components/common/letter-card/LetterCard.tsx'
import { PracticeCard } from 'src/components/common/practice-card/PracticeCard.tsx'
import { formatOpenLabel } from 'src/helpers/dates.ts'
import type { AdventDay } from 'src/types/main.ts'
import { SquirrelCard } from './components/squirrel-card/SquirrelCard.tsx'
import {
  DAY_FOURTEEN_CARD_LABEL,
  DAY_FOURTEEN_CARD_TITLE,
  DAY_FOURTEEN_FACTS,
  DAY_FOURTEEN_KIT_ITEMS,
  DAY_FOURTEEN_KIT_TITLE,
  DAY_FOURTEEN_LETTER,
  DAY_FOURTEEN_PRACTICE_LABEL,
  DAY_FOURTEEN_PRACTICE_STEPS,
  DAY_FOURTEEN_PRACTICE_TEXT,
  DAY_FOURTEEN_PRACTICE_TITLE,
} from './constants.ts'

type Props = {
  day: AdventDay
}

export const DayFourteen: React.FC<Props> = ({ day }) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <DayHero day={day.day} dateLabel={formatOpenLabel(day.openDate)} title={day.title} />
      <LetterCard text={DAY_FOURTEEN_LETTER} />
      <PracticeCard
        label={DAY_FOURTEEN_PRACTICE_LABEL}
        title={DAY_FOURTEEN_PRACTICE_TITLE}
        text={DAY_FOURTEEN_PRACTICE_TEXT}
        steps={DAY_FOURTEEN_PRACTICE_STEPS}
      />
      <KitCard title={DAY_FOURTEEN_KIT_TITLE} items={DAY_FOURTEEN_KIT_ITEMS} />
      <SquirrelCard label={DAY_FOURTEEN_CARD_LABEL} title={DAY_FOURTEEN_CARD_TITLE} facts={DAY_FOURTEEN_FACTS} />
    </div>
  )
}
