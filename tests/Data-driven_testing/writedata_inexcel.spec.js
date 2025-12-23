import {test} from "@playwright/test"
import excel from "exceljs"
import path from "path"


test('writedata',async({page})=>{
    let Workbook=new excel.Workbook()
    await Workbook.xlsx.readFile(path.join(__dirname,'../../testdata/exceldata.xlsx.xlsx'))
    let sheet =await Workbook.getWorksheet("Sheet5")
    if(!sheet){
        sheet=Workbook.addWorksheet('Sheet5')
    }
    sheet.getRow(1).getCell(1).value='hello'
    await Workbook.xlsx.writeFile(path.join(__dirname,'../../testdata/exceldata.xlsx.xlsx'))
})

test.only('writedata_in amazon',async({page})=>{
    let Workbook=new excel.Workbook()
    await Workbook.xlsx.readFile(path.join(__dirname,'../../testdata/exceldata.xlsx.xlsx'))
    let sheet =await Workbook.getWorksheet("Sheet6")
    if(!sheet){
        sheet=Workbook.addWorksheet('Sheet6')
    }
    await page.goto('https://www.amazon.in/')
    await page.locator('//input[@id="twotabsearchtextbox"]').fill('shoes')
    await page.locator('//div[@class="s-suggestion-container"]').first().waitFor(2000)
    let allopt=await page.locator('//div[@class="s-suggestion-container"]').allTextContents()
    console.log(allopt);
    for(let text of allopt){
    let i=allopt.indexOf(text)
    // sheet.getRow(1).getCell(i+1).value=text
    sheet.getRow(i+1).getCell(1).value=text
}
    await Workbook.xlsx.writeFile(path.join(__dirname,'../../testdata/exceldata.xlsx.xlsx'))
})

