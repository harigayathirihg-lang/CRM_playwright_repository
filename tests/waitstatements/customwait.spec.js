import {test} from "@playwright/test"

test('customwait',async({page})=>{
      await page.goto('https://www.flipkart.com/')
    //   await page.waitForFunction(()=>{return document.readyState==='complete'})
    //   await page.getByPlaceholder
    // ("Search for Products, Brands and More").fill('HP laptops')


      await page.getByPlaceholder("Search for Products, Brands and More").fill('HP laptops')
    //   await page.waitForFunction(()=>{let a=document.querySelectorAll('[class="YGcVZO _2VHNef"]')
    //                          return a.length>1})
       await page.waitForTimeout(2000)
      let ele=await page.locator('//div[@class="YGcVZO _2VHNef"]').allTextContents()
      console.log(ele);
})


test('amazon',async({page})=>{
  await page.goto('https://www.amazon.in/')
  await page.locator('#twotabsearchtextbox')
})