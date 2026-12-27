# luiz-santos.com

Luiz Santos's personal site: a short blog plus a photography portfolio. Jekyll 4.4
with the Moonwalk 0.4.0 theme (gem), always dark, deployed to GitHub Pages by
`.github/workflows/pages.yml` on every push to `master`. Repo:
luizgamedev/luizgamedev.github.io. Domain: luiz-santos.com (was kaze.io; do not
reintroduce kaze.io anywhere).

## Run and check

    bundle install
    bundle exec jekyll serve          # http://localhost:4000
    JEKYLL_ENV=production bundle exec jekyll build

There is no Gemfile.lock yet; the first `bundle install` creates it. Commit it.

## How the site is put together

- Theme overrides live in `_layouts/`, `_includes/` and `_sass/site.scss`. The
  theme gem supplies everything else, so check the gem's files before overriding.
- `_data/home.yml`: top nav and footer links. Footer has only email
  (contact@luiz-santos.com), LinkedIn and the feed, on purpose: Luiz removed
  Instagram, Flickr, Twitter and GitHub links.
- Pixel Dublin header (pixel-art Dublin Bay with the Poolbeg chimneys):
  `_includes/pixel_header.html`, drawn by `assets/js/pixel-header.js`, styled in
  `_sass/site.scss`. Full size on the home page, `compact=true` on other pages.
  Posts and albums use a back arrow instead. The script keeps the moon and
  chimneys below the text, pauses when off screen, and stays still for
  reduced-motion users. Fonts (Press Start 2P, Handjet, IBM Plex Sans/Mono) are
  self-hosted WOFF2 files in `assets/fonts/`, declared in `_sass/fonts.scss`.
- Permalinks match the old Minimal Mistakes site (`/:categories/:title/`,
  `/photograph/<file name>/`) so old links keep working. Don't change them.

## Privacy: no ads, no AI, cookieless analytics only

Luiz wants the site free of Google, ads, invasive tracking and AI scraping. Keep it
that way:

- The one exception, approved by Luiz on 2026-12-27, is cookieless PostHog (EU):
  page views, link clicks and web vitals, with no cookies, browser storage,
  profiles or recordings, and nothing sent for Do Not Track / GPC visitors. Script
  is self-hosted (`assets/js/analytics.js`, built from `tools/analytics/`, see its
  README), key in `_config.yml` under `analytics:`, production builds only.
- No other third-party requests on page load: no ads, other analytics, tag managers,
  Google Fonts, CDNs, iframes or embed scripts. Host fonts, images and scripts in the
  repo. Videos and Flickr albums are plain links (`.video-link`, `.album-link`).
- The Buy Me a Coffee button (`_includes/coffee_button.html`, on posts and the about
  page) is a plain styled link, not their embed script, for the same reason.
- AI blocking: `robots.txt` disallows AI crawlers (search engines are allowed),
  `_includes/head.html` adds `noai, noimageai` and `tdm-reservation` meta tags.
  Moonwalk loads jekyll-llms-output and jekyll-markdown-output itself; they stay
  disabled in `_config.yml` (`llms_output` / `markdown_output: enabled: false`).
- `/terms/` is the privacy page and describes all of this; update it if
  anything changes.
- Check after changes: build with `JEKYLL_ENV=production` and grep `_site` for
  external `src=` / `<link href=` hosts; only luiz-santos.com should appear (the
  PostHog host appears only in the analytics script's `data-host`).

## Writing posts

Luiz brainstorms posts in chat with Claude, then publishes them when ready.

- Drafts go in `_drafts/<slug>.md` (no date in the name; never published).
  Preview with `bundle exec jekyll serve --drafts`. Luiz may edit drafts
  directly, so re-read before changing one.
- Keep drafts uncommitted: the repo is public, so committed drafts are readable
  on GitHub.
- To publish: move to `_posts/YYYY-MM-DD-<slug>.md`, set `date`, check
  `bundle exec jekyll build`, commit and push to `master`, then confirm the
  Pages deploy finished.
- Front matter: `title`, `date`, `categories`, `tags`, `excerpt`. The category
  is part of the URL (`/:categories/:title/`), so use one per post (old posts
  use `Personal`) and never change it after publishing.
- The 8 posts from 2015-2017 are archived in `_archive/`, which Jekyll ignores, so
  their old URLs return 404 (Luiz's choice, 2026-12-27). To bring one back, move it
  to `_posts/`; its URL stays the same.
- Post images go in `assets/images/posts/<slug>/`, resized for the web.
- Playable games in posts: code in `assets/games/<slug>/`, markup in an include
  (`_includes/paddle_duel.html`), docs and tests in `tools/<slug>/`. After changing
  Paddle Duel's rules run `node tools/paddle-duel/test.js`.

## Photo albums

- One Markdown file per album in `_photograph/`. Photos live in
  `assets/photos/<folder>/` (2048 px) with same-named thumbnails (800 px) in
  `assets/photos/<folder>/thumbs/`. Folder = the album's `photo_folder`, or the
  album file name slugified ("2022-05 Barcelona.md" -> `2022-05-barcelona`).
- `_includes/album_photos.html` finds the photos, `photo_gallery.html` renders the
  grid, `assets/js/lightbox.js` is the full-screen viewer (keys, swipe, focus trap).
  Order is file-name order; optional `captions:` map in front matter by file name.
- Albums with local photos show the gallery and hide the old album text. Albums
  without photos show a self-hosted cover (`assets/images/albums/<slug>.jpg`,
  also set as `cover:` and `image:`) and a plain link to the Flickr album.
  Luiz no longer uses Flickr.
- `tools/photo-resizer/` is a macOS AppleScript droplet that resizes photos into
  those folders, strips EXIF/GPS, and creates new album pages. Built with
  `osacompile`. It has not been run on a Mac yet; expect to debug it with Luiz.
  Keep its slug rule in step with Jekyll's `slugify`.
- `tools/` and `CLAUDE.md` are excluded from the Jekyll build.

## Open items

- kaze.io: luiz-santos.com is live on GitHub Pages with HTTPS enforced (cert
  approved 2026-11-16, renews automatically). kaze.io stopped resolving in DNS
  that day; if Luiz keeps the domain, forward it to https://luiz-santos.com.
- The "2019-08 London" album links to the Berlin Flickr album and uses its cover by mistake.
- Barcelona header image has "kaze.io" burned into it.
- Archived posts still link to Luiz's old GitHub projects (github.com/kazenotenshi/...)
  inside the text. Those were left in when the profile links were removed.
