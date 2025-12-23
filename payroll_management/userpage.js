
class userpage{
    constructor(page){
           this.newuserbutton=page.locator('//button[@id="new_user"]')
           this.actiondropdown=page.locator('//button[@data-toggle="dropdown"]')
           this.userlink=page.locator('//a[@href="index.php?page=users"]')
    }
    
    async userlinkclick(){
        await this.userlink.click()
        await this.newuserbutton.click()
    }
  
}

export default userpage