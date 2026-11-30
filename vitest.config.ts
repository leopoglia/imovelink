import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    environment: "node",
    globals: true,
    env: { DATABASE_URL: "", GEMINI_API_KEY: "", GOOGLE_API_KEY: "" },
    include: ["src/__tests__/**/*.test.ts"],
    // Com a suíte inteira rodando em paralelo, testes de interface passam dos
    // 5 s padrão em máquinas carregadas, e uma falha impede o relatório de cobertura.
    testTimeout: 30000,
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      reportsDirectory: "coverage",
      include: ["src/**"],
      exclude: [
        "src/__tests__/**",
        "src/types/**",
        "src/server/seeds/**",
        "src/app/**/layout.tsx",
        "src/app/icon.svg",
      ],
      // Metas do portfólio: 75% no backend, 25% no frontend.
      // Sem limite para src/app/vitrine: ainda não há teste dessa página.
      thresholds: {
        "src/server/**": { lines: 75 },
        "src/app/api/**": { lines: 75 },
        "src/lib/**": { lines: 75 },
        "src/components/**": { lines: 25 },
        "src/store/**": { lines: 25 },
        "src/app/(portal)/**": { lines: 25 },
        "src/app/login/**": { lines: 25 },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
