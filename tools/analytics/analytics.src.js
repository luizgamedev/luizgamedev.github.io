// Cookieless PostHog analytics: page views, link clicks and page speed.
// Built into assets/js/analytics.js, see README.md. Only the event requests
// leave the site; no PostHog code is loaded from elsewhere.
import posthog from 'posthog-js/dist/module.slim.no-external';
import { AnalyticsExtensions } from 'posthog-js/dist/extension-bundles';
import 'posthog-js/dist/web-vitals';

const { key, host } = document.currentScript.dataset;

// Visitors who ask not to be tracked are not counted at all.
const optedOut = navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true;

if (key && !optedOut) {
  posthog.init(key, {
    api_host: host,
    ui_host: host.replace('.i.posthog.com', '.posthog.com'),
    defaults: '2026-08-30',
    extensionClasses: AnalyticsExtensions,

    // No cookies, no browser storage, no visitor profiles.
    cookieless_mode: 'always',
    person_profiles: 'never',

    // Clicks on links only.
    autocapture: {
      dom_event_allowlist: ['click'],
      element_allowlist: ['a'],
    },
    capture_pageview: true,
    capture_pageleave: true,
    // Attribution needs a bigger add-on that isn't bundled. Leaving it on makes
    // PostHog skip web vitals without an error.
    capture_performance: {
      web_vitals: true,
      web_vitals_attribution: false,
      network_timing: false,
    },

    // Everything else stays off, whatever the PostHog project settings say.
    rageclick: false,
    capture_dead_clicks: false,
    capture_heatmaps: false,
    capture_exceptions: false,
    disable_session_recording: true,
    disable_surveys: true,
    disable_external_dependency_loading: true,
    advanced_disable_flags: true,
  });
}
