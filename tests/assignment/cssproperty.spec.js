//Program to verify the CSS attributes of the elements

import {test} from "@playwright/test"

test('css property',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui?scenario=1')
    await page.getByRole('textbox',{name:'name'}).fill('abcde')
})