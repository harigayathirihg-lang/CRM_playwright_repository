import { test } from "@playwright/test"
import path from "path"

test.only('upload files', async ({ page }) => {
    //from playwright
    await page.goto('https://testautomationpractice.blogspot.com/')
    // console.log(__dirname);
    await page.locator('#singleFileInput').setInputFiles("C:/Users/gopin/OneDrive/Desktop/Playwright/uploadfiles/resume.txt")
    await page.getByRole('button', { name: 'Upload Single File' }).click()
    await page.waitForTimeout(3000)
    await page.locator('#multipleFilesInput').setInputFiles(["C:/Users/gopin/OneDrive/Desktop/Playwright/uploadfiles/resume.txt", 'C:/Users/gopin/OneDrive/Desktop/Playwright/uploadfiles/doc.xlsx'])
    await page.getByRole('button', { name: 'Upload Multiple Files' }).click()
    await page.waitForTimeout(3000)
})

test('upload files_withDIR', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('#singleFileInput').setInputFiles(path.join(__dirname, '../../uploadfiles/doc.xlsx'))
    await page.getByRole('button', { name: 'Upload Single File' }).click()
    await page.waitForTimeout(3000)
    let file1 = path.join(__dirname, '../../uploadfiles/doc.xlsx')
    let file = path.join(__dirname, '../../uploadfiles/resume.txt')
    await page.locator('#multipleFilesInput').setInputFiles([file1, file])
    await page.getByRole('button', { name: 'Upload Multiple Files' }).click()
    await page.waitForTimeout(3000)
})

test('upload files_from_system', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('#singleFileInput').setInputFiles("C:/Users/gopin/OneDrive/Desktop/abc.txt")
    //to unselect the file
    await page.locator('#singleFileInput').setInputFiles([])
    await page.getByRole('button', { name: 'Upload Single File' }).click()
    await page.waitForTimeout(3000)
    await page.locator('#multipleFilesInput').setInputFiles(["C:/Users/gopin/OneDrive/Desktop/abc.txt", "C:/Users/gopin/OneDrive/Desktop/cde.xlsx"])
    await page.locator('#multipleFilesInput').setInputFiles([])
    await page.getByRole('button', { name: 'Upload Multiple Files' }).click()
    await page.waitForTimeout(3000)
})

test('File Upload',async({page})=>{
    await page.goto('https://practice-automation.com/file-upload/')
    await page.waitForLoadState('load')
    await page.locator('#file-upload').setInputFiles("C:/Users/gopin/OneDrive/Desktop/cde.xlsx")
    await page.locator("#upload-btn").click()
    await page.waitForTimeout(3000)
})

