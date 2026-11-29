import React from "react"
import { graphql, Link } from "gatsby"
import { getImage } from "gatsby-plugin-image"
import { CoverImage } from "../components/cover-image"
import { useViewTracking, ViewCount } from "../components/blog-stats"
import { Layout, Metadata } from "../components/layout"
import { homePath, languageLabels, otherLanguage, text } from "../i18n"
import { episodeLabel } from "../series"

// One entry per post: its version in this list's language, or the other language when there is no translation yet.
function entries(nodes, lang) {
  const posts = new Map()
  for (const node of nodes) {
    const versions = posts.get(node.fields.slug) ?? {}
    versions[node.fields.lang] = node
    posts.set(node.fields.slug, versions)
  }
  return [...posts.values()].map(versions => ({
    post: versions[lang] ?? versions[otherLanguage(lang)],
    paths: Object.values(versions).map(version => version.fields.path),
  }))
}

export default function BlogList({ data, pageContext: { lang } }) {
  useViewTracking()
  const t = text[lang]
  return <Layout lang={lang} alternate={homePath(otherLanguage(lang))}><section className="archive">
    {/* The same English heading on both lists, like the site's name; the Korean list marks it so it is read as English. */}
    <h1 lang={lang === "en" ? undefined : "en"}>All posts</h1>
    {entries(data.allMarkdownRemark.nodes, lang).map(({ post: { fields, frontmatter: post }, paths }, index) => {
      const image = getImage(post.cover)
      const postLang = fields.lang === lang ? undefined : fields.lang
      return <article className="entry" key={fields.slug}>
        <div><div className="post-meta"><span className="meta-start"><time dateTime={post.date}>{post.date}</time>
          {post.series && <span className="series-tag">{episodeLabel(post.series, post.seriesOrder, lang)}</span>}
          {postLang && <span className="badge">{languageLabels[postLang]}</span>}</span><ViewCount paths={paths} label={t.views} /></div>
        <h2 lang={postLang}><Link to={fields.path}>{post.title}</Link></h2>
        <p lang={postLang}>{post.description}</p></div>
        {/* Only the first preview is on screen at load. */}
        {image && <div className="preview"><CoverImage image={image} onScreen={index === 0} /></div>}
      </article>
    })}
  </section></Layout>
}
export const Head = ({ pageContext: { lang } }) => <Metadata lang={lang} title="meteorqz6 TECH BLOG"
  description={text[lang].description} path={homePath(lang)} alternates={{ ko: "/", en: "/en/" }} />
export const query = graphql`{
  allMarkdownRemark(sort: {frontmatter: {date: DESC}}) {
    nodes { fields { slug lang path } frontmatter {
      title description date(formatString: "YYYY-MM-DD") series seriesOrder
      cover { childImageSharp { gatsbyImageData(width: 560, layout: CONSTRAINED, placeholder: NONE) } }
    } }
  }
}`
