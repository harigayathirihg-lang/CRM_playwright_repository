import {test} from "@playwright/test"

test('keyboard_actions',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui?scenario=1')
    //type
    // await page.locator("#name").type('Hari')
    // await page.type('#name','hari')
    // await page.locator('#name').click()
    // await page.keyboard.type('#name','hari')

    //insertText()
    await page.locator('#name').click()
    await page.keyboard.insertText('hari')

    //down() & up()
    await page.keyboard.down('Space')
    await page.keyboard.up('Space')
    await page.keyboard.down('h')
    await page.keyboard.up('h')
    await page.keyboard.down('g')
    await page.keyboard.up('g')
    await page.waitForTimeout(3000)

   //press
    await page.keyboard.press('Tab')
    await page.keyboard.insertText('1234@gmail.com')
    await page.keyboard.press('Control+A')
    await page.keyboard.press('Control+C')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Control+V')
    await page.waitForTimeout(3000)

})



test.only('scrolling',async({page})=>{
    await page.goto('https://www.amazon.in/')
    for(let i=1;i<11;i++){
    await page.keyboard.down('ArrowDown')}
    await page.waitForTimeout(3000)
    for(let i=1;i<6;i++){
    await page.keyboard.down('ArrowUp')}

})