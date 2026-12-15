// Serves this game at its home on the main site, bgameworld.com/play/letterezy/.
//
// bgameworld.com's own Worker hands every /play/letterezy/... request to this
// Worker (a service binding), path unchanged. The game is built for that
// address (vite base / relative paths), so here the prefix is removed before
// the file is looked up.
//
// The old address, letterezy.bgameworld.com, keeps working. With MOVED = "yes" (wrangler.jsonc)
// it sends people to the new address with a permanent (301) redirect, so links,
// bookmarks and search results carry over. One file is never redirected:
// __bgw-handover.html, which bgameworld.com loads once in a hidden frame to
// copy progress that was only saved in this browser on the old address.
const SLUG = "letterezy";
const OLD_HOST = "letterezy.bgameworld.com";
const PREFIX = "/play/" + SLUG;
// Cloudflare serves the file at /__bgw-handover (and redirects the .html address there).
const HANDOVER = ["/__bgw-handover", "/__bgw-handover.html"];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === OLD_HOST) {
      if (env.MOVED === "yes" && !HANDOVER.includes(url.pathname)) {
        const rest = url.pathname.startsWith(PREFIX + "/") ? url.pathname.slice(PREFIX.length) : url.pathname;
        return Response.redirect("https://bgameworld.com" + PREFIX + rest + url.search, 301);
      }
      if (HANDOVER.includes(url.pathname)) return env.ASSETS.fetch(request);
    }

    if (url.pathname === PREFIX) return Response.redirect(url.origin + PREFIX + "/" + url.search, 301);
    if (url.pathname.startsWith(PREFIX + "/")) {
      url.pathname = url.pathname.slice(PREFIX.length);
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
};
