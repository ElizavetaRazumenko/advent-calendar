import type { KitItem } from 'src/types/kit.ts'

export const DAY_ELEVEN_LETTER =
  'Дом — это место, где сладость уже ждёт. Её оставили для тебя, и она никуда не денется.'

export const DAY_ELEVEN_PRACTICE_LABEL = 'Задание дня'

export const DAY_ELEVEN_PRACTICE_TITLE = 'Один дома'

export const DAY_ELEVEN_PRACTICE_TEXT =
  'Пересмотреть «Один дома» или любой другой новогодний фильм, чтобы поднять себе настроение.'

export const DAY_ELEVEN_PRACTICE_STEPS = [
  'Выбери «Один дома» или другой новогодний фильм.',
  'Устройся потеплее.',
  'Досмотри до конца и оставь это настроение себе.',
] as const

export const DAY_ELEVEN_KIT_TITLE = 'В этом дне'

export const DAY_ELEVEN_KIT_ITEMS: readonly KitItem[] = [
  { id: 'candy-house', name: 'Домик с конфетами', text: 'Маленький дом, в котором поселилась сладость.' },
  { id: 'masks', name: 'Две маски для лица', text: 'Чтобы вечеру было мягко не только на вкус.' },
]

export const DAY_ELEVEN_FACTS_LABEL = 'Один дома'

export const DAY_ELEVEN_FACTS_TITLE = 'Три факта'

export const DAY_ELEVEN_FACTS = [
  'Снимали с февраля по май 1990 года в пригородах Чикаго. Зима почти не дала снега, и сугробы у дома насыпали специально.',
  'Дом Кевина снаружи настоящий: он стоит в Уиннетке, штат Иллинойс. Комнаты собрали в бывшем школьном спортзале — лестницу, кухню и гостиную построили как декорации.',
  'Тарантул на лице Марва был живой. Дэниел Стерн согласился, чтобы паук прошёл по нему прямо в кадре.',
] as const
