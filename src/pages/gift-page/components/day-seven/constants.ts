import type { CertificateClause, CertificateRemedy } from './components/certificate-card/types.ts'

export const DAY_SEVEN_LETTER = 'Мороз — штука беспощадная. Но у нас есть оружие.'

export const DAY_SEVEN_PRACTICE_LABEL = 'Задание дня'

export const DAY_SEVEN_PRACTICE_TITLE = 'На случай сомнений'

export const DAY_SEVEN_PRACTICE_TEXT =
  'Список того, что в тебе уже есть. Его пишут спокойным вечером — для дня, когда это станет неочевидно.'

export const DAY_SEVEN_PRACTICE_STEPS = [
  'Запиши, что тебе нравится в себе снаружи. Взгляд, руки, улыбка, то, как ты двигаешься.',
  'Рядом — что нравится внутри. Как ты слушаешь, как бережёшь других, как остаёшься собой.',
  'Не отбирай только крупное. Мелкое тоже считается, если оно правда твоё.',
  'Оставь список там, где найдёшь его легко. Перечитай, когда начнёшь в себе сомневаться.',
] as const

export const DAY_SEVEN_CERTIFICATE_LABEL = 'Сертификат'

export const DAY_SEVEN_CERTIFICATE_TITLE = 'Защита от зимы'

export const DAY_SEVEN_CERTIFICATE_NUMBER = '№ 23.12'

export const DAY_SEVEN_CERTIFICATE_ISSUED = 'Выдан той, кого мороз уже застал.'

export const DAY_SEVEN_CERTIFICATE_CLAUSES: readonly CertificateClause[] = [
  { id: 'level', label: 'Уровень защиты', text: '«Даже мороз завидует».' },
  { id: 'term', label: 'Срок', text: 'До первой капели, с правом продления.' },
  { id: 'territory', label: 'Территория', text: 'Улица, транспорт и место у окна.' },
  { id: 'terms', label: 'Особые условия', text: 'Апелляции мороза не принимаются.' },
]

export const DAY_SEVEN_CERTIFICATE_REMEDIES: readonly CertificateRemedy[] = [
  { id: 'hydrogel', name: 'Гидрогелевая маска', text: 'Первый слой. Вода, которую зима не отберёт.' },
  { id: 'mask', name: 'Маска для лица', text: 'Второй слой. Из набора, то есть по всем правилам.' },
  { id: 'balms', name: 'Бальзамы для губ', text: 'Боекомплект на выход и про запас.' },
]

export const DAY_SEVEN_CERTIFICATE_CLOSING = 'Береги себя так же нежно, как ты бережёшь других.'
