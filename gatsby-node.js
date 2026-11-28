const path = require("node:path")
const { createFilePath } = require("gatsby-source-filesystem")

exports.onCreateNode = ({ node, actions, getNode }) => {
  if (node.internal.type === "MarkdownRemark") {
    actions.createNodeField({ node, name: "slug", value: createFilePath({ node, getNode }) })
  }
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
  const { data, errors } = await graphql(`{ allMarkdownRemark { nodes { id fields { slug } } } }`)
  if (errors) return reporter.panicOnBuild("글 목록을 읽을 수 없습니다.", errors)
  for (const post of data.allMarkdownRemark.nodes) {
    actions.createPage({
      path: post.fields.slug,
      component: path.resolve("./src/templates/blog-post.js"),
      context: { id: post.id },
    })
  }
}
