import { Page, Locator, expect } from "@playwright/test";

export class DashboardPage{
    readonly page: Page;
    readonly headerTitle: Locator;
    readonly userDropdown: Locator;

    constructor(page: Page) {
        this.page = page;
        this.headerTitle = page.locator('h6');
        this.userDropdown = page.locator('.od-userdropdown-tab');
    }
    async verifyDashboardVisible(){
        await expect(this.headerTitle).toHaveText('Dashboard');
    }
    async logout(){
        await this.userDropdown.click();
        await this.page.locator('a:has-text("Logout)').click();
    }
}