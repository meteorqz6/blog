import React from "react"
import { graphql, Link } from "gatsby"
import { getImage, getSrc } from "gatsby-plugin-image"
import { CoverImage } from "../components/cover-image"
import { useViewTracking, ViewCount } from "../components/blog-stats"
import { Layout, Metadata } from "../components/layout"
import { homePath, otherLanguage, text } from "../i18n"

export default function BlogPost({ data, pageContext: { alternate } }) {
  const { html, fields, frontmatter: post } = data.markdownRemark
  const t = text[fields.lang]
  const cover = getImage(post.cover)
  useViewTracking(fields.path)
  return <Layout lang={fields.lang} alternate={alternate}><article className="reading">
    <Link to={homePath(fields.lang)} className="back">{t.back}</Link>
    <header><h1>{post.title}</h1><div className="post-meta"><time dateTime={post.date}>{post.date}</time>
      <ViewCount paths={[fields.path, alternate].filter(Boolean)} label={t.views} /></div></header>
    {cover && <CoverImage className="hero" image={cover} onScreen />}
    <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    <Link to={homePath(fields.lang)} className="back">{t.back}</Link>
  </article></Layout>
}
export function Head({ data, pageContext: { alternate } }) {
  const { fields, frontmatter: post } = data.markdownRemark
  const alternates = alternate ? { [fields.lang]: fields.path, [otherLanguage(fields.lang)]: alternate } : {}
  const cover = getImage(post.cover)
  // A post without a cover shares the site image.
  const image = cover ? { src: getSrc(post.cover), width: cover.width, height: cover.height, alt: post.title } : undefined
  return <Metadata lang={fields.lang} title={post.title + " | meteorqz6"} description={post.description}
    path={fields.path} alternates={alternates} type="article" image={image} />
}
// The cover's widths go up to twice its 832px width for high-density screens. When the original is smaller
// than that, gatsby-plugin-image drops 1664 and uses the original width instead, so nothing is upscaled.
export const query = graphql`query Post($id: String!) {
  markdownRemark(id: {eq: $id}) {
    html fields { lang path } frontmatter {
      title description date(formatString: "YYYY-MM-DD")
      cover { childImageSharp { gatsbyImageData(width: 832, layout: CONSTRAINED, placeholder: NONE, breakpoints: [208, 416, 832, 1664]) } }
    }
  }
}`
