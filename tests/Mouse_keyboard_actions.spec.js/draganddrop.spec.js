import {test} from "@playwright/test"

test('draganddrop',async({page})=>{
     await page.goto('https://demoapps.qspiders.com/ui/dragDrop?sublist=0')
     await page.locator('//div[@class="cursor-move bg-orange-600 w-36 h-11 p-3 text-white absolute react-draggable"]').hover()
      await page.mouse.down()
      await page.mouse.move(100,300)
      await page.mouse.up()
})  

test.only('dragndropby',async({page})=>{
     //mouse actions
     await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2')
     // await page.locator('//div[contains(text(),"Mobile Charger")]').hover()
     // await page.mouse.down()
     // await page.waitForTimeout(3000)
     // await page.locator('//div[@class="drop-column  min-h-[200px] bg-slate-100"]').hover()
     // await page.mouse.up()
     // await page.waitForTimeout(3000)


     //drag and drop by locations
     //bounding box()
     // await page.locator('//div[contains(text(),"Mobile Charger")]').hover()
     // await page.mouse.down()
     // await page.waitForTimeout(3000)
     // let box=await page.locator('//div[@class="drop-column  min-h-[200px] bg-slate-100"]').boundingBox()
     // await page.mouse.move(box.x,box.y)
     // await page.waitForTimeout(3000)
     // await page.mouse.up()

     //dragto method()
     let source=await page.locator('//div[contains(text(),"Mobile Charger")]')
     let target=await page.locator('//div[@class="drop-column  min-h-[200px] bg-slate-100"]')
     await source.dragTo(target)
})