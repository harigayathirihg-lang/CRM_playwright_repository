import {test} from "@playwright/test"
test("browser_fixture",async({browser})=>{
      let context=await browser.newContext()
      let page=await context.newPage()
      await page.goto("https://www.google.com/")

      let context1=await browser.newContext()
      let page1=await context1.newPage()
      await page1.goto("https://www.google.com/")
})