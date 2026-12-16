import { defineConfig } from "vitest/config";

// Testes das funções que leem o Drive e validam formulários. Correm em
// Node, sem browser: `npm test`.
export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.{ts,tsx}"],
    alias: {
      "@/": new URL("./src/", import.meta.url).pathname,
      // "server-only" só existe para o Next impedir o uso no browser.
      "server-only": new URL("./tests/vazio.ts", import.meta.url).pathname,
    },
  },
});
