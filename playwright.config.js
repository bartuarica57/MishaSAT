const {defineConfig,devices}=require('@playwright/test');
module.exports=defineConfig({
  testDir:'tests/browser',
  use:{baseURL:'http://localhost:4173',...devices['Pixel 7']},
  webServer:{command:'npx --yes serve www -l 4173',port:4173,reuseExistingServer:true},
});
