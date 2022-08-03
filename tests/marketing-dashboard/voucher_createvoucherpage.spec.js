const {test} = require('@playwright/test');

const {MarketingDashboard} = require('../../pages/marketing-dashboard/MarketingDashboard');
const random_voucher = require('../../pages/marketing-dashboard/Voucher_CreateVoucherPage.js');
var voucher_name = random_voucher.RandomVoucherName();
var voucher_code = random_voucher.RandomVoucherCode();

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    marketingDashboard = new MarketingDashboard(page);
    loginPage = marketingDashboard.getLoginPage();
    homePage = marketingDashboard.getHomePage();
    promotionVoucherPage = marketingDashboard.getPromotion_VoucherPage();
    voucherCreateVoucherPage = marketingDashboard.getVoucher_CreateVoucherPage();
    editCreateVoucherPage = marketingDashboard.getVoucher_EditVoucherPage();
});

test('@marketing @createVoucher - Promotion - voucher Page Check', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateVoucherCheck();
});

test('@marketing @createVoucher - Promotion - Create shop voucher with empty data', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.VerifyValidationCreateShopVoucher();
});

test('@marketing @createVoucher - Promotion - Create new shop voucher with discount by percentage and no limit discount price', async ({page})=>
{
    // QB-160
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateShopVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.VerifyCreateShopVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndDeleteVoucher(await voucher_name);
});

test('@marketing @createVoucher - Promotion - Create new shop voucher with discount by percentage and set maximum discount price', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateShopVoucherWithDiscountByPercentageAndSetMaximumDiscountPrice(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.VerifyCreateShopVoucherWithDiscountByPercentageAndSetMaximumDiscountPrice(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndDeleteVoucher(await voucher_name);
});

test('@marketing @createVoucher - Promotion - Create new shop voucher with discount by fix amount', async ({page})=> 
{
    // QB-161
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateShopVoucherWithDiscountByFixAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.VerifyCreateShopVoucherWithDiscountByFixAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndDeleteVoucher(await voucher_name);
});

test('@marketing @createVoucher - Promotion - Create new shop voucher with coins cashback by percentage and no limit capped amount', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateShopVoucherWithCoinsCashbacktByPercentageAndNoLimitCappedAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.VerifyCreateShopVoucherWithCoinsCashbacktByPercentageAndNoLimitCappedAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndDeleteVoucher(await voucher_name);
});

test('@marketing @createVoucher - Promotion - Create new shop voucher with coins cashback by percentage and set maximum maximum capped amount', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateShopVoucherWithCoinsCashbackByPercentageAndSetMaximumCappedAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.VerifyCreateShopVoucherWithCoinsCashbackByPercentageAndSetMaximumCappedAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndDeleteVoucher(await voucher_name);
});

test('@marketing @createVoucher - Promotion - Create new shop voucher with set display voucher early', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateShopVoucherWithSetDisplayVoucherEarly(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.VerifyCreateShopVoucherWithCoinsCashbackByPercentageAndSetMaximumCappedAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndDeleteVoucher(await voucher_name);
});

test('@marketing @createVoucher - Promotion - Create new product voucher with discount by percentage and no limit discount price', async ({page})=>
{
    // QB-61
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateProductVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.VerifyCreateProductVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndDeleteVoucher(await voucher_name);
});

test('@marketing @createVoucher - Promotion - Create new product voucher with discount by percentage and set maximum discount price', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateProductVoucherWithDiscountByPercentageAndSetMaximumDiscountPrice(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.VerifyCreateProductVoucherWithDiscountByPercentageAndSetMaximumDiscountPrice(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndDeleteVoucher(await voucher_name);
});

test('@marketing @createVoucher - Promotion - Create new product voucher with discount by fix amount', async ({page})=>
{
    // QB-60
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateProductVoucherWithDiscountByFixAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.VerifyCreateProductVoucherWithDiscountByFixAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndDeleteVoucher(await voucher_name);
});

test('@marketing @createVoucher - Promotion - Create new product voucher with coins cashback by percentage and no limit capped amount', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateProductVoucherWithCoinsCashbackByPercentageAndNoLimitCappedAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.VerifyCreateProductVoucherWithCoinsCashbackByPercentageAndNoLimitCappedAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndDeleteVoucher(await voucher_name);
});

test('@marketing @createVoucher - Promotion - Create new product voucher with coins cashback by percentage and set maximum maximum capped amount', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateProductVoucherWithCoinsCashbackByPercentageAndSetMaximumCappedAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.VerifyCreateProductVoucherWithCoinsCashbackByPercentageAndSetMaximumCappedAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndDeleteVoucher(await voucher_name);
});

test('@marketing @createVoucher - Promotion - Create new product voucher with set display voucher early', async ({page})=>
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateProductVoucherWithDisplayVoucherEarly(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.VerifyProductVoucherWithDisplayVoucherEarly(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndDeleteVoucher(await voucher_name);
});

