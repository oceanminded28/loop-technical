import { Page, expect, Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToProject(projectName: string) {
    // Multiple strategies to find and click project
    const projectSelectors = [
      `text="${projectName}"`,
      `a:has-text("${projectName}")`,
      `button:has-text("${projectName}")`,
      `[data-project="${projectName}"]`,
      `.project:has-text("${projectName}")`,
      `li:has-text("${projectName}")`
    ];

    for (const selector of projectSelectors) {
      try {
        const projectLink = this.page.locator(selector).first();
        if (await projectLink.isVisible({ timeout: 2000 })) {
          await projectLink.click();
          await this.page.waitForLoadState('networkidle');
          await this.page.waitForTimeout(1000);
          return;
        }
      } catch {
        continue;
      }
    }

    throw new Error(`Could not find project: ${projectName}`);
  }

  async getTaskCard(taskName: string): Promise<Locator> {
    // Find task card with multiple strategies
    const taskSelectors = [
      `[data-task="${taskName}"]`,
      `.task:has-text("${taskName}")`,
      `.card:has-text("${taskName}")`,
      `div:has-text("${taskName}")`,
      `*:has-text("${taskName}")`
    ];

    for (const selector of taskSelectors) {
      try {
        const task = this.page.locator(selector).first();
        if (await task.isVisible({ timeout: 2000 })) {
          return task;
        }
      } catch {
        continue;
      }
    }

    // Fallback: search by text content
    return this.page.locator(`text="${taskName}"`).first();
  }

  async verifyTaskInColumn(taskName: string, columnName: string): Promise<boolean> {
    // Find the column first
    const columnSelectors = [
      `[data-column="${columnName}"]`,
      `.column:has-text("${columnName}")`,
      `div:has-text("${columnName}")`
    ];

    let column: Locator | null = null;

    for (const selector of columnSelectors) {
      try {
        const col = this.page.locator(selector).first();
        if (await col.isVisible({ timeout: 2000 })) {
          column = col;
          break;
        }
      } catch {
        continue;
      }
    }

    if (!column) {
      // Try to find column by looking for common patterns
      column = this.page.locator(`h2:has-text("${columnName}"), h3:has-text("${columnName}")`).locator('..').first();
    }

    // Check if task exists within the column
    const taskInColumn = column.locator(`text="${taskName}"`).first();
    
    try {
      await taskInColumn.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async verifyTaskTags(taskName: string, expectedTags: string[]): Promise<boolean> {
    const taskCard = await this.getTaskCard(taskName);
    
    // Wait for task card to be visible
    await taskCard.waitFor({ state: 'visible', timeout: 5000 });

    // Find tags within the task card
    const tagSelectors = [
      '.tag',
      '.badge',
      '.label',
      '[data-tag]',
      'span[class*="tag"]',
      'span[class*="badge"]'
    ];

    let foundTags: string[] = [];

    for (const selector of tagSelectors) {
      const tags = taskCard.locator(selector);
      const count = await tags.count();
      
      if (count > 0) {
        for (let i = 0; i < count; i++) {
          const tagText = await tags.nth(i).textContent();
          if (tagText) {
            foundTags.push(tagText.trim());
          }
        }
        break;
      }
    }

    // If no tags found with specific selectors, try finding spans within the card
    if (foundTags.length === 0) {
      const spans = taskCard.locator('span');
      const count = await spans.count();
      for (let i = 0; i < count; i++) {
        const text = await spans.nth(i).textContent();
        if (text && expectedTags.includes(text.trim())) {
          foundTags.push(text.trim());
        }
      }
    }

    // Check if all expected tags are found
    return expectedTags.every(tag => foundTags.includes(tag));
  }

  async getAllTagsForTask(taskName: string): Promise<string[]> {
    const taskCard = await this.getTaskCard(taskName);
    await taskCard.waitFor({ state: 'visible', timeout: 5000 });

    const tagSelectors = ['.tag', '.badge', '.label', '[data-tag]', 'span'];
    
    for (const selector of tagSelectors) {
      const tags = taskCard.locator(selector);
      const count = await tags.count();
      
      if (count > 0) {
        const tagTexts: string[] = [];
        for (let i = 0; i < count; i++) {
          const text = await tags.nth(i).textContent();
          if (text) {
            tagTexts.push(text.trim());
          }
        }
        if (tagTexts.length > 0) {
          return tagTexts;
        }
      }
    }

    return [];
  }
}