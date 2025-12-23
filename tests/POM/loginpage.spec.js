import {test} from '@playwright/test'
import loginpage from '../../POM/loginpage.js'
import logindata from '../../testdata/logindata.json'

test('login_page',async({page})=>{
     let login_page=new loginpage(page)
     let url=logindata.url
     let username=logindata.username
     let password=logindata.password
     //launch url
     await page.goto(url)
     //enter username
     await login_page.usernametextfield.fill(username)
     //enter pwd
     await login_page.passwordtextfield.fill(password)
     //click button submit
     await login_page.submitbutton.click()
})