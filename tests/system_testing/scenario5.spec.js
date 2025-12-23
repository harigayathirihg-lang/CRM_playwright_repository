import { test, expect } from '@playwright/test'
import landingpage from '../../system_testing/landingpage.js'
import loginpage from '../../system_testing/loginpage.js'
import path from '../../projecttestdata/logincredentials.json'
import cartpage from '../../system_testing/cartpage.js'
import chetanbhagat from '../../system_testing/chetanbhagat.js'
import revolution2020 from '../../system_testing/revolution2020.js'
import lovesong from '../../system_testing/likealovesong.js'

test('scenario5',async({browser})=>{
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
    let chetan=new chetanbhagat(page)
    let revolution=new revolution2020(page)
    let love=new lovesong(page)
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
    //chetanbhagat author
    await landing.chetanbhagatlink.click()
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/Author.php?value=Chetan%20Bhagat')
    await chetan.revolutionbooklink.click()
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/description.php?ID=LIT-19')
    await revolution.addtocartbutton.click()
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/cart.php?ID=LIT-19&quantity=1')
    await cart.gobackshoppingbutton.click()
    await landing.likealovelink.click()
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/description.php?ID=NEW-1&category=new')
    await love.addtocartbutton.click()
    await cart.gobackshoppingbutton.click()
    await landing.cartbutton.click()
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/cart.php')
    await cart.placeorderbutton.click()
    await expect(cart.dosomeshoppingcartbuttom).toContainText('Do Some Shopping')
})