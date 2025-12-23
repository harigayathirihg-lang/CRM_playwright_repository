//end-end scenario

import {test} from "@playwright/test"

test('amazon',async({page})=>{
    await page.goto('https://www.amazon.in/')
    await page.locator('//a[@href="/gp/bestsellers/?ref_=nav_cs_bestsellers"]').click()
    await page.locator('(//div[@class="a-section a-spacing-mini _cDEzb_noop_3Xbw5"])[2]').click()
    await page.locator('//span[@id="size_name_1"]').click()
    await page.locator('(//div[@role="group"]//i[@class="a-icon a-icon-checkbox"])[2]').uncheck()
    await page.locator('//input[@name="submit.addToCart"]').click()
    await page.locator('//input[@name="proceedToRetailCheckout"]').click()
})