import {test} from "@playwright/test"

test("pageawait",async({page})=>{
       await page.goto('https://www.amazon.in/')
    //    await promise.all([
    //    page.click('#nav-link-accountList-nav-line-1'),
    //    page.waitForNavigation({waitUntil:'domcontentloaded'})]) //default:load
       page.click('#nav-link-accountList-nav-line-1')

})

test("load_state",async({page})=>{
       await page.goto('https://www.amazon.in/')
       await page.click('#nav-link-accountList-nav-line-1')
       await page.waitForLoadState('domcontentloaded',{timeout:2000})   //default:load
       
})


test("waitforevents",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator('#writeArea').click()
    await page.locator('#writeArea').fill("Hi! how are you?")
     let [downloadfile]=await Promise.all([page.waitForEvent('download'),
        page.locator('#downloadButton').click()
     ])
     console.log(await downloadfile.path());
})


test.only('waitevents',async({page})=>{
    await page.goto('https://www.goibibo.com/')
    await page.locator("//span[@class='logSprite icClose']").click()
    let [popup]=await Promise.all([
        page.waitForEvent('popup'),
        page.locator('#myra-bot').click(),
        page.locator("//span[text()='Flights from Bangalore to Dubai']").click()
    ])

    await popup.waitForLoadState('networkidle')
    console.log(await popup.title())

    
})