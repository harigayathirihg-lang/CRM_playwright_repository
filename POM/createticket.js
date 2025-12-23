class createticket{
    constructor(page){
        this.subjecttextfield=page.locator('input#subject')
        this.tasktypedropdown=page.locator('(//select[@class="form-control select"])[1]')
        this.prioritydropdown=page.locator('(//select[@class="form-control select"])[2]')
        this.descriptiontextarea=page.locator('//textarea[@name="description"]')
        this.sendbutton=page.locator('//input[@value="Send"]')
    }
}

export default createticket