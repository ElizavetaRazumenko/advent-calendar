import type { KitItem } from 'src/types/kit.ts'

export const DAY_FOURTEEN_LETTER =
  'Взятка для местных пушистых гангстеров! Хочу, чтобы именно этот подарок был поводом напомнить тебе о красоте твоей души'

export const DAY_FOURTEEN_PRACTICE_LABEL = 'Задание дня'

export const DAY_FOURTEEN_PRACTICE_TITLE = 'Парк у дома'

export const DAY_FOURTEEN_PRACTICE_TEXT = 'Выйти в парк у дома и дать корм белочкам.'

export const DAY_FOURTEEN_PRACTICE_STEPS = [
  'Возьми корм и выйди в парк у дома.',
  'Найди белок и не гонись за ними — они подойдут сами.',
  'Дай корм и подожди, пока взятку примут.',
] as const

export const DAY_FOURTEEN_KIT_TITLE = 'В этом дне'

export const DAY_FOURTEEN_KIT_ITEMS: readonly KitItem[] = [
  { id: 'food', name: 'Корм для белок', text: 'Несолёные орехи и семечки, валюта местного парка.' },
  { id: 'charm', name: 'Брелок', text: 'Карманное напоминание, которое остаётся после прогулки.' },
]

export const DAY_FOURTEEN_CARD_LABEL = 'Обыкновенная белка'

export const DAY_FOURTEEN_CARD_TITLE = 'Пять фактов'

export const DAY_FOURTEEN_FACTS = [
  'Зиму они не просыпают: реже выходят и живут тем, что спрятали осенью.',
  'За сезон прячут тысячи орехов и помнят большую часть тайников. Забытые прорастают деревьями.',
  'Передние зубы растут всю жизнь, оранжевая эмаль крепче из-за железа. Орех стачивает зуб.',
  'Задние лапки выворачиваются почти на 180 градусов, поэтому по стволу они спускаются головой вниз.',
  'К зиме шубка густеет, на ушах отрастают кисточки. Хвост служит пледом, балансом и флажком.',
] as const
