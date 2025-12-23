import {test} from "@playwright/test"

test('scrolling',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/scroll/newTabVertical')
    await page.waitForTimeout(3000)
    await page.mouse.wheel(0,5000)
    await page.waitForTimeout(3000)
    await page.mouse.wheel(0,-5000)


    await page.goto('https://demoapps.qspiders.com/ui/scroll/newTabHorizontal')
    await page.mouse.wheel(5000,0)
    await page.waitForTimeout(3000)

})

test.only('scrolling_to_element',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/scroll/newTabVertical')
    await page.locator('//input[@type="checkbox"]').scrollIntoViewIfNeeded()
    await page.locator('//input[@type="checkbox"]').check()
    await page.pause(1000)

})