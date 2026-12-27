# Analytics

Source for `assets/js/analytics.js`: PostHog, cookieless, with only page views,
link clicks and page speed (web vitals) turned on. The script is served from the
site; only the events go to PostHog's EU servers.

- Settings: `analytics:` in `_config.yml`. An empty `posthog_key` turns it all off.
- It loads only with `JEKYLL_ENV=production`, so local previews aren't counted.
- PostHog must have Settings > Project > Web analytics > "Enable cookieless
  tracking" on, or it discards the events.
- Visitors with Do Not Track or Global Privacy Control on are not counted.

After changing `analytics.src.js` or the `posthog-js` version:

    cd tools/analytics
    npm install
    npm run build

Commit the rebuilt `assets/js/analytics.js`.
