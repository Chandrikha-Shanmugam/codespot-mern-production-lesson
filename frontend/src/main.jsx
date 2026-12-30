import "./instrument";          // first, so early errors are caught
import * as Sentry from "@sentry/react";
import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root"), {
  // React 19 hands errors to these: report them, and still log them
  onUncaughtError: Sentry.reactErrorHandler((error) => console.error(error)),
  onCaughtError: Sentry.reactErrorHandler((error) => console.error(error))
}).render(
  <StrictMode>
    <App />
  </StrictMode>
);
