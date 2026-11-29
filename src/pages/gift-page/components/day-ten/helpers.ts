const holidayPhotoModules = import.meta.glob<string>('../../../../assets/holidays/*.jpeg', {
  eager: true,
  import: 'default',
})

const readPhotoOrder = (path: string): number => {
  const match = path.match(/(\d+)\.jpeg$/)

  return match ? Number(match[1]) : 0
}

const holidayPhotos = Object.entries(holidayPhotoModules)
  .sort(([left], [right]) => readPhotoOrder(left) - readPhotoOrder(right))
  .map(([, src]) => src)

export const getHolidayPhotos = (): readonly string[] => holidayPhotos
