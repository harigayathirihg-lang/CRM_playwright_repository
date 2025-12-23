class signin{
    constructor(page){
        this.emailtextfield=page.locator('#txtusername');
        this.passwordtextfield=page.locator('#txtpassword')
        this.submitbutton=page.locator('//button[@name="login"]')
        
    }
}


export default signin