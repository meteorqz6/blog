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
    }
    type MarkdownRemark implements Node { frontmatter: MarkdownRemarkFrontmatter! }
  `)
}

exports.createPages = async ({ graphql, actions, reporter }) => {
  const { data, errors } = await graphql(`{ allMarkdownRemark { nodes { id fields { slug lang path } } } }`)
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
    actions.createPage({
      path: post.fields.path,
      component: path.resolve("./src/templates/blog-post.js"),
      context: { id: post.id, alternate: translation?.fields.path ?? null },
    })
  }
}
