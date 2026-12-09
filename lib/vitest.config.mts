import { fileURLToPath } from "node:url"
import { playwright } from "@vitest/browser-playwright"
import { defineConfig } from "vitest/config"

const src = fileURLToPath(new URL("./src", import.meta.url))

/**
 * Tests run in a real headless Chromium, so they have access to a real
 * 2D canvas (and WebGL2).
 */
export default defineConfig({
    resolve: {
        alias: [
            { find: /^@tgd\/(.*)$/, replacement: `${src}/$1` },
            { find: /^@tgd$/, replacement: `${src}/index.ts` },
            { find: /^@tolokoban\/tgd$/, replacement: `${src}/index.ts` },
        ],
    },
    test: {
        globals: true,
        include: ["src/**/*.test.ts"],
        browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: "chromium" }],
        },
    },
})
