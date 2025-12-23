//open amazon.in, mouseover on Accounts & Lists and write a xpath for signInBtn.

import {test} from "@playwright/test"

test('amazon_account_lists',async({page})=>{
      await page.goto('https://www.amazon.in/')
      await page.locator('//span[normalize-space(text())="Account & Lists"]').hover()
    //   await page.locator('//button[@aria-label="Expand Account and Lists"]').click()
      await page.locator('//span[@class="nav-action-inner"]').click()
})