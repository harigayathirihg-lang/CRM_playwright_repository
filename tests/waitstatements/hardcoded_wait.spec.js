import {test} from "@playwright/test"


test("hard-coded",async({page})=>{
       await page.waitForTimeout(10000)
       await page.goto("https://demoapps.qspiders.com/ui/ecommerce?sublist=0&scenario=1")
       await page.waitForTimeout(10000)
       await page.locator('(//input[@type="checkbox"])[1]').check()
})

test.only("auto-suggestion",async({page})=>{
        await page.goto("https://www.amazon.in/")
        await page.locator('input#twotabsearchtextbox').fill('mobiles')
        await page.waitForTimeout(3000)
        let e=await page.locator('//div[@role="row"]').allTextContents()
        // await page.waitForTimeout(3000)
        console.log(e);

})