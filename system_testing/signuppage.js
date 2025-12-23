
class signuppage{
    constructor(page){
        this.usernametextfield=page.locator('//input[@name="register_username"]')
        this.passwordtextfield=page.locator('//input[@name="register_password"]')
        this.submitbutton=page.locator('(//button[@name="submit"])[2]')
    }
}

export default signuppage