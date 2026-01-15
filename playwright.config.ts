import { defineConfig, devices } from '@playwright/test';


export default defineConfig({
  testDir: './tests',

  /* Timeouts globales */
  timeout: 60*1000,
  expect: {
    timeout: 10*1000,
  },
  
  /* Retry ideal para CI */
  retries: process.env.CI ? 2 : 0,

  /* Salida de paralelismo controlado */
  workers: process.env.CI ? 2 : 4,

  /* Reporter */
  reporter: [
    ['line'],
    ['html', {open: 'never'}]
  ],
  /* Configuraciòn base */
  use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com/',
    headless: true,
    viewport: {width: 1336, height: 768},
    /* Evidencias */
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    /* Timeouts por accion */
    actionTimeout: 15 * 1000,
    navigationTimeout: 30 * 1000,
    ignoreHTTPSErrors: true
  },

  /* Navegadores */
  projects: [
    // {
    //   name: 'chromium',
    //   use: { ...devices['Desktop Chrome'] },
    // },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    {
       name: 'webkit',
       use: { ...devices['Desktop Safari'] },
   },
  ],
});
