import {test} from "@playwright/test"

test.slow("test annotation",async({page})=>{
       //test.slow()
       //console.log("test 1");
       await page.goto("srserh")
})

test("test 2",async({browserName})=>{
   console.log('test 2');
    //test.skip(browserName==="firefox")
})

test("test 3",async()=>{
console.log("test 3");

})

//skip

//describe
// test.describe(()=>{

// test("chromium",async({page})=>{await page.goto("https://www.google.com/")})
// test("Microsoftedge",async({page})=>{await page.goto("https://www.google.com/")})})


// test.describe('login',async()=>{
//       test("valid cred"),()=>{
//         console.log("hi");
//           test.setTimeout(5000)
//       }


//        test("Invalid cred"),()=>{
           
//       }
      


// })

//SetTimeOut

// test("timeout",async()=>{
//     test.setTimeout(0.1000)
//     console.log("hi");
    
// })

test.slow('my test', async ({ page }) => {
    // test steps...
});
