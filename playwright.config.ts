import { defineConfig, devices } from "@playwright/test";

// Same path as the live site, so a link that only works at the root of a host fails here too.
const PORT = 4174;
const BASE_PATH = "/jesse-liebman-portfolio/";
const url = `http://127.0.0.1:${PORT}${BASE_PATH}`;

// E2E_BROWSER=firefox or webkit runs the same tests in Playwright's own build of that browser.
const other = (["firefox", "webkit"] as const).find((b) => b === process.env.E2E_BROWSER);
if (process.env.E2E_BROWSER && !other) throw new Error("E2E_BROWSER is firefox or webkit");

/** Tests the dist/ that is already there and never rebuilds it, so what passed is what gets published. */
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: "100%",
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL: url, contextOptions: { reducedMotion: "reduce" } },
  projects: [other ? { name: other, use: { ...devices[other === "firefox" ? "Desktop Firefox" : "Desktop Safari"] } } : { name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: { command: "node scripts/serve.ts", url, env: { PORT: String(PORT), BASE_PATH } },
});
