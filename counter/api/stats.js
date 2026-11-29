const origin = "https://meteorqz6.github.io"
const viewsKey = "blog:views"
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i

// Runs in Redis as one atomic step. KEYS: views hash, event key. ARGV: slug, "1" when the post is verified.
// Returns nil for a post with no count yet until the caller has checked that it is published.
// The event key lives for a day, so a retried request is not counted twice.
const countView = `
if ARGV[2] ~= "1" and redis.call("HEXISTS", KEYS[1], ARGV[1]) == 0 then return false end
if redis.call("SET", KEYS[2], "1", "NX", "EX", 86400) then redis.call("HINCRBY", KEYS[1], ARGV[1], 1) end
return redis.call("HGETALL", KEYS[1])
`

async function redis(command) {
  const response = await fetch(process.env.KV_REST_API_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.KV_REST_API_TOKEN}` },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(5000),
  })
  const { result, error } = await response.json()
  if (!response.ok || error) throw new Error(error || `Redis responded ${response.status}`)
  return result
}

async function isPublishedPost(slug) {
  const encoded = slug.split("/").map(encodeURIComponent).join("/")
  const result = await fetch(origin + "/blog/page-data" + encoded + "page-data.json", {
    signal: AbortSignal.timeout(5000),
  })
  if (!result.ok) return false
  return (await result.json()).componentChunkName === "component---src-templates-blog-post-js"
}

function toViews(fields) {
  const views = {}
  for (let i = 0; i < fields.length; i += 2) views[fields[i]] = Number(fields[i + 1])
  return views
}

async function record(slug, event) {
  if (!slug) return toViews(await redis(["HGETALL", viewsKey]))
  const count = verified => redis(["EVAL", countView, "2", viewsKey, `blog:event:${event}`, slug, verified ? "1" : "0"])
  let fields = await count(false)
  if (fields === null) {
    if (!(await isPublishedPost(slug))) throw new Error("Unknown post")
    fields = await count(true)
  }
  return toViews(fields)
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
  // A null slug only reads the counts; a post slug also counts one view.
  const { slug = null, event } = req.body || {}
  if (!(slug === null || (typeof slug === "string" && slug.length <= 240 &&
      /^\/(?:[\p{L}\p{N}_-]+\/)+$/u.test(slug) && uuid.test(event)))) {
    return res.status(400).end()
  }
  try {
    return res.json({ views: await record(slug, event) })
  } catch (error) {
    console.error("Blog count failed:", error.name, error.message)
    return res.status(503).end()
  }
}
