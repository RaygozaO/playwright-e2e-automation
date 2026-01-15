import { Page, Locator } from "@playwright/test";

export class PimPages {
    readonly page: Page;
    readonly pimMenu: Locator;
    readonly addEmployeeButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.pimMenu = page.locator('a[href*="pim"]').first();
        this.addEmployeeButton = page.locator('button:has-text("Add")')
    }
    async goToPim(){
        await this.pimMenu.click();
    }
    async clickAddEmployee(){
        await this.addEmployeeButton.click();
    }
}