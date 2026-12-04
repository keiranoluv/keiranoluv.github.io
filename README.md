# Nguyen Toan’s website

A Hugo site using [PaperMod](https://github.com/adityatelange/hugo-PaperMod).
Use Hugo **0.171.0**, Git and Go. Hugo downloads the theme revision pinned in
`go.mod` and verifies it against `go.sum` on the first build.

```sh
hugo server                       # http://localhost:1313/
hugo server -D                    # include drafts in the preview
hugo --gc --minify                # production site in public/
```

Edit the Home-Info introduction, portrait and social profiles in
`config/_default/params.toml`. The homepage reuses the interests list in
`content/research.md`. Projects and CV are Markdown pages under `content/`.

Posts live in `content/post/` and are listed at `/blog/`. Keep existing slugs
to preserve links under `/p/`. Place article images beside the post’s
`index.md`. Hugo renders LaTeX at build time as KaTeX HTML with accessible
MathML. Math pages load the accompanying CSS and WOFF2 fonts from
`static/vendor/katex-0.18.4/`, sourced from the KaTeX npm release matching
Hugo's renderer.
PaperMod search uses the generated `/index.json`.

In a post’s `index.md` front matter, set `numberSections: true` to number
headings (`##` through `####`) and their table of contents entries. Omit the
flag or set it to `false` for plain headings. Set `showToc: false` to hide the
table of contents independently.

GitHub Actions builds and deploys the production site to Pages on pushes to
`main` or `master`. The workflow can also be run manually.
