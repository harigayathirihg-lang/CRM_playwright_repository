import {test} from "@playwright/test"

test('dropdown',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/dropdown')
    await page.locator('#select3').selectOption({value:'India'})
    await page.locator('#select5').selectOption({label:'Tamil Nadu'})
    await page.locator('select[fdprocessedid="jbfimf"]').selectOption('Coimbatore')

    await page.waitForTimeout(3000)
})

test('multi-select-dropdown',async({page})=>{
      await page.goto('https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1')
    //   await page.locator('#select-multiple-native').selectOption([{value:'Mens Cotton Jacket'},{value:'Mens Casual Slim Fit'},{value:'White Gold Plated Princess'}])
    await page.locator('#select-multiple-native').selectOption([{index:3},{index:5}])
      await page.getByText('Add').click()
      await page.waitForTimeout(3000)
})

test.only('custom-dropdown',async({page})=>{
    await page.goto('https://www.flipkart.com/')
    await page.locator("//span[text()='Login']").hover()
    await page.waitForTimeout(2000)
//     let options=await page.locator("//a[@class='yx2hEq']").all()
//     for(let opt of options){
//         let text=await opt.textContent()
//         if(text.includes('Wish')){
//             await opt.click()
//         }
//     }
// await page.waitForTimeout(2000)
// await page.getByText('Wishlist').click()
   

//variable attached for text
   let text='Flipkart Plus Zone'
   await page.locator(`//a[@class="yx2hEq" and text()="${text}"]`).click()
   await page.waitForTimeout(2000)

})