// error tracking: loaded before Express, and only when a DSN is configured
const Sentry = require("@sentry/node");

if (process.env.SENTRY_DSN) {
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    environment: process.env.NODE_ENV,
    release: process.env.RELEASE,
    dataCollection: { userInfo: false },

    // report real server faults, not the caller's mistakes
    integrations: [
      Sentry.expressIntegration({
        shouldHandleError: (error) =>
          !["CastError", "ValidationError"].includes(error.name) &&
          error.code !== 11000 && (error.status || 500) >= 500
      })
    ],

    // the token and cookies must never leave our server
    beforeSend(event) {
      delete event.request?.headers?.authorization;
      delete event.request?.headers?.cookie;
      return event;
    }
  });
}
