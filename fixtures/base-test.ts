import {test as base} from '@playwright/test';
import { LoginPage } from '../pageobjects/LoginPage';
import { ProfilePage } from '../pageobjects/profilePage';

//const loginData = require('../testdata/login.json')
import profileTestData from '../testdata/profile.json';

type MyFixtures = {
    loginPage:LoginPage;
    profilePage: ProfilePage;
    profileTestData: typeof profileTestData;
}

export const test = base.extend<MyFixtures>({
    loginPage: async({page}, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

    profilePage: async({page}, use)=>{
        const profilePage = new ProfilePage(page);
        await use(profilePage);
    },

    profileTestData: async({}, use)=>{
        await use(profileTestData);
    }
});