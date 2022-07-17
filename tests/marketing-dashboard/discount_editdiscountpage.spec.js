const {test} = require('@playwright/test');
const { Discount_EditDiscountPage } = require('../../pages/marketing-dashboard/Discount_EditDiscountPage');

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
});

test('@marketing @nonTransaction - Edit Discount Page Check', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToEditUpcomingDiscountStatus();
    await discountEditDiscountPage.EditPageCheck();
});