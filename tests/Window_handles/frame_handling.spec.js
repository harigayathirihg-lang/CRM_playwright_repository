import {test,expect} from "@playwright/test"

test('frames_handling',async({browser})=>{
      let context=await browser.newContext()
      let page=await context.newPage()
      await page.goto('https://ui.vision/demo/webtest/frames/')
      let frames=await page.frames()
      console.log(frames.length);
      for(let frame of frames){
        console.log(await frame.title())
      }
      console.log(await page.title());

      //ways to identify the frames

      //---------with url-------------
      let frame1=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
      await frame1.locator('//input[@name="mytext1"]').fill('aaaaaaaaa')
      await expect(frame1.locator('//input[@name="mytext1"]')).toHaveValue('aaaaaaaaa')

      //with name-------------------
      let frame2=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_2.html'})
      await frame2.locator('//input[@name="mytext2"]').fill('bbbbbb')

      //with locator
      let frame4=await page.frameLocator('//frame[@src="frame_4.html"]').locator('//input[@name="mytext4"]')
      await frame4.fill('abcde')

      //content frame
      let frame2_0=await page.locator('//frame[@src="frame_4.html"]').contentFrame()
      await frame2_0.locator('//input[@name="mytext4"]').fill('bcdef')

      //iframe handling
      let iframe= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'})
      await iframe.frameLocator('//iframe').locator('(//div[@class="AB7Lab Id5V1"])[2]').click()
})