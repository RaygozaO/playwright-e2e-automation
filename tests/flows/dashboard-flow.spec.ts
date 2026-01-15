import { test, expect } from '../fixtures/test-fixture';
import { DashboardPage } from '../../pages/dashboard.page';

test('Usuario accede al dashboard', async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  await dashboardPage.verifyDashboardVisible();
});
