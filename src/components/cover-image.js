import React from "react"

// Draws a post cover from its gatsbyImageData as a plain <picture> instead of GatsbyImage, which always
// decodes asynchronously behind a placeholder: on every reload the placeholder was painted first and then
// swapped for the picture. A cover that is on screen at load is fetched first and decoded with the frame
// here, so a cached cover is already in the first paint. Covers are decorative: the title says the same.
export function CoverImage({ image, className, onScreen = false }) {
  const { images: { fallback, sources = [] }, width, height } = image
  return <picture className={className ? `cover ${className}` : "cover"}>
    {sources.map(source => <source key={source.type} type={source.type} srcSet={source.srcSet} sizes={fallback.sizes} />)}
    <img src={fallback.src} srcSet={fallback.srcSet} sizes={fallback.sizes} width={width} height={height} alt=""
      loading={onScreen ? "eager" : "lazy"} decoding={onScreen ? "sync" : "async"} fetchpriority={onScreen ? "high" : undefined} />
  </picture>
}
