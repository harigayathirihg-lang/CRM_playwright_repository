import {test} from "@playwright/test"
test("browserName",async({browserName,browser})=>{

            console.log(browserName)
            let context=await browser.newContext()
            let page=await context.newPage()
            await page.goto("https://www.google.com/")
           
            
})


test("browserName2",async({browserName,browser})=>{

            console.log(browserName)
            let context=await browser.newContext()
            let page=await context.newPage()
            await page.goto("https://chatgpt.com/")
           
            
})