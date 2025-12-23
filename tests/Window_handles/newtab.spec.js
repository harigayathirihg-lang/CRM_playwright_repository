//new tab opening

import {test,expect} from "@playwright/test"
import { exec } from "child_process"

test('tabs_opening',async({browser})=>{
    // let context=await browser.newContext()
    // let page=await context.newPage()
    // await page.goto('https://www.amazon.in/s?k=shoes&crid=32NGU5OPUIA5C&sprefix=shoes%2Caps%2C341&ref=nb_sb_noss_2')
    // await page.click('(//a[@class="a-link-normal s-line-clamp-2 s-line-clamp-3-for-col-12 s-link-style a-text-normal"])[2]')
    //  console.log(await page.url());

})

test('newtab_handling',async({browser})=>{
    //   let context=await browser.newContext()
    //   let page=await context.newPage()
    //   await page.goto('https://www.amazon.in/s?k=shoes&crid=32NGU5OPUIA5C&sprefix=shoes%2Caps%2C341&ref=nb_sb_noss_2')
    //   let [newpage]=await Promise.all([
    //     page.waitForEvent('popup'),
    //     page.click('(//a[@class="a-link-normal s-line-clamp-2 s-line-clamp-3-for-col-12 s-link-style a-text-normal"])[2]')
    //   ])
    //   console.log(await newpage.url());
    //   await expect(newpage.url()).not.toHaveURL('https://www.amazon.in/s?k=shoes&crid=32NGU5OPUIA5C&sprefix=shoes%2Caps%2C341&ref=nb_sb_noss_2')
})

test.only('redbus',async({browser})=>{
      let context=await browser.newContext()
         let page=await context.newPage()
        await page.goto('https://www.redbus.in/')
        let [tab]=await Promise.all([
            page.waitForEvent('popup'),
            page.click('//a[text()="Contact us"]')
        ])
        await tab.click('//li[@data-text="Account"]')
        await page.waitForTimeout(3000)
        expect(tab).not.toHaveURL('https://www.redbus.in/')
})


test("window_handling",async({browser})=>{
        // let context=await browser.newContext()
        //  let page=await context.newPage()
        // await page.goto('https://demoapps.qspiders.com/ui/browser/multipleWindow?sublist=2')
        // let [window]=await Promise.all([
        //     page.waitForEvent('popup'),
        //     page.locator("//button[text()='Shop Now']").click()
        // ])
        // let title=page.title()
        // await expect( window.url()).not.toBe(title)

})