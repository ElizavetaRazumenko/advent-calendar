import { DayHero } from 'src/components/common/day-hero/DayHero.tsx'
import { LetterCard } from 'src/components/common/letter-card/LetterCard.tsx'
import { PracticeCard } from 'src/components/common/practice-card/PracticeCard.tsx'
import { formatOpenLabel } from 'src/helpers/dates.ts'
import type { AdventDay } from 'src/types/main.ts'
import { PhotoReel } from './components/photo-reel/PhotoReel.tsx'
import {
  DAY_TEN_LETTER,
  DAY_TEN_PRACTICE_LABEL,
  DAY_TEN_PRACTICE_STEPS,
  DAY_TEN_PRACTICE_TEXT,
  DAY_TEN_PRACTICE_TITLE,
  DAY_TEN_REEL_LABEL,
  DAY_TEN_REEL_TITLE,
} from './constants.ts'
import { getHolidayPhotos } from './helpers.ts'

type Props = {
  day: AdventDay
}

export const DayTen: React.FC<Props> = ({ day }) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <DayHero day={day.day} dateLabel={formatOpenLabel(day.openDate)} title={day.title} />
      <LetterCard text={DAY_TEN_LETTER} />
      <PracticeCard
        label={DAY_TEN_PRACTICE_LABEL}
        title={DAY_TEN_PRACTICE_TITLE}
        text={DAY_TEN_PRACTICE_TEXT}
        steps={DAY_TEN_PRACTICE_STEPS}
      />
      <PhotoReel label={DAY_TEN_REEL_LABEL} title={DAY_TEN_REEL_TITLE} photos={getHolidayPhotos()} />
    </div>
  )
}
