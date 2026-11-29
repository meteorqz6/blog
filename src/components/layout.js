import React, { useEffect, useState } from "react"
import { Link } from "gatsby"

import { homePath, languageLabels, otherLanguage, text } from "../i18n"

const themeKey = "meteorqz6-blog-theme"
// gatsby-ssr.js runs this in <head>, so a saved choice is on <html> before the first paint.
// Without it every reload would show the device theme until a choice is made again.
export const savedThemeScript = `try {
  const theme = localStorage.getItem(${JSON.stringify(themeKey)})
  if (theme === "dark" || theme === "light") document.documentElement.dataset.theme = theme
} catch { /* Storage can be unavailable in private browsing. */ }`
const currentTheme = () =>
  document.documentElement.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")

// Follows the device setting until the reader picks a theme, then remembers that choice.
function ThemeToggle({ label }) {
  const [dark, setDark] = useState(null)
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)")
    const sync = () => setDark(currentTheme() === "dark")
    sync()
    media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [])
  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark"
    document.documentElement.dataset.theme = next
    try { localStorage.setItem(themeKey, next) } catch { /* Keep the choice for this page only. */ }
    setDark(next === "dark")
  }
  return <button type="button" className="theme-toggle" aria-label={label} aria-pressed={dark ?? undefined} onClick={toggle}>
    <svg className="icon-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
    <svg className="icon-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
  </button>
}

// alternate is the same page in the other language; without one, the switch leads to that language's post list.
export function Layout({ lang = "ko", alternate, children }) {
  const t = text[lang]
  const other = otherLanguage(lang)
  return <>
    <header className="mast"><nav aria-label={t.menu}>
      <Link to={homePath(lang)} className="brand">meteorqz6 <small>TECH BLOG</small></Link>
      <div className="tools">
        <Link to={alternate ?? homePath(other)} className="lang-switch" lang={other} hrefLang={other}>{languageLabels[other]}</Link>
        <ThemeToggle label={t.darkMode} />
      </div>
    </nav></header>
    <main>{children}</main>
    <footer><Link to={homePath(lang)}>meteorqz6 TECH BLOG</Link><a href="https://github.com/meteorqz6">GitHub ↗</a></footer>
  </>
}

const origin = "https://meteorqz6.github.io"
const url = page => origin + "/blog" + page
const siteName = "meteorqz6 TECH BLOG"
// Shared links to a page without its own image show this one (static/og-image.png).
// Without an og:image, services such as KakaoTalk pick the first picture they find on the page.
const siteImage = { src: url("/og-image.png"), width: 1200, height: 630, alt: siteName }

// image is { src, width, height, alt }; src may be a path on this site.
export function Metadata({ title, description, lang = "ko", path = "/", alternates = {}, type = "website", image = siteImage }) {
  const translations = Object.entries(alternates)
  return <>
    <html lang={lang} /><title>{title}</title><meta name="description" content={description} />
    <link rel="canonical" href={url(path)} /><meta property="og:title" content={title} />
    <meta property="og:description" content={description} /><meta property="og:url" content={url(path)} />
    <meta property="og:type" content={type} /><meta property="og:site_name" content={siteName} />
    <meta property="og:locale" content={lang === "en" ? "en_US" : "ko_KR"} />
    {translations.length > 1 && translations.map(([code, page]) =>
      <link key={code} rel="alternate" hrefLang={code} href={url(page)} />)}
    {translations.length > 1 && alternates.ko && <link rel="alternate" hrefLang="x-default" href={url(alternates.ko)} />}
    <meta property="og:image" content={new URL(image.src, origin).href} />
    <meta property="og:image:width" content={image.width} /><meta property="og:image:height" content={image.height} />
    <meta property="og:image:alt" content={image.alt} /><meta name="twitter:card" content="summary_large_image" />
  </>
}
