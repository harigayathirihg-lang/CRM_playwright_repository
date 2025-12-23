// import {test} from "@playwright/test"

// test('xpath',async({page})=>{
//     await page.goto('https://www.amazon.in/')
//     // await page.locator("//a[starts-with(text(),'Today')]").click()
//     // await page.locator("(//a[substring(text(),1,4)='New '])[1]").click()
//     await page.locator('#twotabsearchtextbox').fill('poco mobiles')
//     await page.click('#nav-search-submit-button')
//     await page.locator('//span[]')
    
    
// })


// test('zepto',async({page})=>{
//  await  page.goto('https://www.zepto.com/pn/kurkure-schezwan-chutney/pvid/ec59015f-7a3f-4c53-89f1-b52c29a3828a')
//  await page.locator('//div[@aria-label="Add to Cart"]').nth(1).click()
//  await page.locator('(//button[@aria-label="Cart"])[2]',{state:'visible',Timeout:3000}).click()

// })


import {test} from "@playwright/test"
test("Zepto",async({page})=>{
    await page.goto("https://www.zepto.com/")
    await page.locator('//span[@data-testid="searchBar"]').click()
    // await page.locator('//input[@id="«rh»--input"]')
    await page.locator('//input[@placeholder="Search for over 5000 products"]').fill("Kurkure")
    await page.getByText("e shezwan").first().click()
    await page.getByAltText("Kurkure Schezwan Chutney").click()
    await page.locator('//button[@class="WJXJe"]').nth(1).click()
    // await page.locator('//div[@data-hide-appsflyer-cls-element="true"]').click()
    await page.locator('(//button[@aria-label="Cart"])[2]',{state:'visible',timeout:30000}).click();

})