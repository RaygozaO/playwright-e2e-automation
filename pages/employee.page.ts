import { Page, Locator, expect } from "@playwright/test";

export class EmployeePage {
    readonly page: Page;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly saveButton: Locator;
    readonly personalDetailsHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.locator('input[name="firstName"]');
        this.lastNameInput = page.locator('input[name="lastName"]');
        this.saveButton = page.locator('button:has-text("Save")');
        this.personalDetailsHeader = page.locator('h6:has-text("Personal Details")');
    }
    async createEmployee(firstName: string, lastName: string){
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.saveButton.click();
    }
    async verifyEmployeeCreated(){
        await expect(this.personalDetailsHeader).toBeVisible();
    }

}