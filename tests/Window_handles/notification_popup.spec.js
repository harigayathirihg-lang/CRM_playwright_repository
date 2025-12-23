import { test } from "@playwright/test"

test('notification_popup', async ({ browser }) => {
    let context = await browser.newContext({permissions:['notifications','geolocation','camera']})
    let page = await context.newPage()
     await page.goto('https://demoapps.qspiders.com/ui/browserNot?sublist=0')
     await page.waitForTimeout(3000)
     await page.click('#browNotButton')
     await page.waitForTimeout(3000)
     let result=await page.evaluate(()=>{return Notification.requestPermission()})
     console.log(`permissions:${result}`);
     await context.clearPermissions()
     let result1=await page.evaluate(()=>{return Notification.requestPermission()})
     console.log(`permissions:${result1}`);
    })