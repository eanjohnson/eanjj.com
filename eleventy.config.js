const production = process.env.ELEVENTY_ENV === "production";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // Posts with `draft: true` show up in `pnpm dev` and are left out of `pnpm build`.
  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft && production) return false;
  });

  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/blog/posts/*.md").sort((a, b) => b.date - a.date)
  );

  // One file per belief in src/beliefs/. They only feed the /beliefs/ page (no page of their own;
  // see src/beliefs/beliefs.11tydata.js). Lowest `order` first, then by title.
  eleventyConfig.addCollection("beliefs", (api) =>
    api.getFilteredByGlob("src/beliefs/*.md").sort(
      (a, b) =>
        (a.data.order ?? 100) - (b.data.order ?? 100) ||
        String(a.data.title).localeCompare(String(b.data.title))
    )
  );

  eleventyConfig.addFilter("longDate", (d) =>
    new Date(d).toLocaleDateString("en-US", {
      year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
    })
  );
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
