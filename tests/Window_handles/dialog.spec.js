import { test, expect } from "@playwright/test"

// test.only('dialog',async({page})=>{
//     await page.goto('https://testautomationpractice.blogspot.com/')
//     await page.getByText('Simple Alert').click()
//     // await expect(page.locator('#demo')).toContainText('pressed ')
//     await page.waitForTimeout(3000)
//     await page.getByText('Confirmation Alert').click()
//     await expect(page.locator('#demo')).toContainText('pressed ')
//     await page.waitForTimeout(3000)
//     await page.getByText('Prompt Alert').click()
//     await expect(page.locator('#demo')).toContainText('cancelled ')
//     await page.waitForTimeout(3000)
// })

// test('dialogs_popup',async({page})=>{
//     await page.goto('https://testautomationpractice.blogspot.com/')
//     page.on('dialog',async(dialog)=>{dialog.accept('abcde')})
//     await page.getByText('Simple Alert').click()
//     await page.getByText('Confirmation Alert').click()
//     await page.getByText('Prompt Alert').click()

// })

// test('dialogs',async({page})=>{
//     await page.goto('https://testautomationpractice.blogspot.com/')
//     page.on('dialog',async(dialog)=>{if(dialog.type()=='alert'){
//         await dialog.accept()}
//         else if(dialog.type()=='confirm'){
//         await dialog.accept()
//         }else if(dialog.type()=='prompt'){
//         await dialog.accept('abcde')}})


//     await page.getByRole('button',{name:'Simple Alert'}).click()
//     await page.waitForTimeout(3000)
//     await page.getByRole('button',{name:'Confirmation Alert'}).click()
//     await expect(page.locator('#demo')).toContainText('OK')
//     await page.waitForTimeout(3000)
//     await page.getByRole('button',{name:'Prompt Alert'}).click()
//     await expect(page.locator('#demo').textContent()).toContain('abcde')
//     await page.waitForTimeout(3000)   
// })

test('dialog', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.once('dialog', async (dialog) => {
        await dialog.accept()
    })


    // page.on('dialog',async(dialog)=>{if(dialog.type=='alert'){
    //     console.log(await dialog.message());
    //     await dialog.accept()
    // }
    // else if(dialog.type()=='confirm'){
    //         await dialog.accept()
    // }
    // else if(dialog.type()=='prompt'){
    //     if(dialog.defaultValue()=='abcde'){
    //         console.log(await dialog.defaultValue());
    //     }
    //     else{
    //         await dialog.accept()
    //     }
    // }})

    await page.getByRole('button', { name: 'Simple Alert' }).click()
    await page.waitForTimeout(3000)
    await page.getByRole('button', { name: 'Confirmation Alert' }).click()
    // await expect(page.locator('#demo')).toContainText('OK')
    await page.waitForTimeout(3000)
    await page.getByRole('button', { name: 'Prompt Alert' }).click()
    // await expect(page.locator('#demo').textContent()).toContain('abcde')
    await page.waitForTimeout(3000)
    // })
})

