import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import testData from '../data/asanaTestData.json';
import type { TestData } from '../data/types';
import * as path from 'path';

const authFile = path.join(__dirname, '../../.auth/user.json');
const data = testData as TestData;

setup('authenticate', async ({ page }) => {
  const loginPage = new LoginPage(page, data.login.url);
  
  await loginPage.navigate();
  await loginPage.login(data.login.email, data.login.password);
  
  // Wait for successful login
  const isLoggedIn = await loginPage.isLoginSuccessful();
  expect(isLoggedIn, 'Login should be successful').toBeTruthy();
  
  // Save authentication state
  await page.context().storageState({ path: authFile });
  
  console.log('✅ Authentication state saved to:', authFile);
});