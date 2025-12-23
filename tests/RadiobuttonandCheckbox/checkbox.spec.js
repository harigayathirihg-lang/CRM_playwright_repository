import {test,expect} from "@playwright/test"

test('radiobutton',async({page})=>{
//    await page.goto('https://demoapps.qspiders.com/ui/radio?sublist=0')
//    await page.locator('//input[@value="Upi"]')
//    console.log(await page.locator('//input[@value="Upi"]').isChecked());
   //assertion
//    await expect(page.locator('//input[@value="Upi"]')).toBeChecked()
//    await expect(await page.locator('//input[@value="Upi"]').isChecked()).toBeFalsy()
//    await expect(page.locator('//input[@value="Upi"]')).not.toBeChecked() //negative assertion 
})


test.only('checkbox',async({page})=>{
       await page.goto('https://demoapps.qspiders.com/ui/checkbox?sublist=0')
       await page.locator('#domain_b').check()
       await page.locator("#domain_b").uncheck()  
       await expect(page.locator('#domain_b')).not.toBeChecked()  //assertions
    //    await expect(page.locator('#domain_b').isChecked()).toBeFalsy()
})