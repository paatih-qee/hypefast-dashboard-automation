const {test} = require('@playwright/test');

const {MarketingDashboard} = require('../../pages/marketing-dashboard/MarketingDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    marketingDashboard = new MarketingDashboard(page);
    loginPage = marketingDashboard.getLoginPage();
    homePage = marketingDashboard.getHomePage();
    promotionDiscountPage = marketingDashboard.getPromotion_DiscountPage();
    duplicateDiscountPage = marketingDashboard.getDiscount_DuplicateDiscountPromotionPage();
    createDiscountPage = marketingDashboard.getDiscount_CreateDiscountPage();
});

test('@marketing @createDiscount - Duplicate Discount Page Check', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    test.slow();
    await duplicateDiscountPage.DuplicateDiscountShopee();
});

test('@marketing @createDiscount - Duplicate Shopee Discount with different product check', async ({page})=>
{
    //qb-299 , qb-140
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    test.slow();
    await duplicateDiscountPage.DuplicateDiscountShopeeAddAndRemoveProduct();
});

test('@marketing @createDiscount - Duplicate Tokopedia Discount with different product check', async ({page})=>
{
    //qb-310
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    test.slow();
    await duplicateDiscountPage.DuplicateDiscountTokpedAndRemoveProduct();
});

test('@marketing @createDiscount - Duplicate multichannel Discount with different product check', async ({page})=>
{
    //qb-218, qb-138 , qb-142 , qb-313
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await duplicateDiscountPage.DuplicateDiscountMultiChannelAddAndRemoveProduct();
});

test('@marketing @createDiscount - Verify duplicate overlaped shopee', async ({page})=>
{
    //QB-141
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await duplicateDiscountPage.VerifyOverlappedfDuplicateDiscountShopee();
});

