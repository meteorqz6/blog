import React, { useEffect, useRef, useSyncExternalStore } from "react"

const api = "https://meteorqz6-blog-stats.vercel.app/api/stats"
const storageKey = "meteorqz6-blog-views"
const formatter = new Intl.NumberFormat("ko-KR")
const listeners = new Set()
// Kept outside components so counts survive page changes and show instantly.
let views = null
let requested = 0
let applied = 0

function publish(next) {
  views = next
  listeners.forEach(listener => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

async function collect(slug, event) {
  const body = JSON.stringify(slug ? { slug, event } : { slug: null })
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(api, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body, credentials: "omit", referrerPolicy: "no-referrer", keepalive: true,
        signal: AbortSignal.timeout(12000),
      })
      if (!response.ok) throw new Error("Statistics unavailable")
      return (await response.json()).views
    } catch (error) {
      if (attempt) throw error
      await new Promise(resolve => setTimeout(resolve, 700))
    }
  }
}

// Counts a view when slug is given, otherwise only refreshes the counts.
export function useViewTracking(slug = null) {
  const view = useRef(null)
  useEffect(() => {
    if (!views) {
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey))
        if (saved && typeof saved === "object") publish(saved)
      } catch { /* Storage can be unavailable in private browsing. */ }
    }
    // Reuse the event ID when the effect reruns so the server ignores the duplicate.
    if (view.current?.slug !== slug) view.current = { slug, event: crypto.randomUUID() }
    const order = ++requested
    collect(slug, view.current.event).then(next => {
      if (order < applied) return
      applied = order
      publish(next)
      try { localStorage.setItem(storageKey, JSON.stringify(next)) } catch { /* Keep this tab's copy. */ }
    }).catch(() => { /* Leave the last known counts in place. */ })
  }, [slug])
}

export function ViewCount({ slug }) {
  const count = useSyncExternalStore(subscribe, () => views && (views[slug] ?? 0), () => null)
  return <span className="views" data-ready={count !== null} aria-hidden={count === null}>
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5ZM12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
    </svg>
    <span className="sr-only">조회수 </span>{count === null ? "" : formatter.format(count)}
  </span>
}
