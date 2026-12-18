const {test,expect} = require("@playwright/test");


test('Flight purchase',async({page})=>{

    await page.goto("https://blazedemo.com");
    await page.locator("//select[@name='fromPort']").selectOption({index:2});
    await page.locator("//select[@name='toPort']").selectOption({index:4});
    await page.locator("//input[@class='btn btn-primary']").click();
    await page.locator("//input[@class='btn btn-small']").first().click();
    await expect(page).toHaveURL(/purchase/);
    await expect(page).toHaveTitle(/Purchase/i);

    const airline = page.getByText('Airline: United');
    const flightNumber = page.getByText('Flight Number: UA954');
    const price = page.getByText('Price: 400');
    const fees = page.getByText('Arbitrary Fees and Taxes: 514.76');

    await expect(airline).toHaveText('Airline: United');
    await expect(flightNumber).toHaveText('Flight Number: UA954');
    await expect(price).toHaveText('Price: 400');
    await expect(fees).toHaveText('Arbitrary Fees and Taxes: 514.76');

    
    await page.locator("#inputName").fill("Playwright JS");
    await page.locator("#address").fill("Banglore");
    await page.getByPlaceholder("Anytown").fill("Karnataka");
    await page.locator("#zipCode").fill("12345");
    await page.locator("#cardType").selectOption({index:1});
    await page.locator("#creditCardNumber").fill("556622337788");
    await page.locator("#creditCardMonth").fill("11");
    await page.locator("#creditCardYear").fill("2025");
    await page.locator("#nameOnCard").fill("Playwright By Microsoft");
    await page.locator("#rememberMe").check();
    await expect (page.locator("#rememberMe")).toBeChecked();
    await page.getByRole('button', { name: 'Purchase Flight' }).click();
    await expect(page).toHaveURL(/confirmation/);

    const orderID = await page.locator("//td[normalize-space()='Id']/following-sibling::td").innerText();
    console.log("order ID: "+ orderID);

    await expect(orderID).not.toBeNull();
    await expect(orderID).not.toBe("");
    await expect(orderID).not.toMatch(/^\s*$/);
    console.log("Generated Order iD: "+ orderID);



});