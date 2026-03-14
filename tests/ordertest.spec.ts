import { expect } from 'playwright/test';
import {test} from '../fixtures/base-test';
const filePath = process.cwd()+'//playwright//.auth'+ '//loginstate.json';

test.use({storageState: filePath})

test('validate order', async ( { page, loginPage, orderPage, profilePage }) => {
    await loginPage.goto("https://www.flipkart.com/")
    await profilePage.mouseHover();
    await orderPage.visitOrder();
    await page.waitForURL('https://www.flipkart.com/account/orders?link=home_orders')
    expect(await orderPage.myorders.isVisible()).toBeTruthy();
    //await page.pause()
    await orderPage.selectOntheWay();
    expect(await orderPage.isOntheWaySelected()).toBeTruthy();
    const results = await orderPage.getOnTheWayOrdersCount();
    //let count = Number(results.split(" ")[0]);
    let count = Number(results?.match(/\d+/)?.[0] ?? 0);
      expect(count).toBe(1)
    
    
})