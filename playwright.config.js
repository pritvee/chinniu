import {defineConfig,devices} from '@playwright/test';
export default defineConfig({
 testDir:'./tests',timeout:45000,
 use:{baseURL:'http://127.0.0.1:5173',channel:'chrome',trace:'retain-on-failure'},
 projects:[
  {name:'desktop',use:{...devices['Desktop Chrome'],channel:'chrome',viewport:{width:1440,height:900}}},
  {name:'mobile',use:{...devices['Pixel 7'],channel:'chrome'}}
 ],
 webServer:{command:'npm run dev -- --host 127.0.0.1',url:'http://127.0.0.1:5173',reuseExistingServer:true,timeout:30000}
});
