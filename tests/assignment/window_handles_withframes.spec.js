//Go to https://www.w3schools.com/jsref/tryit.asp?filename=tryjsref_win_open  click on try it, handle the window, & print title of the both tabs & close the new window, & return to main window

import {test} from "@playwright/test"


test('window_handles',async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()
    await page.goto('https://www.w3schools.com/jsref/tryit.asp?filename=tryjsref_win_open')
    let frames=await page.frames()
    console.log(frames.length);
    let frame=await page.frameLocator('//iframe[@id="iframeResult"]')
    let [window]=await Promise.all([
     page.waitForEvent('popup'),
     await frame.getByRole('button',{name:'Try it'}).click()
    ])
    console.log(await window.title())
    console.log(await page.title())
    await window.close()
})