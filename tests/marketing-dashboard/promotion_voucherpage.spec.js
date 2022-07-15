const {test} = require('@playwright/test');

const {MarketingDashboard} = require('../../pages/marketing-dashboard/MarketingDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    marketingDashboard = new MarketingDashboard(page);
    loginPage = marketingDashboard.getLoginPage();
    homePage = marketingDashboard.getHomePage();
    promotionVoucherPage = marketingDashboard.getPromotion_VoucherPage();
});

test('@marketing @nonTransaction - Promotion - voucher Page Check', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.VoucherSubmenuCheck();
});
