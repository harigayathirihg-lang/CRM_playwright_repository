// Go to https://the-internet.herokuapp.com/ handle nested frames, file upload & file download

import { test } from "@playwright/test"
import path from "path"

test('nestedframes', async ({ browser }) => {
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto('https://the-internet.herokuapp.com/')
    await page.locator('//a[@href="/frames"]').click()
    await page.locator('a[href="/nested_frames"]').click()
    //top frame
    let frame_top = await page.frameLocator('//frame[@name="frame-top"]')
    //left-frame
    let frame_left = await frame_top.frameLocator('//frame[@src="/frame_left"]')
    let left_text = await frame_left.locator('body').innerText()
    console.log(await left_text);
    //middle
    let frame_middle = await frame_top.frameLocator('//frame[@src="/frame_middle"]')
    let middle_text = await frame_middle.locator('body').innerText()
    console.log(await middle_text);
    //right
    let frame_right = await frame_top.frameLocator('//frame[@src="/frame_right"]')
    let right_text = await frame_right.locator('body').innerText()
    console.log(await right_text);
    //bottom
    let bottom = await page.frameLocator('//frame[@src="/frame_bottom"]')
    let bottom_text = await bottom.locator('body').innerText()
    console.log(bottom_text);
    await page.goBack()
    //IFRAME
    await page.locator('a[href="/iframe"]').click()
    await page.getByLabel("Close").click()
    let iframe=await page.frameLocator('//iframe[@id="mce_0_ifr"]')
    let a=await iframe.locator('//body[@id="tinymce"]')
    let text=await a.locator('//p').innerText()
    console.log(text);
})


 test.only('upload_download',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/')
    await page.locator('//a[@href="/upload"]').click()
    await page.locator('#file-upload').setInputFiles("C:/Users/gopin/OneDrive/Desktop/abc.txt")
    await page.locator('//input[@value="Upload"]').click()

    await page.goBack()
    await page.goBack()
    await page.locator('//a[@href="/download"]').click()
    let [file]=await Promise.all([
    page.waitForEvent('download'),
    page.locator('//a[@href="download/test-image.png"]').click()])
    let folder="C:/Users/gopin/OneDrive/Desktop/downloads"
    await file.saveAs(path.join(folder,'image.png'))
    // console.log(await file.path())
})

