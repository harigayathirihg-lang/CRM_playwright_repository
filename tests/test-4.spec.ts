import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://49.249.28.218:8081/TestServer/');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Loan Management System' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('textbox', { name: 'Username' }).click();
  await page1.getByRole('textbox', { name: 'Password' }).click();
  await page1.getByRole('button', { name: 'Login' }).click();
});