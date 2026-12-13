const {test,expect}=require('@playwright/test');
test('the app loads without errors and shows the first screen',async({page})=>{
  const errs=[];
  page.on('pageerror',e=>errs.push(String(e)));
  page.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await page.goto('/');
  await expect(page.locator('#app')).not.toBeEmpty();
  await page.screenshot({path:'test-results/first-screen.png',fullPage:true});
  expect(errs).toEqual([]);
});
test('a challenge link opens a question',async({page})=>{
  await page.goto('/');
  const id=await page.evaluate(()=>dailyQ().id);
  await page.goto('/#c='+encodeURIComponent(id));
  await expect(page.locator('#app')).not.toBeEmpty();
  await page.screenshot({path:'test-results/challenge.png',fullPage:true});
});
