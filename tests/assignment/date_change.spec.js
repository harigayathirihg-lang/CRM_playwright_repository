import {test} from "@playwright/test"

test('date_booking',async({page})=>{
        await page.goto("https://www.redbus.in/")
        await page.locator('.dateInputWrapper___c8345a').click()
        let date=23
        let month=1
        let year=2026
        if(year>2025){
            await page.locator('//i[@class="icon icon-arrow arrow___2dd861 right___841620 "]').click()
            await page.locator(`//div[@aria-label='${date}']`)
        }

        else{
        await page.locator(`'//div[@class="dateWrap___2c3c0e"]/../../../../../../descendant::div[contains(@aria-label,"${date},${month},${year}")]'`).click()}

        await page.pause(3000)
})

