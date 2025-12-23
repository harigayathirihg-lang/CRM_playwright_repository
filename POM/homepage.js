class homepage{
    constructor(page){
        this.createticketlink=page.getByRole('link',{name:' Create Ticket'})
        this.viewticketlink=page.getByRole('link',{name:' View Ticket'})

    }
}

export default homepage