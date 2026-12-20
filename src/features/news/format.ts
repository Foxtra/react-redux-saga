const MONTHS = [
  'янв',
  'фев',
  'мар',
  'апр',
  'мая',
  'июн',
  'июл',
  'авг',
  'сен',
  'окт',
  'ноя',
  'дек',
]

export function formatNewsDate(unixSeconds: number): string {
  const date = new Date(unixSeconds * 1000)
  const day = date.getDate()
  const month = MONTHS[date.getMonth()]
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${day} ${month} в ${hours}:${minutes}`
}

export function formatCount(value: number): string {
  if (value < 1000) {
    return String(value)
  }
  if (value < 10000) {
    const compact = (value / 1000).toFixed(1).replace(/\.0$/, '')
    return `${compact}K`
  }
  return `${Math.round(value / 1000)}K`
}

export function decodeNewsText(text: string): string {
  const textarea = document.createElement('textarea')
  textarea.innerHTML = text
  return textarea.value.replace(/\[(?:id|club)\d+\|([^\]]+)\]/g, '$1')
}

export function pickLargestUrl(
  sizes: { url: string; width: number }[] | undefined,
): string | null {
  if (!sizes || sizes.length === 0) {
    return null
  }
  return [...sizes].sort((a, b) => b.width - a.width)[0]?.url ?? null
}
