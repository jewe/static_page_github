const path = require("path");
const Image = require("@11ty/eleventy-img");

/**
 * Nunjucks async shortcode:
 * {% image "assets/portfolio/project.jpg", "Alt text", "(min-width: 768px) 50vw, 100vw", "rounded-xl" %}
 */
async function imageShortcode(
  src,
  alt,
  sizes = "100vw",
  className = "",
  widths = [320, 640, 960, 1280],
  formats = ["avif", "webp", "jpeg"]
) {
  if (!src) return "";
  if (!alt) {
    throw new Error(`Missing \"alt\" on image from: ${src}`);
  }

  const isRemote = /^https?:\/\//i.test(src);
  const input = isRemote ? src : path.join("src", src.replace(/^\/+/, ""));

  try {
    const metadata = await Image(input, {
      widths,
      formats,
      urlPath: "/assets/images/",
      outputDir: path.join("_site", "assets", "images"),
      filenameFormat: function (id, src, width, format) {
        const ext = path.extname(src);
        const name = path.basename(src, ext);
        return `${name}-${width}w.${format}`;
      }
    });

    const imageAttributes = {
      alt,
      sizes,
      class: className,
      loading: "lazy",
      decoding: "async"
    };

    return Image.generateHTML(metadata, imageAttributes);
  } catch (err) {
    // Keep the site build resilient even if a remote image fetch fails.
    // (This is useful early on; replace placeholders with local images later.)
    console.warn(`[imageShortcode] Failed to process image: ${src}`);
    console.warn(err);
    return `<img src="${src}" alt="${alt}" class="${className}" loading="lazy" decoding="async">`;
  }
}

module.exports = function (eleventyConfig) {
  eleventyConfig.addNunjucksAsyncShortcode("image", imageShortcode);
  eleventyConfig.addFilter("urlencode", (value) => encodeURIComponent(value));

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy("src/CNAME");

  // Helps the dev server reload when Tailwind source changes.
  eleventyConfig.addWatchTarget("./src/styles.css");

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    markdownTemplateEngine: "njk"
  };
};
