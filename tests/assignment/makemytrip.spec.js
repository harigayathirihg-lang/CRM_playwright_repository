//Go to makeMyTrip application, go to departure, write a xpath to select date, of month January 2024  (24).


import {test} from "@playwright/test"

test('makemytrip',async({page})=>{
      await page.goto('https://www.makemytrip.com/')
      await page.locator('//span[@class="commonModal__close"]').click()
      await page.locator("//*[local-name()='img' and @alt='minimize']").click()
      await page.locator('//div[@class="fsw "]').click()
      await page.locator('//span[@class="lbl_input appendBottom10" and text()="Departure"]').click()
      await page.locator('(//div[@class="dateInnerCell"])[55]/ancestor::div[@class="DayPicker-Month"]/descendant::div[@aria-label="Sat Jan 24 2026"]').click()
    })