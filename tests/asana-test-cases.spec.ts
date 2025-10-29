import { test } from '@playwright/test';
import { DashboardPage } from './pages/dashboardPage';
import testData from './data/asanaTestData.json';
import type { TestCase, TestData } from './data/types';

const data = testData as TestData;

data.testCases.forEach((testCase: TestCase) => {
  test(testCase.name, async ({ page }) => {
    const dashboard = new DashboardPage(page);
    
    await page.goto(data.login.url);
    await page.waitForLoadState('networkidle');
    
    await dashboard.navigateToProject(testCase.project);
    await dashboard.verifyTaskVisible(testCase.task);
    await dashboard.verifyColumnVisible(testCase.column);
    await dashboard.verifyTagsVisible(testCase.tags);
  });
});