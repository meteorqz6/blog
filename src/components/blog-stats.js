import React, { useEffect, useRef, useSyncExternalStore } from "react"

const api = "https://meteorqz6-blog-stats.vercel.app/api/stats"
const storageKey = "meteorqz6-blog-views"
const savedGlobal = "__blogViews"
const locale = "ko-KR"
const formatter = new Intl.NumberFormat(locale)
const listeners = new Set()
// Kept outside components so counts survive page changes and show instantly. On a full page load
// it starts from the counts savedViewsScript already wrote into the HTML, so hydration matches it.
let views = typeof window === "undefined" ? null : window[savedGlobal] ?? null
let requested = 0
let applied = 0

// gatsby-ssr.js runs this before React loads. It writes the counts saved on the last visit into the
// server-rendered page, so they are there from the first paint instead of appearing after hydration.
// It must produce the same markup ViewCount renders for those counts.
export const savedViewsScript = `try {
  const saved = JSON.parse(localStorage.getItem(${JSON.stringify(storageKey)}))
  if (saved && typeof saved === "object") {
    const formatter = new Intl.NumberFormat(${JSON.stringify(locale)})
    for (const view of document.querySelectorAll(".views[data-paths]")) {
      const count = view.dataset.paths.split(" ").reduce((sum, path) => sum + (saved[path] ?? 0), 0)
      view.querySelector(".count").textContent = formatter.format(count)
      view.dataset.ready = "true"
      view.setAttribute("aria-hidden", "false")
    }
    window.${savedGlobal} = saved
  }
} catch { /* Storage can be unavailable in private browsing. */ }`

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

// Adds up the counts of every language version of a post.
export function ViewCount({ paths, label }) {
  const read = () => views && paths.reduce((sum, path) => sum + (views[path] ?? 0), 0)
  // Hydration reads the same counts: on the server they are null, in the browser they are the ones
  // savedViewsScript already put in the HTML.
  const count = useSyncExternalStore(subscribe, read, read)
  const ready = count !== null
  return <span className="views" data-paths={paths.join(" ")} data-ready={ready} aria-hidden={!ready}>
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5ZM12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
    </svg>
    <span className="sr-only">{label} </span><span className="count">{ready ? formatter.format(count) : ""}</span>
  </span>
}
