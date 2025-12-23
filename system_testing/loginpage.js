class loginpage{
    constructor(page){
        this.emailtextfield=page.locator('//input[@name="login_username"]')
        this.passwordtextfield=page.locator('//input[@name="login_password"]')
        this.signinbutton=page.getByRole('button',{name:'Sign in'})
    }
}

export default loginpage