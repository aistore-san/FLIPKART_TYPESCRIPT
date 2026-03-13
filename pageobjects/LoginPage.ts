
import { expect, type Locator, type Page } from '@playwright/test';
export class LoginPage{

    page:Page;
    username:Locator;
    requestOTP:Locator;

     constructor(page: Page){
        this.page=page
        this.username = page.locator("#//input[@class='c3Bd2c yXUQVt']");
        this.requestOTP = page.getByRole('button').filter({ hasText: 'Request OTP'})
    }

    async goto(url:string){
        await this.page.goto(url)
        await this.page.waitForLoadState('networkidle');
    }

    async login(username : string){
        await this.username.fill("sandeep.beam@gmail.com");
        await this.requestOTP.click();
        await this.page.pause();
    }
}