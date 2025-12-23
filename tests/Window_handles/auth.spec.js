import {test,expect} from "@playwright/test"

test('auth',async({browser})=>{
    let context=await browser.newContext(
        {httpCredentials:{username:'admin',
                         password:'admin'
        }
    })
    let page=await context.newPage()
    await page.goto('https://demoapps.qspiders.com/ui/auth?sublist=0')
    let p1=page.waitForEvent('popup')
    await page.locator('#AuthLink').click()
    await page.waitForTimeout(3000)
    let page2=await p1
    let text=await page2.locator('//p').allTextContents()
    await expect(text).toContain('congratulations with valid credentials')

})