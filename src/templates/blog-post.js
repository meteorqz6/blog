import React from "react"
import { graphql, Link } from "gatsby"
import { GatsbyImage, getImage, getSrc } from "gatsby-plugin-image"
import { Count } from "../components/blog-stats"
import { Layout, Metadata } from "../components/layout"

export default function BlogPost({ data }) {
  const { html, fields, frontmatter: post } = data.markdownRemark
  const cover = getImage(post.cover)
  return <Layout postSlug={fields.slug}><article className="reading">
    <Link to="/" className="back">← 글 목록</Link>
    <header><h1>{post.title}</h1><div className="post-meta"><time dateTime={post.date}>{post.date}</time><Count slug={fields.slug} /></div>
    <div className="byline"><span>meteorqz6</span>
    {post.source && <a href={post.source}>원문 보기 ↗</a>}</div></header>
    {cover && <GatsbyImage className="hero" image={cover} alt="" />}
    <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    <Link to="/" className="back">← 글 목록</Link>
  </article></Layout>
}
export function Head({ data }) {
  const { fields, frontmatter: post } = data.markdownRemark
  return <Metadata title={post.title + " | meteorqz6"} description={post.description} path={fields.slug} image={getSrc(post.cover)} />
}
export const query = graphql`query Post($id: String!) {
  markdownRemark(id: {eq: $id}) {
    html fields { slug } frontmatter {
      title description source date(formatString: "YYYY-MM-DD")
      cover { childImageSharp { gatsbyImageData(width: 832, layout: CONSTRAINED) } }
    }
  }
}`
