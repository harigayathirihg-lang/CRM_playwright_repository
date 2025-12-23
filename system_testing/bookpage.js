class bookpage{
        constructor(page){
            this.quantitydropdown=page.locator('//select[@id="quantity"]')
            this.addtocartbutton=page.locator('//a[@id="buyLink"]')
            this.book=page.locator('//img[@class="book block-center img-responsive"]')
        }
}

export default bookpage