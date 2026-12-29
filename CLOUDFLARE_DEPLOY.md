# Cloudflare Pages

The live blog is [blog.pharaohchirchir.com](https://blog.pharaohchirchir.com/). Its Pages project is data-analyst-blog. Releases use direct uploads to the production branch. GitHub source lives on main and a Git push alone does not deploy the site.

Serve the repository over HTTP locally to test it. The site uses HTML fragments and needs no compilation.

For a release, copy index.html, _headers, _redirects, portrait.webp, data-story.svg and the components, css, js and posts directories into a clean static folder. Keep Git metadata, editor settings, Wrangler caches, documentation and backups outside it.

Check the current deployment and retain a rollback copy. Test the static folder, upload it to Pages, then verify the homepage, article navigation, shared links, mobile menu, portfolio and contact links on the custom domain.
