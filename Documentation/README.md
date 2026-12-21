# Build the FPC032MRA003 documentation

The documentation uses Docusaurus Classic, the same theme as the EmbeddedBoys website. Use Node.js 22:

```sh
cd Documentation
npm ci
npm start            # Chinese development site
npm run build        # Chinese and English static pages and search index
npm run serve        # Preview the complete build at /Pico_DM_FPC032MRA003/
```

Edit Chinese pages in `docs/` and English translations in `i18n/en/docusaurus-plugin-content-docs/current/`. English routes without a translation display the Chinese source. Keep the existing document slugs and heading IDs when updating a published page, so links to it still work.

On pushes to `main`, GitHub Actions builds once and publishes `build/` to `gh-pages`. Gitee mirrors that branch, and the documentation server only syncs its static files.
