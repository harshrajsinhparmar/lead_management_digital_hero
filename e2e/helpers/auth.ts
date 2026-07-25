import { expect, type Page } from "@playwright/test";

export const DEMO_ADMIN = {
  email: "admin@demo.com",
  password: "password123",
};

export const DEMO_MEMBER = {
  email: "member1@demo.com",
  password: "password123",
  name: "John Sales",
};

export function createTestLead(prefix: string) {
  const id = Date.now();
  return {
    name: `${prefix} Lead ${id}`,
    email: `${prefix.toLowerCase()}-${id}@e2e.test`,
    company: "E2E Test Corp",
    message: `Automated E2E test submission (${prefix})`,
  };
}

export async function loginAs(
  page: Page,
  email: string,
  password: string
): Promise<void> {
  await page.goto("/login");
  await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible({
    timeout: 10_000,
  });

  await page.locator("#email").fill(email);
  await page.locator("#password").fill(password);

  const signInButton = page.getByRole("button", { name: "Sign in" });

  const [authResponse] = await Promise.all([
    page.waitForResponse(
      (response) =>
        response.url().includes("/api/auth/callback/credentials") &&
        response.request().method() === "POST",
      { timeout: 30_000 }
    ),
    signInButton.click(),
  ]);

  if (!authResponse.ok()) {
    const body = await authResponse.text().catch(() => "");
    throw new Error(
      [
        `Login failed for ${email} (${authResponse.status()}).`,
        "Ensure AUTH_SECRET and AUTH_URL are set for the test server.",
        body,
      ].join(" ")
    );
  }

  await page.waitForURL("**/dashboard", { timeout: 30_000 });
  await expect(
    page.getByRole("heading", { name: "Leads Pipeline" })
  ).toBeVisible();
}

export async function logout(page: Page): Promise<void> {
  await page.context().clearCookies();
  await page.goto("/login");
}

export async function searchLeadByEmail(
  page: Page,
  email: string
): Promise<void> {
  const searchInput = page.getByPlaceholder(
    "Search leads by name, email, or company..."
  );

  await Promise.all([
    page.waitForResponse(
      (response) =>
        response.url().includes("/api/leads") && response.status() === 200
    ),
    searchInput.fill(email),
    searchInput.press("Enter"),
  ]);

  await expect(page.getByText(email)).toBeVisible();
}

export async function submitPublicLeadForm(
  page: Page,
  lead: ReturnType<typeof createTestLead>
): Promise<void> {
  await page.goto("/");
  await expect(page.getByTestId("public-lead-form")).toBeVisible();
  await expect(page.getByRole("button", { name: "Submit Lead" })).toBeEnabled();

  await page.fill("#name", lead.name);
  await page.fill("#email", lead.email);
  await page.fill("#company", lead.company);
  await page.fill("#message", lead.message);

  await Promise.all([
    page.waitForResponse(
      (response) =>
        response.url().includes("/api/public/leads") &&
        response.request().method() === "POST" &&
        response.status() === 201
    ),
    page.waitForURL("/thank-you", { timeout: 15_000 }),
    page.getByRole("button", { name: "Submit Lead" }).click(),
  ]);

  await expect(page.getByRole("heading", { name: "Lead Submitted!" })).toBeVisible();
}
