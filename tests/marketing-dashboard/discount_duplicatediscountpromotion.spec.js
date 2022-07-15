const {test} = require('@playwright/test');

const {MarketingDashboard} = require('../../pages/marketing-dashboard/MarketingDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    marketingDashboard = new MarketingDashboard(page);
    loginPage = marketingDashboard.getLoginPage();
    homePage = marketingDashboard.getHomePage();
    duplicateDiscountPage = marketingDashboard.getDiscount_DuplicateDiscountPromotionPage();
});

test('@marketing @createDiscount - Duplicate Discount Page Check', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await duplicateDiscountPage.DuplicateDiscountShopee();
});

test('@marketing @createDiscount - Duplicate Discount with different product check', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await duplicateDiscountPage.DuplicateDiscountShopeeAddAndRemoveProduct();
});