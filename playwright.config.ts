import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/integration",
  webServer: [
    ...["react", "vue", "svelte", "web"].map((framework, index) => ({
      command: `bun run --filter ${framework}-playground preview`,
      url: `http://localhost:${4173 + index}`,
      reuseExistingServer: !process.env.CI,
    })),
    {
      command: "bun run --filter docs preview --port 4322",
      url: "http://localhost:4322",
      reuseExistingServer: !process.env.CI,
    },
  ],
});
