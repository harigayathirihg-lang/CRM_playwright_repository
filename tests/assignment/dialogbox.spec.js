//go to https://testpages.eviltester.com/styled/alerts/alert-test.html handle alert, confirm, prompt box & validate the messages

import { test, expect } from "@playwright/test"

test('dialog', async ({ browser }) => {
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto('https://testpages.eviltester.com/styled/alerts/alert-test.html')
    await page.on('dialog', async (dialog) => {
        if (dialog.type() == 'alert') {
            await dialog.accept()
        } else if (dialog.type() == 'confirm') {
            console.log(dialog.message());
            await dialog.accept()
        } else if (dialog.type() == 'prompt') {
            await console.log(dialog.defaultValue())
            await dialog.accept('abcde')
            console.log(dialog.message());
        }
    })

    await page.getByRole('button', { name: 'Show alert box' }).click()
    await expect(page.locator('//p[@id="alertexplanation"]')).toContainText('You triggered and handled the alert')
    await page.getByRole('button', { name: 'Show confirm box' }).click()
    await expect(page.locator('//p[@id="confirmexplanation"]')).toContainText('You clicked OK, confirm returned ')
    await page.getByRole('button', { name: 'Show prompt box' }).click()
    await expect(page.locator('//p[@id="promptexplanation"]')).toContainText("You clicked OK. 'prompt' returned abcde")

})