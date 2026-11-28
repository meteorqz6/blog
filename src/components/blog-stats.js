import React, { createContext, useContext, useEffect, useRef, useState } from "react"

const api = "https://meteorqz6-blog-stats.vercel.app/api/stats"
const Stats = createContext(null)
const formatter = new Intl.NumberFormat("ko-KR")
const koreaDay = () => new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10)
let memoryVisitor

function visitorFor(day) {
  const key = "meteorqz6-blog-daily-visitor"
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (saved?.day === day && saved.id) return saved.id
  } catch { /* Storage can be unavailable in private browsing. */ }
  if (memoryVisitor?.day !== day) memoryVisitor = { day, id: crypto.randomUUID() }
  try { localStorage.setItem(key, JSON.stringify(memoryVisitor)) } catch { /* Use this tab's ID. */ }
  return memoryVisitor.id
}

async function collect(slug, day, event) {
  const visitor = navigator.locks
    ? await navigator.locks.request("meteorqz6-blog-visitor", () => visitorFor(day))
    : visitorFor(day)
  const body = JSON.stringify({ slug, visitor, event })
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(api, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body, credentials: "omit", referrerPolicy: "no-referrer", keepalive: true,
        signal: AbortSignal.timeout(12000),
      })
      if (!response.ok) throw new Error("Statistics unavailable")
      return await response.json()
    } catch (error) {
      if (attempt) throw error
      await new Promise(resolve => setTimeout(resolve, 700))
    }
  }
}

export function StatsProvider({ slug = null, children }) {
  const [stats, setStats] = useState(null)
  const navigation = useRef(null)
  useEffect(() => {
    let active = true
    let timer
    let countedDay
    setStats(null)
    function sync() {
      const day = koreaDay()
      if (document.visibilityState !== "visible" || countedDay === day) return
      const viewedSlug = countedDay ? null : slug
      countedDay = day
      if (navigation.current?.slug !== slug || navigation.current?.day !== day) {
        navigation.current = { slug, day, event: crypto.randomUUID() }
      }
      collect(viewedSlug, day, navigation.current.event)
        .then(data => { if (active && countedDay === day) setStats(data) })
        .catch(() => { if (active && countedDay === day) setStats({ unavailable: true }) })
      clearTimeout(timer)
      timer = setTimeout(sync, Date.parse(day + "T00:00:00+09:00") + 86400000 - Date.now() + 100)
    }
    sync()
    document.addEventListener("visibilitychange", sync)
    return () => {
      active = false
      clearTimeout(timer)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [slug])
  return <Stats.Provider value={stats}>{children}</Stats.Provider>
}

export function Count({ slug }) {
  const stats = useContext(Stats)
  const label = slug ? "조회" : "오늘 방문자"
  const count = stats && !stats.unavailable ? (slug ? stats.views[slug] ?? 0 : stats.visitors) : null
  return <span className="stat">{label} {count === null
    ? (stats?.unavailable ? "확인 불가" : "…")
    : formatter.format(count) + (slug ? "회" : "명")}</span>
}
