import { configDefaults, defineConfig } from "vitest/config";

/**
 * Files that mock modules, stub globals, or patch prototypes, directly or
 * through a fixture. They need a fresh module graph per file. Everything else
 * shares one graph per worker, which avoids re-importing Effect and Alchemy for
 * every file. Add a file here when it starts using `vi.mock` or similar.
 */
const isolated = [
  "packages/api/src/__tests__/**/*.test.ts",
  "packages/api/src/auth/**/*.test.ts",
  "packages/core/src/modules/email/**/*.test.ts",
  "packages/core/src/modules/notifier/__tests__/email.test.ts",
  "packages/web/src/lib/__tests__/**/*.test.ts",
];

export default defineConfig({
  test: {
    maxWorkers: 2,
    projects: [
      {
        test: {
          name: "shared",
          include: ["packages/**/src/**/*.test.ts"],
          exclude: [...configDefaults.exclude, ...isolated],
          isolate: false,
        },
      },
      { test: { name: "isolated", include: isolated } },
    ],
  },
});
