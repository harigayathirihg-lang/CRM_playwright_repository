import {test} from "@playwright/test"
import smallcrmlogindata from '../../testdata/small_crm.json'
import smallcrmlogin from "../../POM/smallcrmlogin.js"
import landingpage from "../../POM/smallcrmlandingpage.js"
import signin from "../../POM/smallcrmsignin.js"
import homepage from "../../POM/homepage.js"
import createticket from "../../POM/createticket.js"


test('smallcrmlogin',async({page})=>{
    //object creations
        let landing=new landingpage(page) 
        let signuppage=new smallcrmlogin(page)
        let signinpage=new signin(page)
        let home=new homepage(page)
        let ticketcreate=new createticket(page)
        //variables
        let url=smallcrmlogindata.url
        let username=smallcrmlogindata.name
        let emailid=smallcrmlogindata.email
        let password=smallcrmlogindata.password
        let repass=smallcrmlogindata.repassword
        let contact=smallcrmlogindata.contactno
        let subject=smallcrmlogindata.subject
        let description=smallcrmlogindata.description
        //dialog handling
         page.on('dialog',async(dialog)=>{ 
            await dialog.accept()
            console.log(dialog.message())
        }) 
        //landing
        await page.goto(url)
        //signup
        await landing.usersignuplink.click()
        await signuppage.Usernametextfield.fill(username)
        await signuppage.emailidtextfield.fill(emailid)
        await signuppage.passwordtextfield.fill(password)
        await signuppage.repasswordtextfield.fill(repass)
        await signuppage.contactnotextfield.fill(contact)
        await signuppage.genderradiobutton.click()
        await signuppage.submitbutton.click()
        //signin
        await signinpage.emailtextfield.fill(emailid)
        await signinpage.passwordtextfield.fill(password)
        await signinpage.submitbutton.click()
        //homepage
        await home.createticketlink.click()
        //create ticket
        await ticketcreate.subjecttextfield.fill(subject)
        await ticketcreate.tasktypedropdown.selectOption({value:"billing"})
        await ticketcreate.prioritydropdown.selectOption({value:"important"})
        await ticketcreate.descriptiontextarea.fill(description)
        await ticketcreate.sendbutton.click()
        //alert message
        //view ticket
        await home.viewticketlink.click()
        //screenshot
        let date = new Date().getTime()
        await page.screenshot({path:`screenshot/tickets${date}.png`})
})