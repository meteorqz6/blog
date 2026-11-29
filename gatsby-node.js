const path = require("node:path")

// content/blog/<post>/index.md is the Korean post at /<post>/; index.en.md beside it is the English one at /en/<post>/.
exports.onCreateNode = ({ node, actions, getNode }) => {
  if (node.internal.type !== "MarkdownRemark") return
  const file = getNode(node.parent)
  const lang = file.name.endsWith(".en") ? "en" : "ko"
  const name = file.name.replace(/\.en$/, "")
  const slug = "/" + [file.relativeDirectory, name === "index" ? "" : name].filter(Boolean).join("/") + "/"
  actions.createNodeField({ node, name: "slug", value: slug })
  actions.createNodeField({ node, name: "lang", value: lang })
  actions.createNodeField({ node, name: "path", value: lang === "en" ? "/en" + slug : slug })
}

exports.createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type MarkdownRemarkFrontmatter {
      cover: File @fileByRelativePath
      source: String
      date: Date! @dateformat
      description: String
      title: String!
      series: String
      seriesOrder: Int
    }
    type MarkdownRemark implements Node { frontmatter: MarkdownRemarkFrontmatter! }
  `)
}

const seriesPath = (series, lang) => (lang === "en" ? "/en" : "") + `/series/${series}/`

// A series' episodes in order, each in the given language, or in the other one when it has no translation yet.
function episodes(posts, series, lang) {
  const bySlug = new Map()
  for (const post of posts) {
    if (post.frontmatter.series !== series) continue
    if (!bySlug.has(post.fields.slug) || post.fields.lang === lang) bySlug.set(post.fields.slug, post)
  }
  return [...bySlug.values()]
    .sort((a, b) => a.frontmatter.seriesOrder - b.frontmatter.seriesOrder)
    .map(({ fields, frontmatter: { title, date, description, seriesOrder } }) =>
      ({ path: fields.path, lang: fields.lang, title, date, description, order: seriesOrder }))
}

exports.createPages = async ({ graphql, actions, reporter }) => {
  const { data, errors } = await graphql(`{ allMarkdownRemark { nodes {
    id fields { slug lang path } frontmatter { title date(formatString: "YYYY-MM-DD") description series seriesOrder }
  } } }`)
  if (errors) return reporter.panicOnBuild("글 목록을 읽을 수 없습니다.", errors)
  const posts = data.allMarkdownRemark.nodes
  for (const lang of ["ko", "en"]) {
    actions.createPage({
      path: lang === "en" ? "/en/" : "/",
      component: path.resolve("./src/templates/blog-list.js"),
      context: { lang },
    })
  }
  for (const post of posts) {
    const translation = posts.find(other => other.fields.slug === post.fields.slug && other.fields.lang !== post.fields.lang)
    const { series, seriesOrder } = post.frontmatter
    if (series && !seriesOrder) reporter.panicOnBuild(`${post.fields.path}: series를 쓰는 글에는 seriesOrder도 적어야 합니다.`)
    if (translation && post.fields.lang === "ko"
      && (translation.frontmatter.series !== series || translation.frontmatter.seriesOrder !== seriesOrder)) {
      reporter.warn(`${post.fields.slug}: 한국어판과 영어판의 series, seriesOrder가 다릅니다.`)
    }
    actions.createPage({
      path: post.fields.path,
      component: path.resolve("./src/templates/blog-post.js"),
      context: {
        id: post.id,
        alternate: translation?.fields.path ?? null,
        series: series ? { id: series, path: seriesPath(series, post.fields.lang), episodes: episodes(posts, series, post.fields.lang) } : null,
      },
    })
  }
  // Every series gets a page in both languages listing all its episodes, which the list at the end of a post links to.
  for (const series of new Set(posts.map(post => post.frontmatter.series).filter(Boolean))) {
    for (const lang of ["ko", "en"]) {
      actions.createPage({
        path: seriesPath(series, lang),
        component: path.resolve("./src/templates/series.js"),
        context: {
          lang,
          alternate: seriesPath(series, lang === "en" ? "ko" : "en"),
          series: { id: series, path: seriesPath(series, lang), episodes: episodes(posts, series, lang) },
        },
      })
    }
  }
}
