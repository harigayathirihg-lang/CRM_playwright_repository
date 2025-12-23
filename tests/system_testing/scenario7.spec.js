import {test,expect} from '@playwright/test'
import landingpage from '../../system_testing/landingpage.js'
import loginpage from '../../system_testing/loginpage.js'
import cartpage from '../../system_testing/cartpage.js'
import path from '../../projecttestdata/logincredentials.json'
import bookpage from '../../system_testing/bookpage.js'

test('scenario7',async({browser})=>{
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
    let cart = new cartpage(page)
    let book=new bookpage(page)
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
    //searcbox
    await landing.searchtextbox.fill('Chooa Aasmaan')
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/Result.php')
    //book page
    await book.book.click()
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/description.php?ID=REG-7')
    await book.addtocartbutton.click()
    await cart.placeorderbutton.click()
    //logout
    await cart.logout.click()
})