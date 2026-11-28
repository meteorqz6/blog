import { get, put, BlobPreconditionFailedError } from "@vercel/blob"

const origin = "https://meteorqz6.github.io"
const key = "blog/stats.json"
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i
const koreaDay = () => new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10)

async function isPublishedPost(slug) {
  const encoded = slug.split("/").map(encodeURIComponent).join("/")
  const result = await fetch(origin + "/blog/page-data" + encoded + "page-data.json", {
    signal: AbortSignal.timeout(5000),
  })
  if (!result.ok) return false
  return (await result.json()).componentChunkName === "component---src-templates-blog-post-js"
}

async function record({ visitor, event, slug }) {
  for (let attempt = 0; attempt < 6; attempt++) {
    const existing = await get(key, { access: "private", useCache: false })
    const state = existing ? await new Response(existing.stream).json() : { views: {} }
    const day = koreaDay()
    if (state.day !== day) Object.assign(state, { day, visitors: [], events: [] })
    const newVisitor = !state.visitors.includes(visitor)
    const newView = slug && !state.events.includes(event)
    if (newView && !Object.hasOwn(state.views, slug) && !(await isPublishedPost(slug))) {
      throw new Error("Unknown post")
    }
    if (newVisitor) state.visitors.push(visitor)
    if (newView) {
      state.events.push(event)
      state.views[slug] = (state.views[slug] ?? 0) + 1
    }
    if (newVisitor || newView) {
      try {
        await put(key, JSON.stringify(state), {
          access: "private", addRandomSuffix: false, contentType: "application/json",
          allowOverwrite: Boolean(existing), ifMatch: existing?.blob.etag,
        })
      } catch (error) {
        if (!(error instanceof BlobPreconditionFailedError) && !/already exists/i.test(error.message)) throw error
        await new Promise(resolve => setTimeout(resolve, 50 * (attempt + 1) + Math.random() * 100))
        continue
      }
    }
    return { day, visitors: state.visitors.length, views: state.views }
  }
  throw new Error("Concurrent update timeout")
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store")
  if (req.headers.origin !== origin) return res.status(403).end()
  res.setHeader("Access-Control-Allow-Origin", origin)
  res.setHeader("Vary", "Origin")
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "POST")
    res.setHeader("Access-Control-Allow-Headers", "Content-Type")
    res.setHeader("Access-Control-Max-Age", "86400")
    return res.status(204).end()
  }
  if (req.method !== "POST") return res.status(405).end()
  const { visitor, event, slug } = req.body || {}
  if (!uuid.test(visitor) || !uuid.test(event) ||
      !(slug === null || (typeof slug === "string" && slug.length <= 240 && /^\/(?:[\p{L}\p{N}_-]+\/)+$/u.test(slug)))) {
    return res.status(400).end()
  }
  try {
    return res.json(await record({ visitor, event, slug }))
  } catch (error) {
    console.error("Blog count failed:", error.name, error.message)
    return res.status(503).end()
  }
}
