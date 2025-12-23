import {test} from "@playwright/test"

test('pro-kabbadi2',async({page})=>{
    await page.goto('https://www.prokabaddi.com/')
    await page.locator('//a[@title="Teams"]').click()
    await page.locator('//div[@class="card-item bengal-warriors"]').click()
    // let a=await page.locator("//div[@class='stats-wrap']/ancestor::div[@class='waf-body']/descendant::p[@class='stats-count']|//div[@class='stats-wrap']/ancestor::div[@class='waf-body']/descendant::p[@class='name']").allTextContents()
    // let a=await page.locator("//div[@class='stats-item']/..//p[@class='stats-count']|//div[@class='stats-item']/..//p[@class='name']").allInnerTexts()
    await page.waitForTimeout(3000)
    let a=await page.locator('//div[@class="stats-wrap"]/p[@class="name"]| //div[@class="stats-wrap"]/p[@class="stats-count"]').allTextContents()
    console.log(a);
})