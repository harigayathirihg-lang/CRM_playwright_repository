import {test} from "@playwright/test"
// test.use({actionTimeout:5000})

test.only("auto-wait_doubleclick",async({page})=>{
    // page.setDefaultTimeout(3000)
         await page.goto("https://demoapps.qspiders.com/ui?scenario=1/")
         await page.locator('//img[@src="/assets/qspiderlogo-BqUuAVq5.png"]').dblclick()       
})

test("doubleclick",async({page})=>{
         await page.goto("https://demoapps.qspiders.com/ui?scenario=1/")
         await page.getByRole("img",{name:'Show Password'}).first().click() 
        //  page.pause(3000)      
})