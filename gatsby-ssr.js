import React from "react"
import { savedViewsScript } from "./src/components/blog-stats"
import { savedThemeScript } from "./src/components/layout"

export const onRenderBody = ({ setHeadComponents, setPostBodyComponents }) => {
  // In <head>, so the page is never painted in the wrong theme.
  setHeadComponents([<script key="saved-theme" dangerouslySetInnerHTML={{ __html: savedThemeScript }} />])
  // Gatsby places this before its own scripts, so the saved counts are in the page before React hydrates it.
  setPostBodyComponents([<script key="saved-views" dangerouslySetInnerHTML={{ __html: savedViewsScript }} />])
}
