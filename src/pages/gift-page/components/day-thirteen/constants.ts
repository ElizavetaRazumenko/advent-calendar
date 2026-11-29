import type { SheepFortune } from './components/sheep-catch/types.ts'

export const DAY_THIRTEEN_LETTER =
  'Официальный символ года и ликер для храбрости. Помни, что нужно употреблять, соединив!'

export const DAY_THIRTEEN_TASK_LABEL = 'Задание дня'

export const DAY_THIRTEEN_TASK_TITLE = 'Поймай овечку'

export const DAY_THIRTEEN_TASK_TEXT =
  'Нажми, пока стадо несётся, и прочитай предсказание той, что остановилась.'

export const DAY_THIRTEEN_CATCH_LABEL = 'Нажми, чтобы поймать'

export const DAY_THIRTEEN_FORTUNES: readonly SheepFortune[] = [
  { id: 'soft', text: 'Год будет мягким. Шерсть не врёт.' },
  { id: 'courage', text: 'Храбрость найдётся на дне рюмки. Проверь.' },
  { id: 'noticed', text: 'Тебя заметят, даже если спрячешься в стаде.' },
  { id: 'sweet', text: 'Сладкое сбудется первым. Остальное подождёт.' },
  { id: 'toast', text: 'Один тост открывает дверь, которую ты обходила.' },
  { id: 'pact', text: 'Коза запомнит тебя. Овца тоже. Они в сговоре.' },
]

export const DAY_THIRTEEN_RULES_LABEL = 'Год Красной Огненной Козы'

export const DAY_THIRTEEN_RULES_TITLE = 'Как её встретить'

export const DAY_THIRTEEN_RULES = [
  'Встретить в красном, бордовом или с одной огненной деталью. Сплошной чёрный коза не любит.',
  'До праздника убрать дом. В сам день веник не брать: свежую удачу не выметают.',
  'На стол — зелень, овощи, сыр и мандарины. Баранину в эту ночь лучше не ставить.',
  'Рыбу подают целиком и не доедают — так оставляют изобилие на год.',
  'Без ссор и битой посуды. Коза — мирный знак.',
  'Поставить фигурку козы или овцы на видное место. Шоколадная тоже считается.',
] as const

export const DAY_THIRTEEN_RULES_NOTE =
  'Коза и овца в этом году — одно животное. Хозяйка не обидится, если назвать её овечкой.'
