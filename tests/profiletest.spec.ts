import { expect } from 'playwright/test';
import {test} from '../fixtures/base-test';
const filePath = process.cwd()+'//playwright//.auth'+ '//loginstate.json';

test.use({storageState: filePath})

test('validate profile', async ( { page, loginPage, profilePage, profileTestData }) => {
    await loginPage.goto("https://www.flipkart.com/")
    await profilePage.mouseHover();
    await profilePage.clickOnMyProfile();
    await page.waitForLoadState('networkidle');

    expect(await page.locator('.rpQu21').textContent(),"Name is not matching").toBe(profileTestData.firstname+" "+profileTestData.lastname);
    expect(await profilePage.getFirstName(), "First name is not mateching in profile page").toBe(profileTestData.firstname)
    expect(await profilePage.getLastname(),"Last name is not mateching in profile page").toBe(profileTestData.lastname)
    expect(await profilePage.getMaleStatus(),"Men is not selected").toBeTruthy();
    expect(await profilePage.getFealeStatus(),"Female is selected").toBeFalsy();
    expect(await profilePage.getEmail(),"Email is not matching in profile").toBe(profileTestData.email)
    expect(await profilePage.getPhoneNumber(),"Phone number is not matching").toBe(profileTestData.mobilenumber) 
})