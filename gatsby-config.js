module.exports = {
  pathPrefix: "/blog",
  siteMetadata: {
    title: "meteorqz6 TECH BLOG",
    siteUrl: "https://meteorqz6.github.io/blog",
  },
  plugins: [
    "gatsby-plugin-image",
    "gatsby-plugin-sharp",
    "gatsby-transformer-sharp",
    {
      resolve: "gatsby-source-filesystem",
      options: { name: "blog", path: `${__dirname}/content/blog` },
    },
    {
      resolve: "gatsby-transformer-remark",
      options: {
        plugins: [
          { resolve: "gatsby-remark-images", options: { maxWidth: 832, linkImagesToOriginal: true } },
          "gatsby-remark-prismjs",
        ],
      },
    },
  ],
}
