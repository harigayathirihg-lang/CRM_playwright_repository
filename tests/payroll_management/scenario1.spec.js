import login from '../../payroll_management/loginpage.js'
import userpage from '../../payroll_management/userpage.js'
import newuser from '../../payroll_management/newuser.js'
import data from '../../testdata/payroll_login.json'
import { test, expect } from '../../fixtures/loginfixtures.js';


// test('scenario1',async({browser})=>{
//     let context=await browser.newContext()
//     let page=await context.newPage()
//     //object creation
//     let loginpage =new login(page)
//     let newusers=new newuser(page)
//     let user=new userpage(page)
//     //launch with URL
//     await page.goto(data.url)
//     await loginpage.login(data.username,data.password)
//     await expect(page).toHaveURL('http://49.249.28.218:8081/TestServer/Build/Payroll_Management_System/index.php?page=home')
//     //click users
//     await user.userlinkclick()
//     await newusers.newusercreation1(data.username1,data.name1,data.password1,data.usertype,data.savebutton)
// })


test.describe('Home Page Tests', () => {

  test.beforeEach(async ({ loggedInPage }) => {
    // Hook runs before each test
    await loggedInPage.goto('https://example.com/home');
  });

  test.afterEach(async ({ loggedInPage }) => {
    // Hook runs after each test
    console.log('Test completed');
  });

  test('Check Home Page Title', async ({ loggedInPage }) => {
    await expect(loggedInPage).toHaveTitle('Home - Example');
  });

  test('Check Profile Button Visible', async ({ loggedInPage }) => {
    const profileBtn = loggedInPage.getByRole('button', { name: 'Profile' });
    await expect(profileBtn).toBeVisible();
  });

});

