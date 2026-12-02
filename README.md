# `useOffline` retries a failing router fetch forever

With `experimental.useOffline`, a router fetch that keeps failing while the server is reachable is
retried in a tight loop, with a HEAD connectivity check between attempts, forever.

Here the failure is a `<Link>` to a Route Handler that redirects to another origin: the router's
fetch follows the redirect and the browser blocks it (CORS).

## Steps

```sh
pnpm install
pnpm build
pnpm start
```

1. Open http://localhost:3000 with the Network panel open.
2. Click "Go to example.com".

**With `useOffline: true`** (`next.config.ts`), the tab stays on `/`. It sends `GET /go?_rsc=…`
(blocked by CORS) and `HEAD /` over and over: 275 fetches and 442 HEADs in 3 seconds here, until the
tab is closed.

**With `useOffline: false`**, the router's fetch fails once, Next falls back to a full page load, and
the tab lands on example.com.
