import {test} from "@playwright/test"

test("getBy methods",async({page})=>{
    
    // await page.goto("https://demo.nopcommerce.com/login")
    // //placeholder
    // await page.getByLabel("Email:",{exact:false}).fill("123@gmail.com");
    
    // //pageholder
    // await page.getByPlaceholder("Search stor",{exact:false}).fill("computers");
    // // await page.getByText("Search").first().click()
    // //visible text
    // // await page.getByText("Electronics").click()
    // //alttext
    // await page.getByAltText("nopCommerce demo store",{exact:false}).click()
    
    //getBytitle
    // await page.goto("https://demo.nopcommerce.com/computers")
    // await page.getByTitle("Show products in category Desktops").first().click()

    //getByrole
    // await page.getByRole("link",{name:"Picture for category Desktops"}).click()
    // await page.getByRole("link",{name:' Notebooks '}).nth(1).click()
    // await page.waitForTimeout(3000)await page.locator('iframe[name="a-5561f6i7aykj"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
    await page.goto("https://www.saucedemo.com/")
    await page.getByTestId("username").fill("standard_user")
    await page.getByRole("textbox",{name:'Password'}).first().fill("secret_sauce")
     await page.getByRole("button",{name:'Login'}).click()


})