import { Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly url: string;

  constructor(page: Page, url: string) {
    this.page = page;
    this.url = url;
  }

  async navigate(): Promise<void> {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('networkidle');
  }

  async login(email: string, password: string): Promise<void> {
    // Fill email/username
    const emailInput = this.page.locator('input#username').first();
    await emailInput.waitFor({ state: 'visible', timeout: 10000 });
    await emailInput.fill(email);

    // Fill password
    const passwordInput = this.page.locator('input#password').first();
    await passwordInput.waitFor({ state: 'visible', timeout: 10000 });
    await passwordInput.fill(password);

    // Submit form
    const submitButton = this.page.locator('button[type="submit"]').first();
    await submitButton.click();

    // Wait for navigation to complete
    await this.page.waitForLoadState('networkidle');
  }

  async isLoginSuccessful(): Promise<boolean> {
    try {
      const projectsHeading = this.page.locator('h1:has-text("Projects")');
      await projectsHeading.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch (error) {
      console.error('Login verification failed:', error);
      return false;
    }
  }
}