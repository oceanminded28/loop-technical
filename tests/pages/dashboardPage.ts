import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToProject(projectName: string): Promise<void> {
    const projectLink = this.page.locator(`text="${projectName}"`).first();
    await projectLink.waitFor({ state: 'visible', timeout: 10000 });
    await projectLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async verifyTaskVisible(taskName: string): Promise<void> {
    const task = this.page.locator(`text="${taskName}"`).first();
    await expect(task).toBeVisible({ timeout: 10000 });
  }

  async verifyColumnVisible(columnName: string): Promise<void> {
    const column = this.page.locator(`text="${columnName}"`).first();
    await expect(column).toBeVisible({ timeout: 10000 });
  }

  async verifyTagsVisible(tags: string[]): Promise<void> {
    for (const tag of tags) {
      const tagElement = this.page.locator(`text="${tag}"`).first();
      await expect(tagElement).toBeVisible({ timeout: 10000 });
    }
  }

  async verifyTaskInColumn(taskName: string, columnName: string): Promise<boolean> {
    try {
      // Find the column container
      const columnHeader = this.page.locator(`h2:has-text("${columnName}"), h3:has-text("${columnName}")`).first();
      await columnHeader.waitFor({ state: 'visible', timeout: 5000 });
      
      // Get the column parent container
      const column = columnHeader.locator('xpath=ancestor::div[contains(@class, "column") or contains(@class, "col")]').first();
      
      // Find task within the column
      const taskInColumn = column.locator(`text="${taskName}"`).first();
      await taskInColumn.waitFor({ state: 'visible', timeout: 5000 });
      
      return true;
    } catch (error) {
      console.error(`Task "${taskName}" not found in column "${columnName}":`, error);
      return false;
    }
  }
}