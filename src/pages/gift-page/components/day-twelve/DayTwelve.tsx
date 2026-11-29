import { DayHero } from 'src/components/common/day-hero/DayHero.tsx'
import { LetterCard } from 'src/components/common/letter-card/LetterCard.tsx'
import { PlaylistCard } from 'src/components/common/playlist-card/PlaylistCard.tsx'
import { PracticeCard } from 'src/components/common/practice-card/PracticeCard.tsx'
import { formatOpenLabel } from 'src/helpers/dates.ts'
import type { AdventDay } from 'src/types/main.ts'
import {
  DAY_TWELVE_LETTER,
  DAY_TWELVE_PLAYLIST_LABEL,
  DAY_TWELVE_PLAYLIST_TEXT,
  DAY_TWELVE_PLAYLIST_URL,
  DAY_TWELVE_PRACTICE_LABEL,
  DAY_TWELVE_PRACTICE_STEPS,
  DAY_TWELVE_PRACTICE_TEXT,
  DAY_TWELVE_PRACTICE_TITLE,
} from './constants.ts'

type Props = {
  day: AdventDay
}

export const DayTwelve: React.FC<Props> = ({ day }) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <DayHero day={day.day} dateLabel={formatOpenLabel(day.openDate)} title={day.title} />
      <LetterCard text={DAY_TWELVE_LETTER} />
      <PracticeCard
        label={DAY_TWELVE_PRACTICE_LABEL}
        title={DAY_TWELVE_PRACTICE_TITLE}
        text={DAY_TWELVE_PRACTICE_TEXT}
        steps={DAY_TWELVE_PRACTICE_STEPS}
      />
      <PlaylistCard
        text={DAY_TWELVE_PLAYLIST_TEXT}
        href={DAY_TWELVE_PLAYLIST_URL}
        linkLabel={DAY_TWELVE_PLAYLIST_LABEL}
      />
    </div>
  )
}
