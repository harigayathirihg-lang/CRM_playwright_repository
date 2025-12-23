import {test} from "@playwright/test"

test('auto-suggestion',async({page})=>{
    await page.goto('https://www.amazon.in/')
    await page.locator('#twotabsearchtextbox').fill('mobiles')
    await page.locator('(//div[@role="row"])[1]').waitFor({state:'visible'})
    let sugg=await page.locator('//div[@role="row"]').all()
    // console.log(sugg);
    for(let options of sugg){
        let text=await options.textContent()
        if(text.includes('under 25000')){
              await options.click()
              break;
        }
    }

})


test.only('Suggestion_keyboard',async({page})=>{
    await page.goto('https://www.amazon.in/')
    await page.locator('#twotabsearchtextbox').fill('mobiles') 
    await page.locator('(//div[@class="s-suggestion-container"])[1]')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await page.waitForTimeout(3000)


})