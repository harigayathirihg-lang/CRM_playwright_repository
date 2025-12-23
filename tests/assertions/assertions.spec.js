//to be attached 

import {expect, test} from "@playwright/test"
   test("assertion",async({page})=>{
    //  await page.goto("https://www.goibibo.com/")

     //toHaveTitle()-->title should be passed inside the assertion
    //  await expect(page).toHaveTitle("Goibibo - Best Travel Website. Book Hotels, Flights, Trains, Bus and Cabs with upto 50% off")

     //toHaveUrl-->whatever ia passed inside the assertion is expected
    //  await expect(page).toHaveURL("https://playwright.dev/docs/api/class-pageassertions#page-assertions-to-have-title")

     //toBeattached
    //  await expect(page.locator("//span[@class='logSprite icClose']")).toBeAttached()
    //  await page.locator("//span[@class='logSprite icClose']").click()

     //toBechecked-->works only for checkbox and radiobutton and it should have anchor tag <input>
    //  await page.getByText("Multi City").click()
    //  await expect(page.getByText("Multi City")).toBeChecked()

    //toBedisabled
    // await page.goto("https://demoapps.qspiders.com/ui/radio/disabled?sublist=2")
    // await expect(page.locator('//input[@value="Upi"]')).toBeDisabled()

    //tobeEditable
    // await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    // await expect(page.locator("#name")).toBeEditable()

    //toBeEmpty
    // await expect(page.locator("#name")).toBeEmpty()
    

    //tobeEnabled
    // await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
    // await expect(page.locator("#domain_a")).toBeEnabled()

    //toBeFocused
    // await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    // await page.locator('[type="submit"]').click()
    // await expect(page.locator('[type="submit"]')).toBeFocused()

    // await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
    // await page.locator("#domain_a").check()
    // await expect(page.locator("#domain_a")).toBeFocused()

    // await page.getByPlaceholder("Enter your name").click()
    // await expect(page.getByPlaceholder("Enter your name")).toBeFocused()

    // await page.goto("https://demoapps.qspiders.com/ui/checkbox/disabled?sublist=2")
    // await expect(page.getByText("Email")).toBeFocused()

    //toBeHidden
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    // await expect(page.locator("#name")).toBeHidden()
    
    //toHaveAttribute
    await expect(page.locator("#name")).toHaveAttribute('id','name')
    await expect(page.locator("#name")).toHaveAttribute('id')
    })