import { test } from '../fixtures/test-fixture';
import { PimPages } from '../../pages/pim.pages';
import { EmployeePage } from '../../pages/employee.page';

test('Flujo E2E Crear empleado', async ({ page }) =>{
    const pimPage = new PimPages(page);
    const employeePage = new EmployeePage(page);

    await pimPage.goToPim();
    await pimPage.clickAddEmployee();

    await employeePage.createEmployee('Chaneque', 'Ramirez');
    await employeePage.verifyEmployeeCreated();
});