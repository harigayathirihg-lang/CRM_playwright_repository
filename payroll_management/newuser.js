import data from "../testdata/payroll_login.json"
class newuser{
    constructor(page){
        this.page=page
        this.nametextfield=page.locator('//input[@id="name"]')
        this.usernametextfield=page.locator('#username')
        this.passwordtextfield=page.locator('#password')
        this.usertypedropdown=page.locator('//select[@id="type"]')
        this.savebutton=page.locator('//button[@id="submit"]')
    }
    
    async newusercreation1(name,username,password,usertype,savebutton){
        await this.nametextfield.fill(name)
        await this.passwordtextfield.fill(username)
        await this.usernametextfield.fill(password)
        await this.usertypedropdown.selectOption({value:usertype})
        await this.savebutton.click(savebutton)
}

}

export default newuser