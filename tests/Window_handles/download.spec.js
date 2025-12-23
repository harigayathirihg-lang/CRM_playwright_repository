import { test } from "@playwright/test"
import path from "path"
import fs from "fs"

test('downloading',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0')
    await page.getByRole('textbox',{name:'Enter text here'}).fill('Download this text')
    let [download]=await Promise.all([
         page.waitForEvent('download'),
         page.getByRole('button',{name:'Download'}).click()
    ])
    console.log(await download.path())
})

test('downloading2',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0')
    await page.getByRole('textbox',{name:'Enter text here'}).fill('Download this text')
    await page.getByRole('textbox',{name:'fileName'}).fill('filename.txt')
    let [download]=await Promise.all([
         page.waitForEvent('download'),
         page.getByRole('button',{name:'Download'}).click()
    ])
    let folder='C:/Users/gopin/OneDrive/Desktop/Playwright/downloadedfile'
    let filename=await download.suggestedFilename()
    // await download.saveAs(path.join(__dirname,"../../download",filename))
    await download.saveAs(path.join(folder,filename))
    // console.log(await download.path())
})


test.only('downloading_in_folder',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0')
    await page.getByRole('textbox',{name:'Enter text here'}).fill('Download this text')
    await page.getByRole('textbox',{name:'fileName'}).fill('filename.txt')
    let [download]=await Promise.all([
         page.waitForEvent('download'),
         page.getByRole('button',{name:'Download'}).click()
    ])
    let foldername="C:/Users/gopin/OneDrive/Desktop/downloads"
    let filename=await download.suggestedFilename()
    await download.saveAs(path.join(foldername,filename))
    let fullpath=path.join(foldername,filename)
    // console.log(await download.path());

//validating the folder based on  files in it
    if(fs.existsSync(fullpath)){
        console.log(`file exists:${fullpath}`);
    }
    else{
        console.log("file is not stored in this folder");
    }
})




