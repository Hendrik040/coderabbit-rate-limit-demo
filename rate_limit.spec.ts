import { test, expect } from "@playwright/test";

test.describe("usage-based pricing rate limit flow", () => {
  test("shows rate limit message when org is over limit and not opted in", async ({ page }) => {
    await page.goto("/org/demo-org/settings/usage");
    await expect(page.getByText("Pay-per-use reviews")).toBeVisible();
    const toggle = page.getByRole("switch", { name: /enable pay.per.use/i });
    await expect(toggle).not.toBeChecked();
    // Simulate a PR comment on a rate-limited org
    await page.goto("/github/demo-org/demo-repo/pull/9");
    await expect(page.getByText(/hit your review limit/i)).toBeVisible();
    await expect(page.getByText(/enable pay-per-use/i)).toBeVisible();
  });

  test("proceeds with review when opted in and credits available", async ({ page }) => {
    await page.goto("/org/demo-org/settings/usage");
    await page.getByRole("switch", { name: /enable pay.per.use/i }).click();
    await page.goto("/github/demo-org/demo-repo/pull/9");
    await expect(page.getByText(/hit your review limit/i)).not.toBeVisible();
    await expect(page.getByText(/reviewing/i)).toBeVisible();
  });
});
