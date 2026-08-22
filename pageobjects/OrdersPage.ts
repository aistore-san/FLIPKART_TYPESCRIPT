import {expect, Locator, Page} from '@playwright/test'

export class OrdersPage{
    page:Page;
    order:Locator;
    myorders:Locator;
    ontheway:Locator;
    onthewayCount:Locator;
    clearAll:Locator;
    //This is constructor
    constructor(page:Page){
        this.page=page;
        this.order=page.getByText('Orders');
        // this.myorders= page.getByRole('link').filter({hasText: 'My Orders'});
        this.myorders= page.locator('[href="/account/orders?link=home_orders"]');
        this.ontheway= page.locator("//div[@data-val='On_the_way']//div[@class='ybaCDx']")
        this.clearAll= page.getByText('Clear all');
        this.onthewayCount =  page.locator('.Xt3e31');
    }

    async visitOrder(): Promise<void> {
        await this.order.click();
        await this.page.waitForLoadState('networkidle');
    }

    async selectOntheWay(): Promise<void> {
        return await this.ontheway.check();
    }

    async isOntheWaySelected(): Promise<boolean | null>{
        return await this.clearAll.isVisible()
    }

    async getOnTheWayOrdersCount(): Promise<string |null> {
        const count = await this.onthewayCount.textContent();
        return count  ?? ""
    }

}