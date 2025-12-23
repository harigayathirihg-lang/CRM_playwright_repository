import {test} from "@playwright/test"
import excel from 'exceljs'
import path from "path"

test('read-excel',async({page})=>{
        let book=new excel.Workbook()
        await book.xlsx.readFile(path.join(__dirname,"../../testdata/exceldata.xlsx.xlsx"))
        let Sheet1=await book.getWorksheet("Sheet1")
        let data=await Sheet1.getRow(1).getCell(1) //empty
        console.log(data);

})

test('read-excel1',async({page})=>{
        let book=new excel.Workbook()
        await book.xlsx.readFile(path.join(__dirname,"../../testdata/exceldata.xlsx.xlsx"))
        let Sheet1=await book.getWorksheet("Sheet1")
        let data=await Sheet1.getRow(1).getCell(1).value
        console.log(data);

})

test('multiple-data',async({page})=>{
    let book=await new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,'../../testdata/exceldata.xlsx.xlsx'))
    let Sheet2=await book.getWorksheet("Sheet2")
    for(let row=1;row<=Sheet2.actualRowCount;row++){
        for(let column=1;column<=Sheet2.actualColumnCount;column++){
            let data=Sheet2.getRow(row).getCell(column).value
            console.log(data);
        }
    }})

 test.only('real-time',async({page})=>{
    let book=await new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,'../../testdata/exceldata.xlsx.xlsx'))
    let Sheet2=await book.getWorksheet("Sheet2")
    let alldata=[]
    for(let row=1;row<=Sheet2.actualRowCount;row++){
        let r=await Sheet2.getRow(row)
        let url=await r.getCell(1).toString()
        let Username=await r.getCell(2).toString()
        let Pswd=await r.getCell(3).toString()
        alldata.push({url:url,Username:Username,Pswd:Pswd})
    }
    console.log(alldata);
    for(let d of alldata){
     await page.goto(d.url)
     await page.getByRole('link',{name:'Small CRM'}).click()
     let p2=page.waitForEvent('popup')
     let page2=await p2
     await page2.getByRole('link',{name:'Admin'}).click()
     await page2.locator('#txtusername').fill(d.Username)
     await page2.locator('#txtpassword').fill(d.Pswd)
     await page2.getByRole('button',{name:'Login'}).click()
     await page2.close()
    }
     await page.waitForTimeout(3000)
})