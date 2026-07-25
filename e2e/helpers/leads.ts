import { expect, type Page } from "@playwright/test";

function isLeadPatchResponse(url: string, method: string): boolean {
  return /\/api\/leads\/[^/]+$/.test(url) && method === "PATCH";
}

export async function openLeadByName(page: Page, leadName: string): Promise<void> {
  const leadLink = page
    .getByRole("row")
    .filter({ hasText: leadName })
    .getByRole("link", { name: leadName });

  await Promise.all([
    page.waitForURL(/\/dashboard\/leads\//, { timeout: 15_000 }),
    leadLink.click(),
  ]);
}

export async function waitForLeadPatch(
  page: Page,
  expectedStatus = 200
): Promise<void> {
  const response = await page.waitForResponse(
    (res) => isLeadPatchResponse(res.url(), res.request().method()),
    { timeout: 15_000 }
  );

  expect(response.status()).toBe(expectedStatus);
}

export async function assignLeadToMember(
  page: Page,
  memberName: string
): Promise<void> {
  const assigneeSelect = page.getByTestId("lead-assignee-select");
  await expect(assigneeSelect).toBeEnabled();

  await Promise.all([
    waitForLeadPatch(page),
    assigneeSelect.selectOption({ label: memberName }),
  ]);

  await expect(assigneeSelect).not.toHaveValue("unassigned");
}

export async function updateLeadStatus(
  page: Page,
  status: string
): Promise<void> {
  const statusSelect = page.getByTestId("lead-status-select");
  await expect(statusSelect).toBeEnabled();

  await Promise.all([
    waitForLeadPatch(page),
    statusSelect.selectOption(status),
  ]);

  await expect(statusSelect).toHaveValue(status);
  await expect(statusSelect).toBeEnabled();
}

export async function waitForLeadDetailIdle(page: Page): Promise<void> {
  await expect(page.getByTestId("lead-status-select")).toBeEnabled();
  const assigneeSelect = page.getByTestId("lead-assignee-select");
  if (await assigneeSelect.isVisible()) {
    await expect(assigneeSelect).toBeEnabled();
  }
}

export function getActivityTrail(page: Page) {
  return page.getByTestId("lead-activity-trail");
}

export async function expectActivityAction(
  page: Page,
  action: string
): Promise<void> {
  await expect(
    getActivityTrail(page).getByText(action, { exact: true })
  ).toBeVisible();
}

export async function addLeadNote(page: Page, note: string): Promise<void> {
  await page
    .getByPlaceholder("Type an internal note or update details...")
    .fill(note);

  const addButton = page.getByRole("button", { name: "Add Note" });
  await expect(addButton).toBeEnabled();

  await Promise.all([
    page.waitForResponse(
      (response) =>
        /\/api\/leads\/[^/]+\/notes$/.test(response.url()) &&
        response.request().method() === "POST" &&
        response.status() === 201
    ),
    addButton.click(),
  ]);

  await expect(page.getByText(note)).toBeVisible();
}
