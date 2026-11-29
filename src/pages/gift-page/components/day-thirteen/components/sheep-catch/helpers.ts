export const wrapSheepPosition = (value: number, count: number): number => {
  const wrapped = value % count
  return wrapped < 0 ? wrapped + count : wrapped
}

export const getSheepLeft = (index: number, position: number, count: number): number => {
  let raw = (index + position) % count

  if (raw < 0) {
    raw += count
  }

  if (raw > count / 2) {
    raw -= count
  }

  return raw
}

export const getCenteredSheepIndex = (position: number, count: number): number => {
  let closestIndex = 0
  let closest = Number.POSITIVE_INFINITY

  for (let index = 0; index < count; index += 1) {
    const left = getSheepLeft(index, position, count)

    if (left > -0.5 && left <= 0.5) {
      return index
    }

    const distance = Math.abs(left)

    if (distance < closest) {
      closest = distance
      closestIndex = index
    }
  }

  return closestIndex
}

export const getCenterShift = (index: number, position: number, count: number): number => {
  return -getSheepLeft(index, position, count)
}

export const getSnappedPosition = (index: number, count: number): number => {
  return wrapSheepPosition(count - index, count)
}
