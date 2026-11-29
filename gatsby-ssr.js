import React from "react"
import { savedViewsScript } from "./src/components/blog-stats"
import { savedThemeScript } from "./src/components/layout"

export const onRenderBody = ({ pathPrefix, setHeadComponents, setPostBodyComponents }) => {
  const file = name => `${pathPrefix}/${name}`
  setHeadComponents([
    // In <head>, so the page is never painted in the wrong theme.
    <script key="saved-theme" dangerouslySetInnerHTML={{ __html: savedThemeScript }} />,
    // The icons are in static/. Without these links browsers ask for /favicon.ico at the domain root,
    // which belongs to the separate meteorqz6.github.io site.
    <link key="icon" rel="icon" href={file("favicon.ico")} sizes="48x48" />,
    <link key="icon-32" rel="icon" type="image/png" sizes="32x32" href={file("favicon-32x32.png")} />,
    <link key="icon-16" rel="icon" type="image/png" sizes="16x16" href={file("favicon-16x16.png")} />,
    <link key="apple-touch-icon" rel="apple-touch-icon" sizes="180x180" href={file("apple-touch-icon.png")} />,
    <link key="manifest" rel="manifest" href={file("site.webmanifest")} />,
    <meta key="theme-color" name="theme-color" content="#4C5694" />,
  ])
  // Gatsby places this before its own scripts, so the saved counts are in the page before React hydrates it.
  setPostBodyComponents([<script key="saved-views" dangerouslySetInnerHTML={{ __html: savedViewsScript }} />])
}
