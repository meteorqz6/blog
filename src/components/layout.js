import React from "react"
import { Link } from "gatsby"

export function Layout({ children }) {
  return <>
    <header className="mast"><nav aria-label="주 메뉴"><Link to="/" className="brand">meteorqz6<span> / </span>기술 블로그</Link><a href="https://meteorqz6.github.io/">포트폴리오 ↗</a></nav></header>
    <main>{children}</main>
    <footer><Link to="/">meteorqz6의 기술 블로그</Link><a href="https://github.com/meteorqz6">GitHub ↗</a></footer>
  </>
}

export function Metadata({ title, description, path = "/", image }) {
  const origin = "https://meteorqz6.github.io"
  const url = origin + "/blog" + path
  return <>
    <html lang="ko" /><title>{title}</title><meta name="description" content={description} />
    <link rel="canonical" href={url} /><meta property="og:title" content={title} />
    <meta property="og:description" content={description} /><meta property="og:url" content={url} />
    {image && <meta property="og:image" content={new URL(image, origin).href} />}
  </>
}
