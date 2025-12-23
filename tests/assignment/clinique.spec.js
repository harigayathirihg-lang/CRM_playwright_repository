// open clinique website and inspect bag icon

import {test} from "@playwright/test"

test('clinique',async({page})=>{
    await page.goto('https://www.clinique.com/')
    await page.locator("(//*[local-name()='svg'])[8] | //title[@id='gnav-cart-icon']").click()
    await page.pause(1000)
})