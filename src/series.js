// The name readers see for each series. A post names its series by key in its front matter (series: moyeorak),
// so a series can be renamed here without touching its posts.
export const series = {
  moyeorak: { ko: "모여락", en: "Moyeorak" },
  opensource: { ko: "오픈소스", en: "Open Source" },
}

export function seriesName(key, lang) {
  const name = series[key]?.[lang]
  if (!name) throw new Error(`src/series.js에 "${key}" 시리즈의 ${lang} 이름이 없습니다.`)
  return name
}

// ① to ⑳ from seriesOrder; an episode past the twentieth gets a plain number.
export const episodeNumber = order => (order >= 1 && order <= 20 ? String.fromCodePoint(0x245f + order) : `(${order})`)

// "모여락 ①": beside the date in the post list, and before the title in the browser tab and link previews.
export const episodeLabel = (key, order, lang) => `${seriesName(key, lang)} ${episodeNumber(order)}`
