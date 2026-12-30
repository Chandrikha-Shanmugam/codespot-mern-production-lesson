import * as Sentry from "@sentry/react";

// the DSN is public by design, but stays out of development builds
if (import.meta.env.VITE_SENTRY_DSN) {
  Sentry.init({
    dsn: import.meta.env.VITE_SENTRY_DSN,
    release: import.meta.env.VITE_RELEASE,
    dataCollection: { userInfo: false }
  });
}
