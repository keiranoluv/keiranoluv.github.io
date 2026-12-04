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
`index.md`. Goldmark passes LaTeX to Hugo for build-time MathML rendering.
PaperMod search uses the generated `/index.json`.

GitHub Actions builds and deploys the production site to Pages on pushes to
`main` or `master`. The workflow can also be run manually.
