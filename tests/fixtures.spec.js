import{test} from "@playwright/test"
test("fixtures",async({page})=>{
   await page.goto("https://www.google.com/")
   await page.goto("https://chatgpt.com/")
})