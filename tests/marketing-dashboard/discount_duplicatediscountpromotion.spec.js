const {test} = require('@playwright/test');

const {LoginPage} = require('../../pages/marketing-dashboard/LoginPage.js')
const {HomePage} = require('../../pages/marketing-dashboard/HomePage.js')
const {Promotion_DiscountPage} = require('../../pages/marketing-dashboard/Promotion_DiscountPage.js')
const {Discount_DuplicateDiscountPromotionPage} = require('../../pages/marketing-dashboard/Discount_DuplicateDiscountPromotionPage.js')
//const {Discount_DuplicateDiscountPromotionPage} = require('../../pages/marketing-dashboard/Discount_DuplicateDiscountPromotionPage.js')

test('@marketing @createDiscount - Duplicate Discount Page Check', async ({page})=>
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const duplicateDiscountPage = new Discount_DuplicateDiscountPromotionPage(page);


    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await duplicateDiscountPage.DuplicateDiscountShopee();
});

test('@marketing @createDiscount - Duplicate Discount with different product check', async ({page})=>
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const duplicateDiscountPage = new Discount_DuplicateDiscountPromotionPage(page);


    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await duplicateDiscountPage.DuplicateDiscountShopeeAddAndRemoveProduct();
});