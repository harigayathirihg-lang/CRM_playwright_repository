// fixtures/loginFixture.js
import { test as base } from '@playwright/test';
import loginpage from '../payroll_management/loginpage.js'
import userpage from '../payroll_management/userpage.js';
import newuser from '../payroll_management/newuser.js';
import data from '../testdata/payroll_login.json'
import login from '../payroll_management/loginpage.js';

export let page=base.extend({
    loggedinpage:async({page},use)=>{
        let login=new loginpage(page)
        await login.navigate()
        await login.login(data.username,data.password)
        await use(page)
    }

    
})
