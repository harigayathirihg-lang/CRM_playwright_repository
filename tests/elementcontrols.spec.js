import {test} from "@playwright/test"

test("webelements controls",async({page})=>{
        // await page.goto("https://demoapps.qspiders.com/ui?scenario=1/")
        // await page.getByRole("textbox",{name:'name'}).fill("zoneid")
        // //input value
        // let value=await page.getByRole("textbox",{name:'name'}).inputValue()
        // console.log(value);
    //     await page.getByRole("textbox",{name:'email'}).type("123@gmail.com");
    //     await page.getByRole("textbox",{name:"password"}).fill("1233456")
    //     await page.getByRole("button",{name:"Register"}).click()
    //     // await page.waitForTimeout(2000)
    //     // await page.pause(3000)
    //    let id= await page.getByRole("link",{name:'Text Field'}).textContent();
    //    console.log(id)
    //all text contents
    //    let cont= await page.locator('//section[@class="poppins text-[14px]"]').allTextContents()
    //    console.log(cont);

    //get attribute
    //element.getattribute("att_name")
    //    let att=await page.locator("#name").getAttribute("name")
    //    console.log(att);

    //all()
    // await page.goto("https://www.flipkart.com/")
    // let all=await page.locator('//div[@class="css-175oi2r"]').all()
    // console.log(all)
    // await page.locator('//section[@class="poppins text-[14px]"]').first().waitFor()
    // let a=await page.locator('//section[@class="poppins text-[14px]"]').all()
    // console.log(a);


    //isvisible()
    //page.locator("selector").isvisible()
    // await page.locator("#name").waitFor()
    // let visible=await page.locator("#name").isVisible()
    // console.log(visible);

    // await page.locator("#name").fill("hari")
    // let visible1=await page.locator("#name").isVisible()
    // console.log(visible1);

    //   await page.locator("#name").fill("hari")
    // let enabled=await page.locator("#name").isEditable()
    // console.log(enabled);
     
    // await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
    //  await page.locator('//button[@id="btn"]').click()
    // let edit= await page.locator('//button[@id="btn"]').isEditable()
    // console.log(edit);

    //isheckable
    // await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
    // await page.locator('#domain_a').waitFor()
    // let button =await page.locator("#domain_a").isChecked()
    // console.log(button);


    //waitfor()
    await page.goto("https://demoapps.qspiders.com/ui/toggle?sublist=0")
    await page.locator("span").nth(1).waitFor({state:'attached',timeout:30000})

})