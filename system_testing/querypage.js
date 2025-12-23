class querypage{
    constructor(page){
        this.nametextbox=page.getByPlaceholder('Your Name')
        this.emailtextbox=page.getByPlaceholder('abc@gmail.com')
        this.querytextarea=page.getByPlaceholder('Your Query')
        this.submitbutton=page.getByRole('button',{name:'Send Query'})
    }
}

export default querypage