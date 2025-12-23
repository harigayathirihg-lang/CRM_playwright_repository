//prokabbadi


import {test} from "@playwright/test"

test('pro-kabbadi',async({page})=>{
      await page.goto('https://www.prokabaddi.com/')
    //   let a=await page.locator("//div[@class='table-data team']/ancestor::div[@class='table-row-wrap']/descendant::div[@class='table-data matches-play']|//div[@class='table-data position 12']/ancestor::div[@class='table-section']/descendant::p[@class='name']").allTextContents()
    //   console.log(a);
      await page.locator('//a[@title="Teams"]').click()
      await page.locator('//div[@class="card-item bengal-warriors"]').click()
    //   let a1=await page.locator('//div[@class="stats-wrap"]/p[@class="name"]| //div[@class="stats-wrap"]/p[@class="stats-count"]').allTextContents()
    //   console.log(a1);
      await page.waitForTimeout(3000)
      let o=await page.locator("//p[@class='title' and text()='Overall' ]/../..").allTextContents()
      console.log(o);
})



//div[@class="card-wrapper"]/div[@class="card-head"]/p[@class="title" and text()='Attack']/../../descendant::div[@class="stats-wrap"]/p[@class="name"]|/div[@class="stats-wrap"]//p[@class="stats-count"]