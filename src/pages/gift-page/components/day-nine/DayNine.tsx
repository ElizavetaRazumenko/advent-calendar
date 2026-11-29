import { DayHero } from 'src/components/common/day-hero/DayHero.tsx'
import { LetterCard } from 'src/components/common/letter-card/LetterCard.tsx'
import { PracticeCard } from 'src/components/common/practice-card/PracticeCard.tsx'
import { formatOpenLabel } from 'src/helpers/dates.ts'
import type { AdventDay } from 'src/types/main.ts'
import { ReminderCard } from './components/reminder-card/ReminderCard.tsx'
import {
  DAY_NINE_LETTER,
  DAY_NINE_PRACTICE_LABEL,
  DAY_NINE_PRACTICE_STEPS,
  DAY_NINE_PRACTICE_TEXT,
  DAY_NINE_PRACTICE_TITLE,
  DAY_NINE_REMINDER_ITEMS,
  DAY_NINE_REMINDER_ITEMS_LABEL,
  DAY_NINE_REMINDER_LABEL,
  DAY_NINE_REMINDER_NOTE,
  DAY_NINE_REMINDER_TITLE,
} from './constants.ts'

type Props = {
  day: AdventDay
}

export const DayNine: React.FC<Props> = ({ day }) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <DayHero day={day.day} dateLabel={formatOpenLabel(day.openDate)} title={day.title} />
      <LetterCard text={DAY_NINE_LETTER} />
      <PracticeCard
        label={DAY_NINE_PRACTICE_LABEL}
        title={DAY_NINE_PRACTICE_TITLE}
        text={DAY_NINE_PRACTICE_TEXT}
        steps={DAY_NINE_PRACTICE_STEPS}
      />
      <ReminderCard
        label={DAY_NINE_REMINDER_LABEL}
        title={DAY_NINE_REMINDER_TITLE}
        itemsLabel={DAY_NINE_REMINDER_ITEMS_LABEL}
        items={DAY_NINE_REMINDER_ITEMS}
        note={DAY_NINE_REMINDER_NOTE}
      />
    </div>
  )
}
