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
    createDiscountPage = marketingDashboard.getDiscount_CreateDiscountPage();
});

test('@marketing @createDiscount - Create Discount Page Check', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.validateCreateDiscountPage();
});

test('@marketing @createDiscount - Create discount shopee with discount percent', async ({page}) =>
{
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.CreateDiscountforShopeeWithDiscount();
})

test('@marketing @createDiscount - Create discount all MP with discount price', async ({page}) =>
{
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.CreateDiscountforAllMPWithDiscountPrice();
})

test('@marketing @createDiscount - Create discount all MP with discount percent', async ({page}) =>
{
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.CreateDiscountforAllMPWithDiscount();
})
test('@marketing @createDiscount - Create discount toped with discount price', async ({page}) =>
{
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.CreateDiscountforTopedWithDiscountPrice();
})
test('@marketing @createDiscount - Create discount toped with discount percent', async ({page}) =>
{
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.CreateDiscountforTopedWithDiscount();
})

test('@marketing @createDiscount - Create discount shopee with discount price', async ({page}) =>
{
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.CreateDiscountforshopeeWithDiscountPrice();
})

test('@marketing @createDiscount - Create discount shopee with discount price include promotion stock', async ({page}) =>
{
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.CreateDiscountforshopeeWithDiscountPriceandPromotionStock();
})

test('@marketing @nonTransaction - check validation create discount page', async ({page}) =>
{
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.checkValidationCreateDiscountPage();

    await homePage.GoToDiscountSubmenuWithoutClickPromotionMenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.aditionalcalendercheck();
})

test('@marketing @createDiscount - check validation Create discount toped with same product', async ({page}) =>
{
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.checkValidationDoubleCreateProductDiscountToped();
})

test('@marketing @createDiscount - check Promotion Stock Should Be Less Than Current Stock', async ({page}) =>
{
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.checkPromotionStockShouldBeLessThanCurrentStock();
})
