# longdevs.pl

## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Run your unit tests
```
npm run test:unit
```

### Run your end-to-end tests
```
npm run test:e2e
```

### Lints and fixes files
```
npm run lint
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).

### Node 17+
This is a webpack 4 toolchain. On newer Node versions:

- builds need `NODE_OPTIONS=--openssl-legacy-provider`
- `npm install` on Windows needs `--ignore-scripts`, because the native `deasync` dependency doesn't build

## Analytics

Cookieless PostHog (EU), set up in `src/analytics.js`. There are no cookies or localStorage, so there's no consent
banner. It's off unless `VUE_APP_POSTHOG_KEY` is set at build time: in `.env.local` locally (see `.env.example`),
or in Netlify's environment variables.

- **Pageviews**: every vue-router navigation, with the URL. Tagged links such as
  `?utm_source=linkedin&utm_campaign=p1` show up per post.
- **`cta_click`**: any element with `data-cta`, e.g. `linkedin`, `cv`, `case:<slug>`, `figma:<project>`. To track a
  new link, add the attribute; no code changes are needed.

The dashboard and the weekly email live in the shop showcase (`simple-shop/showcase`), which shares its PostHog
project and AWS infra with this site:

- `pnpm posthog:dashboard:cv` builds the "cv" dashboard.
- The Monday Lambda sends a separate "cv report" email.

Both count only events from `piotrpieprzyk.com` (`CV_SITE_URL` in the showcase's `.env`).
