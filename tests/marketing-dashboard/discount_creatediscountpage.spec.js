const {test} = require('@playwright/test');

const {LoginPage} = require('../../pages/marketing-dashboard/LoginPage.js')
const {Promotion_DiscountPage} = require('../../pages/marketing-dashboard/Promotion_DiscountPage.js')
const {Discount_CreateDiscountPage} = require('../../pages/marketing-dashboard/Discount_CreateDiscountPage.js')

test.only('Create Discount Page Check', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.visitLoginPage();
    await promotionDiscountPage.CreateDiscount();
    await CreateDiscountPage.validateCreateDiscountPage();
});

test.only('Create discount', async ({page}) =>
{
    const loginPage = new LoginPage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.visitLoginPage();
    await promotionDiscountPage.CreateDiscount();
    await CreateDiscountPage.CreateDiscount();
    
})

test.only('check validation create discount page', async ({page}) =>
{
    const loginPage = new LoginPage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.visitLoginPage();
    await promotionDiscountPage.CreateDiscount();
    await CreateDiscountPage.checkValidationCreateDiscountPage();
})