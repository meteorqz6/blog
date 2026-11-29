import React from "react"
import { Link } from "gatsby"
import { languageLabels, text } from "../i18n"
import { episodeNumber, seriesName } from "../series"

// How many episodes the end of a post lists: this one and two on either side, or the first or last five.
const nearby = 5

// An episode with no version in the page's language yet is shown in its own language, with a badge, as in the post list.
export function EpisodeTitle({ episode, lang }) {
  const other = episode.lang === lang ? undefined : episode.lang
  return <><span lang={other}>{episode.title}</span>{other && <span className="badge">{languageLabels[other]}</span>}</>
}

const arrows = { previous: "M19 12H5M11 6l-6 6 6 6", next: "M5 12h14M13 6l6 6-6 6" }
const Arrow = ({ to }) => <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={arrows[to]} /></svg>

// Above the title: the series this post belongs to. Once there is more than one episode it links to the list at
// the end, so a reader who lands on a later episode from a search can reach the others without scrolling.
export function SeriesLabel({ series, lang }) {
  const t = text[lang]
  const name = seriesName(series.id, lang)
  if (series.episodes.length < 2) return <p className="series-label">{t.series(name)}</p>
  return <p className="series-label"><a href="#series">{t.seriesLink(name)}</a></p>
}

// After the post: the episodes around this one, then the ones just before and after it. The heading leads to
// the series page, which lists every episode. A series with one episode so far has nothing to list.
export function SeriesList({ series, lang, path }) {
  const t = text[lang]
  const { episodes } = series
  if (episodes.length < 2) return null
  const index = episodes.findIndex(episode => episode.path === path)
  const start = Math.max(Math.min(index - Math.floor(nearby / 2), episodes.length - nearby), 0)
  const previous = episodes[index - 1]
  const next = episodes[index + 1]
  return <nav id="series" className="series" aria-labelledby="series-title">
    <div className="series-head">
      <h2 id="series-title"><Link to={series.path}>{t.series(seriesName(series.id, lang))}</Link></h2>
      <span className="series-count">{t.seriesCount(episodes.length)}</span>
    </div>
    <ol>{episodes.slice(start, start + nearby).map(episode => {
      const current = episode.path === path
      return <li key={episode.path} className={current ? "current" : undefined}>
        <span className="series-number">{episode.order}</span>
        {current
          ? <span aria-current="page"><EpisodeTitle episode={episode} lang={lang} /></span>
          : <Link to={episode.path}><EpisodeTitle episode={episode} lang={lang} /></Link>}
        {current && <span className="series-here">{t.thisPost}</span>}
      </li>
    })}</ol>
    <div className="series-pager">
      {previous && <Link to={previous.path} rel="prev" className="previous"><Arrow to="previous" />
        <span><small>{t.previous}</small>{episodeNumber(previous.order)} <EpisodeTitle episode={previous} lang={lang} /></span></Link>}
      {next && <Link to={next.path} rel="next" className="next">
        <span><small>{t.next}</small>{episodeNumber(next.order)} <EpisodeTitle episode={next} lang={lang} /></span><Arrow to="next" /></Link>}
    </div>
  </nav>
}
