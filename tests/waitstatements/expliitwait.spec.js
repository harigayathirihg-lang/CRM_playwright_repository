import {test} from "@playwright/test"

test("waitfortext",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.getByPlaceholder('Search Amazon.in').fill('mobiles')
    // await page.locator('//div[@role="row"]').waitFor() //auto-wait
    await page.locator('//div[@role="row"]',{hasText:' under 25000'}).first().waitFor({timeout:2000})//explicit wait
    let ele=await page.locator('//div[@role="row"]').allTextContents()
    console.log(ele);
})

test("waitfortimeout",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.getByPlaceholder('Search Amazon.in').waitFor({state:'visible',timeout:2000})//explicit wait
    await page.locator('//div[@role="row"]',{hasText:' under 25000'}).first().waitFor()
    let ele=await page.locator('//div[@role="row"]').allTextContents()
    console.log(ele);
})

test.only("waitforselector",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.waitForSelector('#twotabsearchtextbox',{state:'attached'})//explicit wait
    await page.getByPlaceholder('Search Amazon.in').fill('mobiles')
    await page.locator('//div[@role="row"]',{hasText:' under 25000'}).first().waitFor()
    let ele=await page.locator('//div[@role="row"]').allTextContents()
    console.log(ele);
})