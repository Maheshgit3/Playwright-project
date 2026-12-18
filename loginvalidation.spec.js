const {test,expect} = require("@playwright/test");

test('login Validation1',async({page})=>{

    await page.goto("https://freelance-learn-automation.vercel.app/login");
    await page.getByRole('button',{name: 'Sign in'}).click();
    await expect(page.locator(".errorMessage")).toHaveText("Email and Password is required");
    
})

test('login Validation2',async({page})=>{

    await page.goto("https://freelance-learn-automation.vercel.app/login");
    await page.locator("#email1").fill("sibi@gmail.com");
    await page.getByRole('button',{name: 'Sign in'}).click();
    await expect (page.locator(".errorMessage")).toHaveText("Password is required");

})

test('login Validation3',async({page})=>{

    await page.goto("https://freelance-learn-automation.vercel.app/login")
    await page.locator("#password1").fill("sibi@gmail.com");
    await page.getByRole('button',{name: 'Sign in'}).click();
    await expect (page.locator(".errorMessage")).toHaveText("Email is required");


})

test('login Validation4',async({page})=>{

    await page.goto("https://freelance-learn-automation.vercel.app/login");
    await page.locator("#email1").fill("sibi@gmail.com");
    await page.locator("#password1").fill("sbi@gmail.com");
    await page.getByRole('button',{name: 'Sign in'}).click();
    await expect (page.locator(".errorMessage")).toHaveText("Email and Password Doesn't match");

});