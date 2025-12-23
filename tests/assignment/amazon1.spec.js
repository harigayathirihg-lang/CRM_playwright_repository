// open Amazon.in application,search for samsung phones,write a xpath to find price of the 1st samsung      phone.


import {test} from "@playwright/test"

test('mobile price',async({page})=>{
      await page.goto('https://www.amazon.in/')
      await page.locator("#twotabsearchtextbox").fill('samsung mobiles')
      await page.click('#nav-search-submit-button')
      let a=await page.locator('(//div[@data-cy="title-recipe"])[1]/ancestor::div[@class="puisg-row"]/descendant::span[@class="a-price-whole"]').textContent()
      console.log(a);
})