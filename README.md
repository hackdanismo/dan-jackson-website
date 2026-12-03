# Personal Website
This is the personal website for `Dan Jackson` currently hosted on `GitHub pages` and built using: `HTML`, `CSS` and `JavaScript`. `Bun` is used as a tool to bundle the JavaScript and CSS files together and minify to reduce the file size and number of requests.

Website URL: [https://danjackson.com](https://danjackson.com).

## Hosting
The website is hosted on `GitHub pages` here: `https://hackdanismo.github.io/dan-jackson-website/`. When commits or deployments are made to the `main` branch, the website will be redeployed and updated on `GitHub pages`. It is therefore recommended to create a branch and a pull request for any changes before merging into the `main` branch in the repo.

`GitHub` pages provides the SSL certificate to allow the website to use `https`.

## Browser caching
GitHub Pages currently serves assets with `Cache-Control: max-age=600`
(10 minutes, confirmed on the live JavaScript response). GitHub Pages does not
support custom response headers, so adding `_headers`, `.htaccess`, or HTML
cache meta tags will not extend this lifetime.

To resolve Lighthouse's cache lifetime warning, configure a CDN in front of the
custom domain or move to hosting that supports response headers. Before enabling
year-long caching, give CSS, JavaScript, images and fonts content-hashed filenames
and update their references during the build. Serve those versioned assets with
`Cache-Control: public, max-age=31536000, immutable`, and serve HTML with
`Cache-Control: no-cache` so visitors discover new asset URLs on each deployment.
Do not apply immutable caching to the current unversioned asset paths.

The browser scripts use explicit ES modules so Bun can bundle them without
CommonJS compatibility helpers. The Node CSS build script remains CommonJS.

## Domain
The `domain` of `danjackson.com` was purchased from [https://www.lcn.com/](https://www.lcn.com/) on `Tuesday 18th August, 2026` and has been paid for 12-months. The `DNS` was setup inside of the Control Panel within LCN once logged in using the account.

## Indexing
Indexing on `Google` has taken place and this was submitted to the `Google Search Console` using the `dan.j.jackson.contact@gmail.com` email address.

## Development
When making changes to the code, `CSS` and `JavaScript` updates should be minified. The output files will be in the `dist/` directory.

```shell
$ npm run build
```

The CSS build produces `dist/styles/main.css` for the reset, shared layout,
navigation and hero, and inlines it into the generated `critical-css` style
element in `index.html` to avoid a render-blocking stylesheet request. Edit
the source files in `styles/`, then run the build and commit the updated
`index.html` alongside the output files; do not edit the inline CSS directly.
It also produces `dist/styles/deferred.css` for the remaining sections.
The latter loads without blocking rendering, with a normal stylesheet fallback
when JavaScript is disabled. Keep styles needed in the first viewport in
`styles/style.css` and lower-page styles in `styles/deferred.css`.
The build keeps fonts external and rebases their URLs for each destination, so
they can be cached separately and reuse the font preload in `index.html`.
The grid includes only the column classes currently used by the page; add any
new column sizes to `styles/grid.css` when changing the markup.

## Screenshots
Screenshot showing the `Google Search Console`:
<img width="1352" height="725" alt="Google Search Console" src="https://github.com/user-attachments/assets/8cb73ab5-d2a4-435d-ad95-87b69b265d21" />

Screenshot showing the `Search Engine Results Page (SERP)` from Google following the indexing of the site:
<img width="1336" height="687" alt="The Google Search Results page" src="https://github.com/user-attachments/assets/81d2ee38-ff04-4ebb-b9f5-60459da43106" />
