import { expect, Page } from '@playwright/test';

export class phpLoginPage {

constructor(
private page: Page
) {}



async openApp() {

await this.page.goto('https://phptravels.net/flights');


}
async signup() {
if(await this.page.locator('#acknowledgeDemoWarning').isVisible)
    await this.page.locator('#acknowledgeDemoWarning').click()
const customerSignup=this.page.locator(':text-is("Customer Signup")')
await this.page.locator('span').filter({ hasText: 'expand_more' }).first().click()
await this.page.locator('span').filter({ hasText: 'expand_more' }).first().hover({force:true})

await expect(customerSignup).toBeVisible()
customerSignup.click()
await this.page.pause()

    }

async login() {

console.log(
'Entering credentials');


// Example
await this.page.fill('','standard_user');
await this.page.fill("//input[@id='password']",'secret_sauce');
await this.page.click('input[name="login-button"]');



}
}