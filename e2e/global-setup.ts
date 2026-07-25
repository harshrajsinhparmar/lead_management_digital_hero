import { execSync } from "node:child_process";
import { assertE2ePrerequisites, getE2eEnv } from "./env";

export default function globalSetup(): void {
  assertE2ePrerequisites();

  const env = getE2eEnv();

  if (!env.AUTH_SECRET) {
    throw new Error(
      "AUTH_SECRET is required for E2E tests. Set it in .env or rely on the Playwright fallback secret."
    );
  }

  execSync("npx prisma db seed", {
    stdio: "inherit",
    env,
  });
}
