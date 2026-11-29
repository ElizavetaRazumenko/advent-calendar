import type { KitItem } from './components/kit-card/types.ts'

export const DAY_SIX_LETTER = 'Солнце зимой можно подержать. Лето — съесть.'

export const DAY_SIX_PRACTICE_LABEL = 'Задание дня'

export const DAY_SIX_PRACTICE_TITLE = 'Самый красивый сон'

export const DAY_SIX_PRACTICE_TEXT = 'Четыре шага до ночи. А завтра утром расскажешь, что приснилось.'

export const DAY_SIX_PRACTICE_STEPS = [
  'Зажги свечу, чтобы вечеру стало уютно.',
  'Съешь манго — пусть подсознанию будет сладко.',
  'Выйди с бенгальским огнём и «намагнити» звёзды. Достаточно помахать.',
  'Надень маску и отправляйся ловить сон.',
] as const

export const DAY_SIX_KIT_TITLE = 'Что в этом вечере'

export const DAY_SIX_KIT_ITEMS: readonly KitItem[] = [
  { id: 'candle', name: 'Свеча', text: 'Уют, который зажигается спичкой.' },
  { id: 'mango', name: 'Сушёное манго', text: 'Кусочек лета.' },
  { id: 'sparkler', name: 'Бенгальский огонь', text: 'Маленькое солнце. Зимой его держат в руке.' },
  {
    id: 'mask',
    name: 'Маска для сна',
    text: 'Чтобы ночные перелёты стали удобнее. В прошлый раз она так и не попала в самолёт.',
  },
]
