import { test, expect } from '@playwright/test';
import testData from './data/asanaTestData.json';

testData.testCases.forEach(({ name, project, task, column, tags }) => {
  test(name, async ({ page }) => {
    await page.goto(testData.login.url);
    await page.waitForLoadState('networkidle');
    
    // Navigate and verify
    await page.click(`text="${project}"`);
    await expect(page.locator(`text="${task}"`)).toBeVisible();
    await expect(page.locator(`text="${column}"`)).toBeVisible();
    
    // Verify tags
    for (const tag of tags) {
      await expect(page.locator(`text="${tag}"`).first()).toBeVisible();
    }
  });
});