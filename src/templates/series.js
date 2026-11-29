import React from "react"
import { Link } from "gatsby"
import { useViewTracking } from "../components/blog-stats"
import { Layout, Metadata } from "../components/layout"
import { EpisodeTitle } from "../components/series-nav"
import { homePath, otherLanguage, text } from "../i18n"
import { seriesName } from "../series"

// Every episode of one series in order, with its date and summary. The list at the end of each post links here.
export default function Series({ pageContext: { lang, alternate, series } }) {
  useViewTracking()
  const t = text[lang]
  return <Layout lang={lang} alternate={alternate}><article className="reading series-page">
    <Link to={homePath(lang)} className="back">{t.back}</Link>
    <header><h1>{t.series(seriesName(series.id, lang))}</h1>
      <div className="post-meta">{t.seriesCount(series.episodes.length)}</div></header>
    <ol>{series.episodes.map(episode => <li key={episode.path}>
      <span className="series-number">{episode.order}</span>
      <div>
        <h2><Link to={episode.path}><EpisodeTitle episode={episode} lang={lang} /></Link></h2>
        <time dateTime={episode.date}>{episode.date}</time>
        {episode.description && <p lang={episode.lang === lang ? undefined : episode.lang}>{episode.description}</p>}
      </div>
    </li>)}</ol>
  </article></Layout>
}
export function Head({ pageContext: { lang, alternate, series } }) {
  const t = text[lang]
  const name = seriesName(series.id, lang)
  return <Metadata lang={lang} title={t.series(name) + " | meteorqz6"} description={t.seriesDescription(name)}
    path={series.path} alternates={{ [lang]: series.path, [otherLanguage(lang)]: alternate }} />
}
