import { test, expect } from '@playwright/test'
import landingpage from '../../system_testing/landingpage.js'
import loginpage from '../../system_testing/loginpage.js'
import path from '../../projecttestdata/logincredentials.json'
import cartpage from '../../system_testing/cartpage.js'
import regionalbooks from '../../system_testing/regionalbooks.js'


test('scenario4', async ({ browser }) => {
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
    let regional=new regionalbooks(page)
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
    //regional books
    await landing.regionalbookslink.click()
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/Product.php?value=Regional%20Books')
    await regional.mantrabooklink.click()
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/description.php?ID=REG-4')
    await regional.quantity.selectOption({value:'6'})
    await regional.addtocart.click()
    //logout
    await cart.logout.click()
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/index.php?Message=successfully%20logged%20out!!')

})