import {test} from "@playwright/test"

test("browser controls",async({page})=>{
       await page.goto("https://www.google.com/")
       let size1=await page.viewportSize();
       console.log(size1);//getting the old size
       await page.setViewportSize({width:1000,height:500})//setting new size for browser
       let size=await page.viewportSize();
       console.log(size);//getting the new size
       let title=await page.title()
       console.log(title)//printing the title of the webpage
       console.log(await page.title())

       // pageurl
       await page.goto("https://www.amazon.in/");
       console.log(await page.url())
       console.log(await page.title())

})


// test("browser controls",async({browser})=>{
//        let context=await browser.newContext()
//        let page= await context.newPage()
//        console.log(await context.cookies());
//        await page.goto("https://www.google.com/")
//        console.log(await context.cookies());
// })

//chromium launch 
// import {chromium,firefox,test} from "@playwright/test"

// test("browser controls",async({})=>{
//        let browser=await firefox.launch()
//        let context=await browser.newContext();
//        let page=await context.newPage();
//        await page.goto("https://www.google.com/")
// })


//screenshot
test.only("screenshot",async({page})=>{
       await browser.close()
      await page.goto("https://www.google.com/");
//       await page.screenshot({path:"screenshot/ss.png"})
      let time= new Date().getTime()
      await page.screenshot({path:`screenshot/-page ${time}.png`});
})

