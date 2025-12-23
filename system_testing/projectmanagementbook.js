class projectmanagementbook{
    constructor(page){
        this.addtocartbutton=page.locator('//a[@class="btn btn-lg btn-danger"]')
        this.projectmanagementbook=page.locator('(//img[@class="book block-center img-responsive"])[4]')

    }
}

export default projectmanagementbook