
class landingpage{
    constructor(page){
        this.signupbutton=page.getByRole('button', { name: 'Sign Up' })
        this.loginbutton=page.getByRole('button',{name:'Login'})
        this.searchtextbox=page.getByPlaceholder('Search for a Book , Author Or Category')
        this.ncertbookslink=page.locator('//img[@class="img-responsive center-block" and @src="img/offers/3.png"]')
        this.logoutlink=page.locator('(//a[@class="btn btn-lg" ])[3]')
        this.businessmanagement=page.locator('//a[@href="Product.php?value=Business%20and%20Management"]')
        this.regionalbookslink=page.locator('(//a[@href="Product.php?value=Regional%20Books"])[2]')
        this.chetanbhagatlink=page.locator('(//div[@class="col-sm-6 col-md-3 col-lg-3"])[5]')
        this.likealovelink=page.locator('//img[@class="book block-center img-responsive"]')
        this.cartbutton=page.getByText('Cart')
        this.askquerybox=page.getByRole('button',{name:'Ask query'})
        this.querybox=page.locator('//h4[@class="modal-title"]')
        this.searchtextfield=page.getByPlaceholder('Search for a Book , Author Or Category')
        this.twitterlink=page.getByTitle('Twitter')
        this.languagelink=page.locator('(//img[@class="img-responsive center-block"])[1]')
        this.pinterestlink=page.getByTitle('Pinterest')
    }
    
     regionalbooks(){
        return this.regionalbookslink.click()
    }

    signup(){
        return this.signupbutton.click()
    }
    
    login(){
        return this.loginbutton.click()
    }

    

}



export default landingpage