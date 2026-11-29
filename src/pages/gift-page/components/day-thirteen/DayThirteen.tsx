import { DayHero } from 'src/components/common/day-hero/DayHero.tsx'
import { LetterCard } from 'src/components/common/letter-card/LetterCard.tsx'
import { formatOpenLabel } from 'src/helpers/dates.ts'
import type { AdventDay } from 'src/types/main.ts'
import { RulesCard } from './components/rules-card/RulesCard.tsx'
import { SheepCatch } from './components/sheep-catch/SheepCatch.tsx'
import {
  DAY_THIRTEEN_CATCH_LABEL,
  DAY_THIRTEEN_FORTUNES,
  DAY_THIRTEEN_LETTER,
  DAY_THIRTEEN_RULES,
  DAY_THIRTEEN_RULES_LABEL,
  DAY_THIRTEEN_RULES_NOTE,
  DAY_THIRTEEN_RULES_TITLE,
  DAY_THIRTEEN_TASK_LABEL,
  DAY_THIRTEEN_TASK_TEXT,
  DAY_THIRTEEN_TASK_TITLE,
} from './constants.ts'

type Props = {
  day: AdventDay
}

export const DayThirteen: React.FC<Props> = ({ day }) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <DayHero day={day.day} dateLabel={formatOpenLabel(day.openDate)} title={day.title} />
      <LetterCard text={DAY_THIRTEEN_LETTER} />
      <SheepCatch
        label={DAY_THIRTEEN_TASK_LABEL}
        title={DAY_THIRTEEN_TASK_TITLE}
        text={DAY_THIRTEEN_TASK_TEXT}
        catchLabel={DAY_THIRTEEN_CATCH_LABEL}
        fortunes={DAY_THIRTEEN_FORTUNES}
      />
      <RulesCard
        label={DAY_THIRTEEN_RULES_LABEL}
        title={DAY_THIRTEEN_RULES_TITLE}
        rules={DAY_THIRTEEN_RULES}
        note={DAY_THIRTEEN_RULES_NOTE}
      />
    </div>
  )
}
