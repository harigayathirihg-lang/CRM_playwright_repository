import { test,expect} from '@playwright/test'
import landingpage from '../../system_testing/landingpage.js'
import loginpage from '../../system_testing/loginpage.js'
import path from '../../projecttestdata/logincredentials.json'
import cartpage from '../../system_testing/cartpage.js'
import projectmanagementbook from '../../system_testing/projectmanagementbook.js'

test('scenario3', async ({ browser }) => {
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
    let pmbook=new projectmanagementbook(page)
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
    //business & management link
    await landing.businessmanagement.click()
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/Product.php?value=Business%20and%20Management')
    //book page
    await pmbook.projectmanagementbook.click()
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/description.php?ID=BUS-1')
    await pmbook.addtocartbutton.click()
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/cart.php?ID=BUS-1&quantity=1')
    await cart.removebutton.click()
    await expect(cart.dosomeshoppingcartbuttom).toContainText('Do Some Shopping')
    //logout
    await cart.logout.click() 
})