// PostHog Cloud EU without cookies or localStorage (persistence: "memory"), so there's nothing to
// consent to. Off unless VUE_APP_POSTHOG_KEY is set at build time. It's a single-page app, so
// pageviews are captured on every vue-router navigation ("history_change"). Pageviews carry the URL,
// so ?utm_source=linkedin&utm_campaign=p1 links show up per post. The SDK is loaded lazily once the
// page is idle, so it stays off the critical path.
//
// Same setup as the shop showcase (simple-shop/showcase/src/site/analytics.ts), and the same PostHog
// project: its dashboard ("cv") and weekly email live in simple-shop/showcase and count only events
// from this site's host.
const key = process.env.VUE_APP_POSTHOG_KEY;
const host = process.env.VUE_APP_POSTHOG_HOST || "https://eu.i.posthog.com";

let client = null;

function whenIdle(fn) {
	if ("requestIdleCallback" in window)
		window.requestIdleCallback(fn, { timeout: 4000 });
	else setTimeout(fn, 2000);
}

export function initAnalytics() {
	if (client || !key || typeof window === "undefined") return;
	client = new Promise((resolve, reject) =>
		whenIdle(() => {
			import(/* webpackChunkName: "posthog" */ "posthog-js")
				.then(({ default: posthog }) => {
					posthog.init(key, {
						api_host: host,
						persistence: "memory",
						person_profiles: "never",
						autocapture: false,
						capture_pageview: "history_change",
						capture_pageleave: true,
						disable_session_recording: true,
						disable_surveys: true
					});
					resolve(posthog);
				})
				.catch(reject);
		})
	);
	client.catch(() => {
		// Analytics must never break the page.
	});
}

/** Events fired before the SDK has loaded wait on the init promise. */
export function track(event, props) {
	if (!client) return;
	client
		.then(posthog => posthog.capture(event, props))
		.catch(() => {
			// Analytics must never break the page.
		});
}

/**
 * Tracks clicks by delegation, so templates only need a data attribute:
 * data-cta="linkedin" on a link fires cta_click { cta: "linkedin" }.
 */
export function startClickTracking() {
	if (typeof document === "undefined") return;
	document.addEventListener(
		"click",
		e => {
			const el =
				e.target && e.target.closest ? e.target.closest("[data-cta]") : null;
			if (el) track("cta_click", { cta: el.getAttribute("data-cta") });
		},
		{ capture: true }
	);
}
