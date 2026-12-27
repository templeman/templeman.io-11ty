import browserslist from "browserslist";
import { bundle, browserslistToTargets } from "lightningcss";
import rssPlugin from "@11ty/eleventy-plugin-rss";

const cssTargets = browserslistToTargets(browserslist("defaults"));

// Month names for the date filters.
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const pad = (n) => String(n).padStart(2, "0");

export default function (eleventyConfig) {
  // Feed dates (dateToRfc822) render in UTC regardless of the build machine's
  // zone, so local and Netlify builds produce identical feeds.
  eleventyConfig.addPlugin(rssPlugin, { timeZone: "UTC" });

  // Pages without a front matter `date` (colophon, 404, index pages) take the
  // date of their last commit, rather than the file creation time, which is
  // the build time on a fresh Netlify checkout. Front matter dates on notes
  // and projects still win in the data cascade.
  eleventyConfig.addGlobalData("date", "git Last Modified");

  // The CSS entry point imports from css/partials/. Those partials are bundled
  // by LightningCSS, so Eleventy must not also emit them as standalone pages.
  eleventyConfig.ignores.add("src/css/partials/**");

  eleventyConfig.addPassthroughCopy({
    "src/img": "img",
    "src/fonts": "fonts",
    "src/js": "js",
    "src/favicon": "/",
  });

  eleventyConfig.addWatchTarget("src/css/");

  /* ---------------------------------------------------------------- CSS -- */

  eleventyConfig.addTemplateFormats("css");
  eleventyConfig.addExtension("css", {
    outputFileExtension: "css",
    // LightningCSS resolves @import off the filesystem itself, so it reads the
    // entry file rather than the content Eleventy hands us.
    compile: async (_content, inputPath) => {
      const { code } = bundle({
        filename: inputPath,
        minify: true,
        targets: cssTargets,
      });
      return async () => code.toString();
    },
  });

  /* -------------------------------------------------------- collections -- */

  // Notes ordered newest-first on /note/.
  eleventyConfig.addCollection("notes", (api) =>
    api.getFilteredByGlob("src/notes/*.md").sort((a, b) => b.date - a.date),
  );

  // Projects ordered newest-first on /projects/.
  eleventyConfig.addCollection("projects", (api) =>
    api.getFilteredByGlob("src/projects/*.md").sort((a, b) => b.date - a.date),
  );

  // Taxonomy. `tags` in note front matter is real taxonomy, not Eleventy
  // collection membership, so the tag index is built by hand rather than read
  // off collections.
  eleventyConfig.addCollection("tagList", (api) => {
    const byTag = new Map();

    for (const note of api.getFilteredByGlob("src/notes/*.md")) {
      for (const tag of note.data.tags ?? []) {
        if (!byTag.has(tag)) byTag.set(tag, []);
        byTag.get(tag).push(note);
      }
    }

    return [...byTag.entries()]
      .map(([name, notes]) => ({
        name,
        notes: notes.sort((a, b) => b.date - a.date),
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  });

  /* ------------------------------------------------------------ filters -- */

  // Prepare date formats

  // "January 2, 2006"
  eleventyConfig.addFilter("dateLong", (date) => {
    const d = new Date(date);
    return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  });

  // "January 2"
  eleventyConfig.addFilter("dateMonthDay", (date) => {
    const d = new Date(date);
    return `${MONTHS[d.getMonth()]} ${d.getDate()}`;
  });

  // "01.02"
  eleventyConfig.addFilter("dateShort", (date) => {
    const d = new Date(date);
    return `${pad(d.getMonth() + 1)}.${pad(d.getDate())}`;
  });

  eleventyConfig.addFilter("year", (date) => new Date(date).getFullYear());

  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString());

  // A listing page changes whenever an item it lists does, not only when its
  // own template is committed, so its lastmod is the later of the two. Tag
  // pages list their tag's notes; other listing pages name a collection with
  // `sitemapLastmodFrom` in front matter.
  eleventyConfig.addFilter("sitemapLastmod", (item, collections) => {
    const listed =
      item.data.tag?.notes ?? collections[item.data.sitemapLastmodFrom] ?? [];
    const times = [item.date, ...listed.map((entry) => entry.date)];
    return new Date(Math.max(...times)).toISOString();
  });

  // Group by year on the notes list.
  eleventyConfig.addFilter("groupByYear", (posts) => {
    const byYear = new Map();

    for (const post of posts) {
      const year = new Date(post.date).getFullYear();
      if (!byYear.has(year)) byYear.set(year, []);
      byYear.get(year).push(post);
    }

    return [...byYear.entries()]
      .map(([year, posts]) => ({ year, posts }))
      .sort((a, b) => b.year - a.year);
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
