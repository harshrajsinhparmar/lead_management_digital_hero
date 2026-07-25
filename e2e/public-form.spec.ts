import { test, expect } from "@playwright/test";
import {
  createTestLead,
  DEMO_ADMIN,
  loginAs,
  searchLeadByEmail,
  submitPublicLeadForm,
} from "./helpers/auth";

test.describe("Public lead capture", () => {
  test("submits form and creates lead visible in admin dashboard", async ({
    page,
  }) => {
    const lead = createTestLead("PublicForm");

    await submitPublicLeadForm(page, lead);
    await loginAs(page, DEMO_ADMIN.email, DEMO_ADMIN.password);
    await searchLeadByEmail(page, lead.email);

    await expect(page.getByRole("link", { name: lead.name })).toBeVisible();
    await expect(
      page.getByRole("row").filter({ hasText: lead.email }).getByRole("cell", {
        name: "NEW",
      })
    ).toBeVisible();
  });
});
