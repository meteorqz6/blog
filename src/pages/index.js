import React from "react"
import { graphql, Link } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import { Count } from "../components/blog-stats"
import { Layout, Metadata } from "../components/layout"

export default function Index({ data }) {
  return <Layout><section className="archive">
    <h1>기술 블로그</h1>
    {data.allMarkdownRemark.nodes.map(({ fields, frontmatter: post }) => {
      const image = getImage(post.cover)
      return <article className="entry" key={fields.slug}>
        <div><div className="post-meta"><time dateTime={post.date}>{post.date}</time><Count slug={fields.slug} /></div><h2><Link to={fields.slug}>{post.title}</Link></h2>
        <p>{post.description}</p></div>
        {image && <Link className="preview" to={fields.slug} aria-label={post.title}><GatsbyImage image={image} alt="" /></Link>}
      </article>
    })}
  </section></Layout>
}
export const Head = () => <Metadata title="meteorqz6의 기술 블로그" description="프론트엔드 개발과 프로젝트 경험을 기록하는 meteorqz6의 기술 블로그입니다." />
export const query = graphql`{
  allMarkdownRemark(sort: {frontmatter: {date: DESC}}) {
    nodes { fields { slug } frontmatter {
      title description date(formatString: "YYYY-MM-DD")
      cover { childImageSharp { gatsbyImageData(width: 560, layout: CONSTRAINED) } }
    } }
  }
}`
