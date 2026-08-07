export default {
  layout: "layouts/note.njk",
  // The directory is `notes/` but the public URL space is `/note/`, matching
  // the Hugo site so existing links and feed items keep resolving.
  permalink: "/note/{{ page.fileSlug }}/index.html",
  heading: "note",
};
