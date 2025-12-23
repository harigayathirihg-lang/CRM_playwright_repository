import {test} from "@playwright/test"

test('mouse-actions',async({page})=>{
     await page.goto('https://demoapps.qspiders.com/ui/button?sublist=0')
     //left-click()
    //  await page.locator('#btn').click()
     //right-click()
     await page.locator('//a[@href="/ui/button/buttonRight?sublist=1"]').click()
    //  await page.locator('#btn_a').click({button:'right'})
     await page.locator('#btn_a').click({modifiers:["Shift"]})

     //dblclick()
    //  await page.locator('//a[@href="/ui/button/buttonDouble?sublist=2"]').click()
    // //  await page.locator('#btn_a').dblclick()
    // await page.locator('#btn_a').click({clickCount:2})
    //mouse.up and down
    // await page.goto('https://demoapps.qspiders.com/ui/clickHold?sublist=0')
    // await page.locator('#circle').hover()
    // await page.mouse.down()
    // await page.waitForTimeout(3000)
    // await page.mouse.up()

    //forcing-click() for disabled

    // await page.goto('https://demoapps.qspiders.com/ui/button/buttonDisabled?sublist=4')
    // // await page.locator('#submitButton').click({force:true})
    // await page.locator('#submitButton').dispatchEvent('click')
    

    //hover()
    // await page.goto('https://demoapps.qspiders.com/ui/mouseHover?sublist=0')
    // await page.locator('//img[@class="w-5 h-5 mt-5 ml-3 cursor-pointer "]').hover()
    // //move()
    // await page.mouse.move(100,200)
    // await page.pause(100)
    

    
     
})