import {Locator, Page} from '@playwright/test'
export class ProfilePage{
    page: Page;
    profile: Locator;
    myProfile : Locator;
    firstname: Locator;
    lastname: Locator;
    male: Locator;
    female: Locator;
    email: Locator;
    mobilenumber: Locator;

    constructor(page: Page){
        this.page = page;
        //
        this.profile = page.getByTitle('Sandeep')
        this.myProfile = page.getByTitle('My Profile');

        this.firstname = page.locator("[name='firstName']");
        this.lastname =  page.locator("[name='lastName']");
        this.male = page.locator("[for='Male']");
        this.female = page.locator("[for='Female']");
        this.email = page.locator("[name='email']");
        this.mobilenumber = page.locator("[name='mobileNumber']");
    }

    async mouseHover(){
        await this.profile.hover();
    }

    async clickOnMyProfile(){
        await this.myProfile.click();
    }

    async getFirstName() : Promise<string | null>{
        return await this.firstname.inputValue()
    }
    async getLastname(): Promise<string | null>{
        return await this.lastname.inputValue()
    }

    async getMaleStatus(){
        return await this.male.isChecked()
    }

    async getFealeStatus(){
        return await this.female.isChecked()
    }
    async getEmail() : Promise<string | null>{
        return await this.email.inputValue();
    }

    async getPhoneNumber(): Promise<string | null>
    {
        return await this.mobilenumber.inputValue();
    }

}