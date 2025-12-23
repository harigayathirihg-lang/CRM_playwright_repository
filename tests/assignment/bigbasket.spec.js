import {test} from "@playwright/test"

test('bigbasket',async({page})=>{
    await page.goto('https://www.bigbasket.com/')
    await page.locator('//button[@id="headlessui-menu-button-:Ramkj6:"]').click()
    let a=await page.locator('(//ul[@class="jsx-1259984711 w-56 px-2.5 bg-darkOnyx-800 text-silverSurfer-100 rounded-l-xs max-h-120 overflow-y-auto scroll-smooth"])[1]/descendant::li[@class="jsx-1259984711"]')
    let count=await a.count();
    for(i=0;i<count;i++){
        await count.nth(i).hover()
        await page.waitForTimeout(2000)
    }
    
})