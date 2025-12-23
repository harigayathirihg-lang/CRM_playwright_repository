class ncertbookspage{
    constructor(page){
          this.chemistrybook=page.locator('(//img[@class="book block-center img-responsive"]/following-sibling::hr)[6]')
    }
}

export default ncertbookspage