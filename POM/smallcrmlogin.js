class SmallCRMsingup{
    constructor(page){
        this.Usersignupbutton=page.getByText('User Signup')
        this.Usernametextfield=page.locator('#name')
        this.emailidtextfield=page.locator('#email')
        this.passwordtextfield=page.locator('#password')
        this.repasswordtextfield=page.locator('#cpassword')
        this.contactnotextfield=page.locator('#txtpassword')
        this.genderradiobutton=page.locator('//input[@value="f"]')
        this.submitbutton=page.locator('//input[@class="btn btn-primary btn-cons pull-right"]')
    }
}

export default SmallCRMsingup