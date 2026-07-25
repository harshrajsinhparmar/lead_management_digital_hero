import { test, expect } from "@playwright/test";
import {
  createTestLead,
  DEMO_ADMIN,
  DEMO_MEMBER,
  loginAs,
  logout,
  searchLeadByEmail,
  submitPublicLeadForm,
} from "./helpers/auth";
import {
  addLeadNote,
  assignLeadToMember,
  expectActivityAction,
  getActivityTrail,
  openLeadByName,
  updateLeadStatus,
  waitForLeadDetailIdle,
} from "./helpers/leads";

test.describe("Full lead lifecycle", () => {
  test("admin assigns lead, updates status, adds note; member continues pipeline", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const lead = createTestLead("Lifecycle");
    const adminNote = "Admin initial outreach completed.";
    const memberNote = "Member qualified the lead after discovery call.";

    // 1. Public submission
    await submitPublicLeadForm(page, lead);

    // 2. Admin assigns, updates status, adds note
    await loginAs(page, DEMO_ADMIN.email, DEMO_ADMIN.password);
    await searchLeadByEmail(page, lead.email);
    await openLeadByName(page, lead.name);

    await assignLeadToMember(page, DEMO_MEMBER.name);
    await updateLeadStatus(page, "CONTACTED");
    await waitForLeadDetailIdle(page);
    await addLeadNote(page, adminNote);

    await expectActivityAction(page, "STATUS_CHANGE");
    await expectActivityAction(page, "ASSIGNED");
    await expectActivityAction(page, "NOTE_ADDED");

    // 3. Member sees assigned lead and continues pipeline
    await logout(page);
    await loginAs(page, DEMO_MEMBER.email, DEMO_MEMBER.password);
    await searchLeadByEmail(page, lead.email);
    await openLeadByName(page, lead.name);

    await updateLeadStatus(page, "QUALIFIED");
    await waitForLeadDetailIdle(page);
    await addLeadNote(page, memberNote);
    await expect(
      getActivityTrail(page).getByText("Status updated from CONTACTED to QUALIFIED")
    ).toBeVisible();
  });
});
