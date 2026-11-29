import { DayHero } from 'src/components/common/day-hero/DayHero.tsx'
import { LetterCard } from 'src/components/common/letter-card/LetterCard.tsx'
import { PracticeCard } from 'src/components/common/practice-card/PracticeCard.tsx'
import { formatOpenLabel } from 'src/helpers/dates.ts'
import type { AdventDay } from 'src/types/main.ts'
import { CertificateCard } from './components/certificate-card/CertificateCard.tsx'
import {
  DAY_SEVEN_CERTIFICATE_CLAUSES,
  DAY_SEVEN_CERTIFICATE_CLOSING,
  DAY_SEVEN_CERTIFICATE_ISSUED,
  DAY_SEVEN_CERTIFICATE_LABEL,
  DAY_SEVEN_CERTIFICATE_NUMBER,
  DAY_SEVEN_CERTIFICATE_REMEDIES,
  DAY_SEVEN_CERTIFICATE_TITLE,
  DAY_SEVEN_LETTER,
  DAY_SEVEN_PRACTICE_LABEL,
  DAY_SEVEN_PRACTICE_STEPS,
  DAY_SEVEN_PRACTICE_TEXT,
  DAY_SEVEN_PRACTICE_TITLE,
} from './constants.ts'

type Props = {
  day: AdventDay
}

export const DaySeven: React.FC<Props> = ({ day }) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <DayHero day={day.day} dateLabel={formatOpenLabel(day.openDate)} title={day.title} />
      <LetterCard text={DAY_SEVEN_LETTER} />
      <PracticeCard
        label={DAY_SEVEN_PRACTICE_LABEL}
        title={DAY_SEVEN_PRACTICE_TITLE}
        text={DAY_SEVEN_PRACTICE_TEXT}
        steps={DAY_SEVEN_PRACTICE_STEPS}
      />
      <CertificateCard
        label={DAY_SEVEN_CERTIFICATE_LABEL}
        title={DAY_SEVEN_CERTIFICATE_TITLE}
        number={DAY_SEVEN_CERTIFICATE_NUMBER}
        issuedTo={DAY_SEVEN_CERTIFICATE_ISSUED}
        clauses={DAY_SEVEN_CERTIFICATE_CLAUSES}
        remedies={DAY_SEVEN_CERTIFICATE_REMEDIES}
        closing={DAY_SEVEN_CERTIFICATE_CLOSING}
      />
    </div>
  )
}
