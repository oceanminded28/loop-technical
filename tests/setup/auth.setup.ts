import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import * as testData from '../data/asanaTestData.json';
import * as path from 'path';

const authFile = path.join(__dirname, '../../.auth/user.json');

setup('authenticate', async ({ page }) => {
  const loginPage = new LoginPage(page, testData.login.url);
  
  await loginPage.navigate();
  await loginPage.login(testData.login.email, testData.login.password);
  
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  const isLoggedIn = await loginPage.isLoginSuccessful();
  expect(isLoggedIn, 'Login should be successful').toBeTruthy();
  
  await page.context().storageState({ path: authFile });
  
  console.log('✅ Authentication state saved to:', authFile);
});