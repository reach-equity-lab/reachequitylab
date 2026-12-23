# REACH Lab website

The static site behind reachequitylab.com. Cloudflare Pages serves this folder as it is, with no build step.

## Pages

- `index.html`: home, with the about text, initiatives, chapter and institution logos, and links to connect
- `research.html`: the two ISES 2026 posters
- `team.html`: leadership and researchers
- `contact.html`: email address and the contact form
- `privacy.html`, `accessibility.html`, `404.html`
- `r.html`: the application response page. It still uses the old stylesheet and scripts in `assets/css`, `assets/js` and `public/`, so leave those until it is retired.

`base.css` and `styles.css` hold the styles, and `main.js` runs the contact form. Images are in `assets/`.

## Kept from the old site

- `functions/api/contact.js` sends contact form mail with settings stored in Cloudflare. The form posts JSON with `name`, `email`, `subject` and `message` to `/api/contact`.
- `functions/api/respond.js` backs `r.html`.
- `_redirects` sends old addresses (/about, /publications, /events, /contact-us, /open-science, /partner, /support) to the closest new page, so links already posted on LinkedIn still work.
- `robots.txt`, `favicon.ico`. `sitemap.xml` lists the new pages.

## Making a change

1. Make a branch, edit, commit and push it.
2. Cloudflare builds a preview at `https://<branch>.reachequitylab.pages.dev/` within a couple of minutes. The contact form works there too.
3. Open a pull request into `main`. Merge it when the preview looks right, and reachequitylab.com updates a minute or two later.

The zone's Browser Cache TTL keeps CSS and JS in browsers for up to four hours. When a change touches `base.css`, `styles.css` or `main.js`, bump the `?v=` date on their links in every page so visitors get the new file.

## Run locally

```
python -m http.server 5500
```

Then open http://localhost:5500. The contact form only sends on Cloudflare; locally it says so instead.
