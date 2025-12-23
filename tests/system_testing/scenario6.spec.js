import {test,expect} from "@playwright/test"
import landingpage from "../../system_testing/landingpage.js"
import loginpage from "../../system_testing/loginpage.js"
import path from '../../projecttestdata/logincredentials.json' 
import querypage from "../../system_testing/querypage.js"

test('scenario6',async({browser})=>{
    let context = await browser.newContext()
    let page = await context.newPage()
    //dialog
    page.once('dialog', async (dialog) => {
        console.log(dialog.message())
        await dialog.accept()
    })
    //object creation
    let landing = new landingpage(page)
    let login = new loginpage(page)
    let query=new querypage(page)
    //test data
    let url = path.url
    let email = path.email
    let password = path.password
    let name=path.name
    //landing
    await page.goto(url)
    await landing.loginbutton.click()
    //login
    await expect(page.locator('(//div[@class="modal-content"])[1]')).toContainText('Login Form')
    await login.emailtextfield.fill(email)
    await login.passwordtextfield.fill(password)
    await login.signinbutton.click()
    //askquery
    await landing.askquerybox.click()
    await expect(landing.querybox).toContainText('Ask your query here')
    //enter query details
    page.once('dialog', async (dialog) => {
        await dialog.accept()
        console.log(dialog.message())
    })
    await query.nametextbox.fill(name)
    await query.emailtextbox.fill(email)
    await query.querytextarea.fill('this application is worst')
    await query.submitbutton.click()
    //logout
    await landing.logoutlink.click()

})