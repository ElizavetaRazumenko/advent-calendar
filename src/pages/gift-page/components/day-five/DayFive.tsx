import { DayHero } from 'src/components/common/day-hero/DayHero.tsx'
import { LetterCard } from 'src/components/common/letter-card/LetterCard.tsx'
import { formatOpenLabel } from 'src/helpers/dates.ts'
import type { AdventDay } from 'src/types/main.ts'
import { PedestalCard } from './components/pedestal-card/PedestalCard.tsx'
import { TaskCard } from './components/task-card/TaskCard.tsx'
import {
  DAY_FIVE_CLOSING,
  DAY_FIVE_COURSES,
  DAY_FIVE_LETTER,
  DAY_FIVE_MASK,
  DAY_FIVE_PEDESTAL_LABEL,
  DAY_FIVE_PEDESTAL_TEXT,
  DAY_FIVE_PEDESTAL_TITLE,
  DAY_FIVE_TASK_LABEL,
  DAY_FIVE_TASK_LINK,
  DAY_FIVE_TASK_TEXT,
  DAY_FIVE_TASK_TITLE,
  DAY_FIVE_TASK_URL,
} from './constants.ts'

type Props = {
  day: AdventDay
}

export const DayFive: React.FC<Props> = ({ day }) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <DayHero day={day.day} dateLabel={formatOpenLabel(day.openDate)} title={day.title} />
      <LetterCard text={DAY_FIVE_LETTER} />
      <TaskCard
        label={DAY_FIVE_TASK_LABEL}
        title={DAY_FIVE_TASK_TITLE}
        text={DAY_FIVE_TASK_TEXT}
        href={DAY_FIVE_TASK_URL}
        linkLabel={DAY_FIVE_TASK_LINK}
      />
      <PedestalCard
        label={DAY_FIVE_PEDESTAL_LABEL}
        title={DAY_FIVE_PEDESTAL_TITLE}
        text={DAY_FIVE_PEDESTAL_TEXT}
        courses={DAY_FIVE_COURSES}
        closing={DAY_FIVE_CLOSING}
        mask={DAY_FIVE_MASK}
      />
    </div>
  )
}
