# Turiya Joshi, academic portfolio

A simpler version of my portfolio, written for people reviewing applications to master's programmes.
Each project opens with its research question, then a short summary, the evidence, the design and the limits.

```
index.html, work/*/index.html   the pages (generated, don't edit by hand)
site/content.mjs                every word on the site
site/build.mjs                  turns the content into pages
css/site.css                    all styles
assets/                         images, videos and the CV
```

To change something, edit `site/content.mjs`, then run `node site/build.mjs`.
To preview, run `python3 -m http.server 4180` and open http://localhost:4180.

The first commit is a full copy of the [main portfolio](https://github.com/Turiya11/Portfolio).
