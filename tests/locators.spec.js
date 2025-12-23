//to locate elements

import {selectors, test} from "@playwright/test"

// test("locators",async({page})=>{
    // await page.goto("https://practicetestautomation.com/practice-test-login/")
    //by CSS selectors
    //username textfield
    // await page.locator("input#username").fill("student")
    // //password textfield
    // await page.locator("input#password").fill("Password123")
    // //login btn
    // // await page.locator("button#submit").click
    // await page.locator('[id="submit"]').click()
    // await page.waitForTimeout(3000)



    // by Xpath locators
    //username text field
    // await page.locator('//input[@id="username"]').fill("student")
    // //password text field
    // await page.locator('//input[@type="password"]').fill("Password123")
    // //submit button
    // await page.locator('//button[@id="submit"]').click()
    // await page.waitForTimeout(3000)
// })


// test("facebook",async({page})=>{
//            await page.goto("https://www.amazon.com/")
//            await page.locator("//span[text()='Hello, sign in']").click()
//            await page.locator("#ap_email_login").fill("1234567890");
//            await page.locator('[type="submit"]').click()
//            await page.waitForTimeout(5000)
// })


test("naukri",async({page})=>{
           await page.goto("https://www.naukri.com/");
           await page.locator("#register_Layer").click();
           await page.locator('//input[@placeholder="What is your name?"]').fill("hari")
           await page.locator("#email").click()
           await page.locator("#email").fill("harigyathirihg@gmail.com")
           await page.locator('//input[@type="password"]').click();
           await page.locator('//input[@type="password"]').fill("123@456")
           await page.locator("#mobile").click()
           await page.locator("#mobile").fill("9952155321")
           await page.locator('//div[@data-val="fresher"]').click()
           await page.locator('//i[@class="ico resman-icon resman-icon-check-box"]').click()
           await page.locator("//button[text()='Register now']").click()
           await page.waitForTimeout(5000)
})


// test.only("amazon",async()=>{
//       await page.goto("https://www.amazon.com/Smartphone-Unlocked-Processor-Manufacturer-Warranty/dp/B0DP3G4GVQ/ref=sr_1_1?crid=3MCNLM6DE17BX&dib=eyJ2IjoiMSJ9.1us9k6am1dLGNQWBiirYGEmZCpdG_w679eNq7P-68q8AC4eYVcxSVgNF8b6-fkOJCR3yIk6YSiuEJHieSOLOJa0thN24q58lSA4JplW5V4Xn3rfX_VldqcEK7kVu45_MV25QSOPFc9GAS13hRpN5grSWetXQ1wRYnQWAEdARDJrcErgEeCZuOJSl5b1p7_TxzPbdtldgIdeHftHWOxf-CFPwrLNA0C393mMkrM6Zm6c.Wg3XHRjzgoYtvLlCKBxVXNnteawhmbkiKZ06vZL1wQQ&dib_tag=se&keywords=mobile%2Bphones&qid=1764602332&sprefix=%2Caps%2C1072&sr=8-1&th=1") 
//       await page.locator('//span[@id="productTitle"]/ancestor::div//span[@class="a-size-large a-color-price savingPriceOverride aok-align-center reinventPriceSavingsPercentageMargin savingsPercentage"]')
      
// })