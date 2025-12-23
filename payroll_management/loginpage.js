class login{
    constructor(page){
        this.page=page
        this.usernametextarea=page.locator('//input[@id="username"]')
        this.passwordtextarea=page.locator('//input[@id="password"]')
        this.loginbutton=page.getByRole('button',{name:'Login'})
    }
    
    async navigate(){
        await this.page.goto('http://49.249.28.218:8081/TestServer/Build/Payroll_Management_System/login.php')
    }
    async login(username,password){
        await this.usernametextarea.fill(username)
        await this.passwordtextarea.fill(password)
        await this.loginbutton.click()
    }
  

}

export default login