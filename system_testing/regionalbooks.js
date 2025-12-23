class regionalbooks{
    constructor(page){
        this.mantrabooklink=page.locator('(//img[@class="book block-center img-responsive"])[4]')
        this.quantity=page.locator('//select[@id="quantity"]')
        this.addtocart=page.locator('//a[@class="btn btn-lg btn-danger"]')
        this.selectdropdown=page.locator('//select[@id="select"]')
        this.book=page.locator('(//img[@class="book block-center img-responsive"])[1]')
    }
}

export default regionalbooks