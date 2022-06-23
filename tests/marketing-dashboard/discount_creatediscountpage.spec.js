const {test} = require('@playwright/test');

const {LoginPage} = require('../../pages/marketing-dashboard/LoginPage.js')
const {HomePage} = require('../../pages/marketing-dashboard/HomePage.js')
const {Promotion_DiscountPage} = require('../../pages/marketing-dashboard/Promotion_DiscountPage.js')
const {Discount_CreateDiscountPage} = require('../../pages/marketing-dashboard/Discount_CreateDiscountPage.js')

test.only('Create Discount Page Check', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.validateCreateDiscountPage();
});

test.only('Create discount', async ({page}) =>
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.CreateDiscount();
    
})

test.only('check validation create discount page', async ({page}) =>
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.checkValidationCreateDiscountPage();
})