import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

export const E2E_PORT = process.env.PLAYWRIGHT_PORT ?? "3099";
export const E2E_BASE_URL = `http://localhost:${E2E_PORT}`;
export const E2E_AUTH_SECRET =
  process.env.AUTH_SECRET ??
  process.env.NEXTAUTH_SECRET ??
  "playwright-e2e-auth-secret";

export function getE2eEnv(): NodeJS.ProcessEnv {
  return {
    ...process.env,
    AUTH_SECRET: E2E_AUTH_SECRET,
    NEXTAUTH_SECRET: E2E_AUTH_SECRET,
    AUTH_URL: E2E_BASE_URL,
    NEXTAUTH_URL: E2E_BASE_URL,
  };
}

export function assertE2ePrerequisites(): void {
  if (!process.env.DATABASE_URL) {
    throw new Error(
      [
        "DATABASE_URL is required for E2E tests.",
        "Copy .env.example to .env and set your Neon connection string.",
      ].join(" ")
    );
  }
}
