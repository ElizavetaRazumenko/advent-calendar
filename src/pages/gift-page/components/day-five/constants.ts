import type { PedestalCourse } from './components/pedestal-card/types.ts'

export const DAY_FIVE_LETTER = 'Праздник — это не дата. Это место напротив тебя.'

export const DAY_FIVE_TASK_LABEL = 'Задание дня'

export const DAY_FIVE_TASK_TITLE = 'Новогоднее настроение'

export const DAY_FIVE_TASK_TEXT = 'Десять вопросов про стол, конфету и песни. Отвечай как есть.'

export const DAY_FIVE_TASK_URL = 'https://www.psychologies.ru/tests/test/1403/'

export const DAY_FIVE_TASK_LINK = 'Пройти тест'

export const DAY_FIVE_PEDESTAL_LABEL = 'Праздничный пьедестал'

export const DAY_FIVE_PEDESTAL_TITLE = 'Меню новогодней богини'

export const DAY_FIVE_PEDESTAL_TEXT =
  'Сервировочная тарелка — пьедестал сегодняшнего вечера. На него ставится только самое необходимое.'

export const DAY_FIVE_COURSES: readonly PedestalCourse[] = [
  { id: 'olivier', name: 'Оливье', text: 'Без него год официально не начинается.' },
  { id: 'tangerines', name: 'Мандарины', text: 'Чем больше шкурок, тем длиннее вечер.' },
  { id: 'candies', name: 'Конфеты', text: 'Берутся без спроса. Так принято.' },
  {
    id: 'wishes',
    name: 'Желания, которые обязательно исполнятся',
    text: 'Подаются без срока годности.',
  },
  { id: 'bread', name: 'Хлеб на свече', text: 'Фирменное. Рецепт знаем только мы.' },
]

export const DAY_FIVE_CLOSING =
  'Для меня каждый Новый год связан с тобой. С нашими встречами, когда стол чуть щедрее, чем нужно, мандарины катятся к краю, и никто не спешит вставать. Пусть эта тарелка держит такие вечера и в этом году, и в следующих.'

export const DAY_FIVE_MASK = 'Рядом — маска для лица. После застолья богине тоже можно просто полежать.'
