import {expect, test} from "@playwright/test"

test("non-retrying",async({page})=>{
    //  await page.goto("https://demoapps.qspiders.com/ui/print?sublist=0")
    //  //toBe-->to compare the values
    //  let ele=await page.getByText("Write a script to handle Print popup?").nth(1).textContent()
    //  await expect(ele).toBe("Write a script to handle Print popup?")

     //toBeCloseTo
    //  let ele1=await page.locator('//li[@class="cursor-pointer bg-orange-300 hover:bg-orange-200 px-3 py-1 rounded"]').nth(1).textContent()
    //  await expect.soft(ele1).toBeCloseTo('3')//values must be in numbers only

     //toContain
     await page.goto("https://demoapps.qspiders.com/ui/datePick?sublist=0")
     await page.getByPlaceholder("Select A Date").click()
    //  let date=await page.locator("//div[@class='react-datepicker']").innerText()
    //  await expect(date).toContain('Previous Month')

     //tocontain[number]
     await page.locator('//div[@aria-selected="false"]').first().waitFor()
     let ele2=await page.locator('//div[@aria-selected="false"]').allTextContents()
     await expect(ele2).toContain('3','45')

     //toContainEqual

     await expect(ele2).toContainEqual('3','4')

     //toHaveLength

     await expect(ele2).toHaveLength(35)

     //toHaveProperty
     await page.goto("https://www.amazon.in/")
    //  let a=await page.locator('//script[@type="text/javascript"])[28]').waitFor()
    //  await expect(a).toHaveProperty('key','PreNav')
     
    //  await page.getByLabel('Search Amazon.in').fill('oven')
    //  await page.locator('#nav-search-submit-button').click()
    //  await page.locator('//script[@type="text/javascript"])[30]').waitFor()
    //  let ele3=await page('//script[@type="text/javascript"])[30]').allTextContents()
    //  await expect(ele3).toHaveProperty({key:'PreNav'})
     
    //toBeUndefined
    let A
     await expect(A).toBeUndefined()

    //toBeDefined
    let b=20
    await expect(a).toBedefined()

})