import {test as base, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { DashboardPage } from '../../pages/dashboard.page';

export const test = base.extend({
    page: async ({ page }, use) =>{
        const loginPage = new LoginPage(page);
        const dashboardPage = new DashboardPage(page);
        await loginPage.goto();
        await loginPage.loginWithValidCredentials();
        await dashboardPage.verifyDashboardVisible();

        await use(page);
    },
});

export { expect };