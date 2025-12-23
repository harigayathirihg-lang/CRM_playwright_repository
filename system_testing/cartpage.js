class cartpage{
    constructor(page){
        this.placeorderbutton=page.locator('(//a[@class="btn btn-lg"])[3]')
        this.logout=page.locator('(//a[@class="btn btn-lg"])[1]')
        this.removebutton=page.locator('//a[@href="cart.php?remove=BUS-1"]')
        this.dosomeshoppingcartbuttom=page.locator('(//a[@href="index.php"])[2]')
        this.gobackshoppingbutton=page.getByText('Continue Shopping')
    }
}

export default cartpage