import { Page, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly url: string;

  constructor(page: Page, url: string) {
    this.page = page;
    this.url = url;
  }

  async navigate() {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('networkidle');
  }

  async login(email: string, password: string) {
    const emailInput = this.page.locator(
      'input#username'
    ).first();
    await emailInput.waitFor({ state: 'visible', timeout: 10000 });
    await emailInput.fill(email);

    const passwordInput = this.page.locator(
      'input#password'
    ).first();
    await passwordInput.waitFor({ state: 'visible', timeout: 10000 });
    await passwordInput.fill(password);

    const submitButton = this.page.locator(
      'button[type="submit"]'
    ).first();
    await submitButton.click();

    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);
  }

async isLoginSuccessful(): Promise<boolean> {
    // Check for the "Projects" h1 heading that appears after successful login
    try {
      const projectsHeading = this.page.locator('h1:has-text("Projects")');
      await projectsHeading.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}