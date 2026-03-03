const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  use: {
    baseURL: 'https://admin.internal.example.com',
    storageState: 'fixtures/auth_state.json',
    screenshot: 'only-on-failure',
  },
});
