import React from "react"
import { graphql, Link } from "gatsby"
import { getImage, getSrc } from "gatsby-plugin-image"
import { CoverImage } from "../components/cover-image"
import { useViewTracking, ViewCount } from "../components/blog-stats"
import { Layout, Metadata } from "../components/layout"
import { SeriesLabel, SeriesList } from "../components/series-nav"
import { homePath, otherLanguage, text } from "../i18n"
import { episodeLabel } from "../series"

export default function BlogPost({ data, pageContext: { alternate, series } }) {
  const { html, fields, frontmatter: post } = data.markdownRemark
  const t = text[fields.lang]
  const cover = getImage(post.cover)
  useViewTracking(fields.path)
  return <Layout lang={fields.lang} alternate={alternate}><article className="reading">
    <Link to={homePath(fields.lang)} className="back">{t.back}</Link>
    <header>{series && <SeriesLabel series={series} lang={fields.lang} />}
      <h1>{post.title}</h1><div className="post-meta"><time dateTime={post.date}>{post.date}</time>
      <ViewCount paths={[fields.path, alternate].filter(Boolean)} label={t.views} /></div></header>
    {cover && <CoverImage className="hero" image={cover} onScreen />}
    <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    {series && <SeriesList series={series} lang={fields.lang} path={fields.path} />}
  </article></Layout>
}
export function Head({ data, pageContext: { alternate } }) {
  const { fields, frontmatter: post } = data.markdownRemark
  const alternates = alternate ? { [fields.lang]: fields.path, [otherLanguage(fields.lang)]: alternate } : {}
  const cover = getImage(post.cover)
  // A post without a cover shares the site image.
  const image = cover ? { src: getSrc(post.cover), width: cover.width, height: cover.height, alt: post.title } : undefined
  // Titles leave out the series, so a shared link gets it back here: "[모여락 ①] DND 14기 프론트엔드 회고".
  const title = post.series ? `[${episodeLabel(post.series, post.seriesOrder, fields.lang)}] ${post.title}` : post.title
  return <Metadata lang={fields.lang} title={title + " | meteorqz6"} description={post.description}
    path={fields.path} alternates={alternates} type="article" image={image} />
}
// The cover's widths go up to twice its 832px width for high-density screens. When the original is smaller
// than that, gatsby-plugin-image drops 1664 and uses the original width instead, so nothing is upscaled.
export const query = graphql`query Post($id: String!) {
  markdownRemark(id: {eq: $id}) {
    html fields { lang path } frontmatter {
      title description date(formatString: "YYYY-MM-DD") series seriesOrder
      cover { childImageSharp { gatsbyImageData(width: 832, layout: CONSTRAINED, placeholder: NONE, breakpoints: [208, 416, 832, 1664]) } }
    }
  }
}`
