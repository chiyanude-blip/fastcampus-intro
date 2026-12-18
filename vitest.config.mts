import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    globalSetup: ["./vitest.global-setup.ts"],
    // SQLite 파일 잠금을 피하려고 테스트 파일을 순차 실행한다.
    fileParallelism: false,
    // API 테스트는 개발 DB(dev.db)가 아닌 격리된 test.db를 사용한다.
    // (.env의 DATABASE_URL보다 이 값이 우선하며, dotenv는 이미 존재하는 변수를 덮어쓰지 않는다)
    env: { DATABASE_URL: "file:./test.db" },
  },
});
