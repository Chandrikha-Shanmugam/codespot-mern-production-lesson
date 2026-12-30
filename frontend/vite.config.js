import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,                       // lets the testing library clean up
    env: { VITE_API_BASE_URL: "http://localhost:5000/api" }
  }
});
