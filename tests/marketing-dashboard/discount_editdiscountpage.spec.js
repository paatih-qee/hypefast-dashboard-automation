const {test} = require('@playwright/test');
const { Discount_EditDiscountPage } = require('../../pages/marketing-dashboard/Discount_EditDiscountPage');

const random_discount = require('../../pages/marketing-dashboard/Discount_CreateDiscountPage.js');
var set_discount = random_discount.RandomDiscountName();

const {MarketingDashboard} = require('../../pages/marketing-dashboard/MarketingDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    marketingDashboard = new MarketingDashboard(page);
    loginPage = marketingDashboard.getLoginPage();
    homePage = marketingDashboard.getHomePage();
    promotionDiscountPage = marketingDashboard.getPromotion_DiscountPage();
    discountEditDiscountPage =  marketingDashboard.getDiscount_EditDiscountPage();
    createDiscountPage = marketingDashboard.getDiscount_CreateDiscountPage();
});

test('@marketing @createDiscount - validate edit upcoming with empty name', async ({page})=>
{

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.CreateDiscountShopeeOnly(await set_discount);
    test.slow();
    await promotionDiscountPage.SearchDiscountClickEdit(await set_discount);
    await discountEditDiscountPage.EditDiscountWithEmptyName(await set_discount);
    await promotionDiscountPage.DeleteDiscount(await set_discount);

});

test('@marketing @nonTransaction - Validate edit ended discount', async ({page})=>
{
    test.slow();
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    test.slow();
    await discountEditDiscountPage.EditEndedDiscount();
});

test('@marketing @createDiscount - Edit Upcoming shopee Discount ', async ({page})=>
{
    //qb-113
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.CreateDiscountShopeeOnly(await set_discount);
    test.slow();
    await promotionDiscountPage.SearchDiscountClickEdit(await set_discount);
    await discountEditDiscountPage.EditDiscountShopee(await set_discount);
    await promotionDiscountPage.DeleteDiscount(await set_discount);
});

test('@marketing @createDiscount - Edit Upcoming tokopedia Discount ', async ({page})=>
{
    //qb-114
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.CreateDiscountTokopediaOnly(await set_discount);
    test.slow();
    await promotionDiscountPage.SearchDiscountClickEdit(await set_discount);
    await discountEditDiscountPage.EditDiscountTokopedia(await set_discount);
    await promotionDiscountPage.DeleteDiscount(await set_discount);
});

test('@marketing @createDiscount - Edit Upcoming multichannel Discount ', async ({page})=>
{
    //qb-136
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.CreateDiscountMultiChanne2ndSet(await set_discount);
    test.slow();
    await promotionDiscountPage.SearchDiscountClickEdit(await set_discount);
    await discountEditDiscountPage.EditMultiDiscount(await set_discount);
    await promotionDiscountPage.DeleteDiscount(await set_discount);
});

test('@marketing @createDiscount - Edit multiple remove all shopee product ', async ({page})=>
{
    //qb-327
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.CreateDiscountMultiChannel(await set_discount);
    test.slow();
    await promotionDiscountPage.SearchDiscountClickEdit(await set_discount);
    await discountEditDiscountPage.EditMultiRemoveAllShopee(await set_discount);
    await promotionDiscountPage.DeleteDiscount(await set_discount);
});

test('@marketing @createDiscount - Edit multiple remove all Tokped product ', async ({page})=>
{
    //qb-327
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await createDiscountPage.CreateDiscountMultiChannel(await set_discount);
    test.slow();
    await promotionDiscountPage.SearchDiscountClickEdit(await set_discount);
    await discountEditDiscountPage.EditMultiRemoveAllTokped(await set_discount);
    await promotionDiscountPage.DeleteDiscount(await set_discount);
});