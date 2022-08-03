const {test} = require('@playwright/test');

const {MarketingDashboard} = require('../../pages/marketing-dashboard/MarketingDashboard');
const random_voucher = require('../../pages/marketing-dashboard/Voucher_CreateVoucherPage.js');
var voucher_name = random_voucher.RandomVoucherName();
var voucher_code = random_voucher.RandomVoucherCode();
var edit_voucher_name = random_voucher.RandomVoucherName();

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


test('@marketing @marketing-Promotion - Edit shop voucher with discount by percentage and no limit discount price', async ({page})=> 
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateShopVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.EditShopVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await voucher_name, await edit_voucher_name);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await edit_voucher_name);
    await editCreateVoucherPage.VerifyEditShopVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await edit_voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndDeleteVoucher(await edit_voucher_name);
});

test('@marketing @marketing-Promotion - Edit shop voucher with discount by fix amount', async ({page})=> 
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateShopVoucherWithDiscountByFixAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.EditShopVoucherWithDiscountByFixAmount(await voucher_name, await edit_voucher_name);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await edit_voucher_name);
    await editCreateVoucherPage.VerifyEditShopVoucherWithDiscountByFixAmount(await edit_voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndDeleteVoucher(await edit_voucher_name);
});

test('@marketing @marketing-Promotion - Edit shop voucher with display voucher early', async ({page})=> 
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateShopVoucherWithSetDisplayVoucherEarly(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.EditShopVoucherWithSetDisplayVoucherEarly(await voucher_name, await edit_voucher_name);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await edit_voucher_name);
    await editCreateVoucherPage.VerifyEditShopVoucherWithSetDisplayVoucherEarly(await edit_voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndDeleteVoucher(await edit_voucher_name);
});

test('@marketing @marketing-Promotion - Edit product voucher with discount by percentage and no limit discount price', async ({page})=> 
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateProductVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.EditProductVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await voucher_name, await edit_voucher_name);
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await edit_voucher_name);
    await editCreateVoucherPage.VerifyEditProductVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await edit_voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndDeleteVoucher(await edit_voucher_name);
});

test('@marketing @marketing-Promotion - Edit product voucher with discount by fix amount', async ({page})=> 
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateProductVoucherWithDiscountByFixAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.EditProductVoucherWithDiscountByFixAmount(await voucher_name, await edit_voucher_name);
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await edit_voucher_name);
    await editCreateVoucherPage.VerifyEditProductVoucherWithDiscountByFixAmount(await edit_voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndDeleteVoucher(await edit_voucher_name);
});

test('@marketing @marketing-Promotion - Edit product voucher with display voucher early', async ({page})=> 
{
    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateProductVoucherWithDisplayVoucherEarly(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.EditProductVoucherWithDisplayVoucherEarly(await voucher_name, await edit_voucher_name);
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await edit_voucher_name);
    await editCreateVoucherPage.VerifyEditProductVoucherWithDisplayVoucherEarly(await edit_voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndDeleteVoucher(await edit_voucher_name);
});
