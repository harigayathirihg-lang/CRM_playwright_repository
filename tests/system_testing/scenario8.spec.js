import {test,expect} from '@playwright/test'
import landingpage from '../../system_testing/landingpage.js'
import twitterpage from '../../system_testing/twitterpage.js'
import loginpage from '../../system_testing/loginpage.js'
import path from '../../projecttestdata/logincredentials.json'

test('scenario_8',async({browser})=>{
    let context = await browser.newContext()
    let page = await context.newPage()
    //dialog
    page.on('dialog', async (dialog) => {
        console.log(dialog.message())
        await dialog.accept()
    })
    //object creation
    let landing = new landingpage(page)
    let login = new loginpage(page)
    let twitter=new twitterpage(page)
    //test data
    let url = path.url
    let email = path.email
    let password = path.password
    //landing
    await page.goto(url)
    await landing.loginbutton.click()
     //login
    await expect(page.locator('(//div[@class="modal-content"])[1]')).toContainText('Login Form')
    await login.emailtextfield.fill(email)
    await login.passwordtextfield.fill(password)
    await login.signinbutton.click()
    //twitterlink
    await landing.twitterlink.click()
    await twitter.strandbooklink.click()
    await expect(page).toHaveURL('https://x.com/strandbookstore')
    //screenshot
    let time=new Date().getTime()
    await page.screenshot({path:`screenshot/bookshop ${time}.png`})
})