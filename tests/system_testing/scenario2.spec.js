import {test,expect} from '@playwright/test'
import landingpage from '../../system_testing/landingpage.js'
import path from '../../projecttestdata/logincredentials.json'
import loginpage from '../../system_testing/loginpage.js'
import ncertbookspage from '../../system_testing/ncertbookspage.js'
import bookpage from '../../system_testing/bookpage.js'
import cartpage from '../../system_testing/cartpage.js'

test('scenario_2',async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()
    //dialog
    page.on('dialog',async(dialog)=>{ console.log(dialog.message())
        await dialog.accept()})
    //object creation
    let landing=new landingpage(page)
    let login=new loginpage(page)
    let ncert=new ncertbookspage(page)
    let book=new bookpage(page)
    let cart=new cartpage(page)
    //test data
    let url=path.url
    let email=path.email
    let password=path.password
    //landing
    await page.goto(url)
    await landing.loginbutton.click()
    //login
    await expect(page.locator('(//div[@class="modal-content"])[1]')).toContainText('Login Form')
    await login.emailtextfield.fill(email)
    await login.passwordtextfield.fill(password)
    await login.signinbutton.click()
    //ncert link
    await landing.ncertbookslink.click()
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/Product.php?value=Academic%20and%20Professional')
    //book adding
    await ncert.chemistrybook.click()
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/description.php?ID=ACA-6')
    //book page
    await expect(page.locator('//select[@id="quantity"]/../descendant::option[@value="1"]')).toContainText('1')
    await book.addtocartbutton.click()
    await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Online_Book_Shop_System/cart.php?ID=ACA-6&quantity=1')
    await cart.placeorderbutton.click()
    //logout
    await cart.logout.click()    
})
