//search for tokyo olympics, select the 1st link, scroll till (Featured Athletes),click on All Athletes,go to Medalists,write a xpath to find 
//Number of Gold medals won by (Emma Mckeon)


import {test} from "@playwright/test"

test('tokyo_olympics',async({page})=>{
      await page.goto('https://www.google.com/')
      await page.locator('#APjFqb').fill('tokyo olympics')
      await page.locator('//div[@aria-label="tokyo olympics"]').click()
      await page.locator("//h3[@id='_Q-A2afKyO8P81e8PoJTNiQM_104']").click()
      await page.locator("//a[text()='Athletes']").first().click()
      await page.pause(3000)
    
    })