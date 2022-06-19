const {test} = require('@playwright/test');

const {LoginPage} = require('../../pages/marketing-dashboard/LoginPage.js')
const {Promotion_DiscountPage} = require('../../pages/marketing-dashboard/Promotion_DiscountPage.js')


test.only('Promotion - Discount Page Check', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);

    await loginPage.visitLoginPage();
    await promotionDiscountPage.DiscountSubmenuCheck();
});