import {test} from "@playwright/test"
import { permission } from "process"

// test.use({actionTimeout:10000000})

test('dropdown_practice',async({page})=>{
    await page.goto('https://www.flipkart.com/')
    await page.locator('//div[@class="pStjB2 lr29Nk"]').hover()
    await page.locator('//div[@class="UGv9Wf"]').first().waitFor()
    let tags=await page.locator('//div[@class="UGv9Wf"]').all()
    for(let ele of tags){
        let text=await ele.textContent()
        if(text.includes('My Profile')){
            await ele.click()
        }
    }
})

test('',async({page})=>{
    await page.goto('https://www.youtube.com/')
    await page.getByPlaceholder("Search").click()
    await page.getByPlaceholder("Search").fill('shape of you ')
    await page.keyboard.press('Enter')
    await page.locator('//a[@title="Ed Sheeran - Shape of You (Official Music Video)"]').click()
     await page.waitForTimeout(10000)
     await page.locator('//video').click()
    // await page.keyboard.press('Space')
    await page.screenshot({path:'screenshot/video.png'})

})

test('notification',async({browser})=>{
    let context=await browser.newContext({permissions:['notifications']})
    let page=await context.newPage()
    await page.goto('https://demoapps.qspiders.com/ui/browserNot?sublist=0')
    await page.locator('#browNotButton').click()
    let a1=await page.evaluate(()=>{return Notification.requestPermission()})
    console.log(a1);
    await context.clearPermissions()
    let a=await page.evaluate(()=>{return Notification.requestPermission()})
    console.log(a);
})

test.only('authetication_popup',async({browser})=>{
    let context=await browser.newContext(
        {httpCredentials:{username: 'admin',
            password:'admin'}})
    let page=await context.newPage()
    await page.goto('https://demoapps.qspiders.com/ui/auth?sublist=0')
    await page.locator('#AuthLink').click()
    let p=page.waitForEvent('popup')
    let page2= await p
    

})