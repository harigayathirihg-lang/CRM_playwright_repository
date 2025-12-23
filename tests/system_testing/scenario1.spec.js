import {test,expect} from '@playwright/test'
import landingpage from '../../system_testing/landingpage.js'
import path from '../../projecttestdata/logincredentials.json'
import signuppage from '../../system_testing/signuppage.js'
import loginpage from '../../system_testing/loginpage.js'


test('scenario_1',async({browser})=>{
     let context=await browser.newContext()
    let page=await context.newPage()
    page.on('dialog',async(dialog)=>{ console.log(dialog.message())
        await dialog.accept()})
    //object creation
    let landing=new landingpage(page)
    let signup=new signuppage(page)
    let login=new loginpage(page)

    //test data
    let url=path.url
    let email=path.email
    let password=path.password
    //landing
    let signupbutton=landing.signupbutton
    let loginbutton=landing.loginbutton
    
    await page.goto(url)
    //click signup button
    await signupbutton.click()
    await page.waitForTimeout(2000)
    // verification of signup page
    await expect(page.locator('(//div[@class="modal-content"])[2]')).toContainText('Member Registration Form')
    //entering credentials
    await signup.usernametextfield.fill(email)
    await signup.passwordtextfield.fill(password)
    await signup.submitbutton.click()
    //login
    await landing.loginbutton.click()
    await expect(page.locator('(//div[@class="modal-content"])[1]')).toContainText('Login Form')
    await login.emailtextfield.fill(email)
    await login.passwordtextfield.fill(password)
    await login.signinbutton.click()
    //signout
    await landing.logoutlink.click()




    
})