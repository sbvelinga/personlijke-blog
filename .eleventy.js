import pluginRss from "@11ty/eleventy-plugin-rss";
import pluginSyntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import eleventyNavigationPlugin from "@11ty/eleventy-navigation";
import markdownIt from "markdown-it";
import markdownItFootnote from "markdown-it-footnote";
import markdownItAttrs from "markdown-it-attrs";
import markdownItAnchor from "markdown-it-anchor";
import markdownItDeflist from "markdown-it-deflist";
import markdownItContainer from "markdown-it-container";
import { full as emoji } from "markdown-it-emoji";

export default function (eleventyConfig) {
  // Copy the `assets` directory to the output
  eleventyConfig.addPassthroughCopy("assets");

  // Add Eleventy plugins
  eleventyConfig.addPlugin(pluginRss);
  eleventyConfig.addPlugin(pluginSyntaxHighlight);
  eleventyConfig.addPlugin(eleventyNavigationPlugin);

  // Set base markdown-it library (per 11ty docs)
  eleventyConfig.setLibrary("md", markdownIt({
    html: true,
    linkify: true,
    typographer: true,
  }));

  // Add plugins using amendLibrary (recommended)
  eleventyConfig.amendLibrary("md", (mdLib) => {
    mdLib.use(markdownItFootnote)
      .use(markdownItAttrs)
      .use(markdownItAnchor, {
        permalink: markdownItAnchor.permalink.linkInsideHeader({
          symbol: "#",
          placement: "before",
        }),
      })
      .use(markdownItDeflist)
      .use(markdownItContainer)
      .use(emoji);
  });

  // YouTube shortcode
  eleventyConfig.addShortcode("youtube", function (id) {
    return `<iframe width="560" height="315" src="https://www.youtube.com/embed/${id}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  });

  // Configure posts collection with draft filtering
  eleventyConfig.addCollection("posts", function (collection) {
    return collection.getFilteredByGlob("blog/*.md").filter((item) => {
      return !item.data.draft;
    });
  });

  // Date filter for readable dates
  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return new Date(dateObj).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  });

  // Return your Object options:
  return {
    dir: {
      input: ".",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    markdownTemplateEngine: "liquid",
    htmlTemplateEngine: "liquid",
    dataTemplateEngine: "liquid",
  };
};
