const {test} = require('@playwright/test');

const {LoginPage} = require('../../pages/marketing-dashboard/LoginPage.js')
const {HomePage} = require('../../pages/marketing-dashboard/HomePage.js')
const {Promotion_VoucherPage} = require('../../pages/marketing-dashboard/Promotion_VoucherPage.js')
const {Voucher_CreateVoucherPage} = require('../../pages/marketing-dashboard/Voucher_CreateVoucherPage.js')
const {Voucher_EditVoucherPage} = require('../../pages/marketing-dashboard/Voucher_EditVoucherPage.js')
const random_voucher = require('../../pages/marketing-dashboard/Voucher_CreateVoucherPage.js');
var voucher_name = random_voucher.RandomVoucherName();
var voucher_code = random_voucher.RandomVoucherCode();
var edit_voucher_name = random_voucher.RandomVoucherName();


test('@marketing-Promotion - Edit shop voucher with discount by percentage and no limit discount price', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionVoucherPage = new Promotion_VoucherPage(page);
    const voucherCreateVoucherPage = new Voucher_CreateVoucherPage(page);
    const editCreateVoucherPage = new Voucher_EditVoucherPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateShopVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.EditShopVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await edit_voucher_name);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await edit_voucher_name);
    await editCreateVoucherPage.VerifyEditShopVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await edit_voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndDeleteVoucher(await edit_voucher_name);
});

test('@marketing-Promotion - Edit shop voucher with discount by fix amount', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionVoucherPage = new Promotion_VoucherPage(page);
    const voucherCreateVoucherPage = new Voucher_CreateVoucherPage(page);
    const editCreateVoucherPage = new Voucher_EditVoucherPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateShopVoucherWithDiscountByFixAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.EditShopVoucherWithDiscountByFixAmount(await edit_voucher_name);
    await promotionVoucherPage.SearchShopVoucherAndClickEdit(await edit_voucher_name);
    await editCreateVoucherPage.VerifyEditShopVoucherWithDiscountByFixAmount(await edit_voucher_name, await voucher_code);
    await promotionVoucherPage.SearchShopVoucherAndDeleteVoucher(await edit_voucher_name);
});

test('@marketing-Promotion - Edit product voucher with discount by percentage and no limit discount price', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionVoucherPage = new Promotion_VoucherPage(page);
    const voucherCreateVoucherPage = new Voucher_CreateVoucherPage(page);
    const editCreateVoucherPage = new Voucher_EditVoucherPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateProductVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.EditProductVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await edit_voucher_name);
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await edit_voucher_name);
    await editCreateVoucherPage.VerifyEditProductVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(await edit_voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndDeleteVoucher(await edit_voucher_name);
});

test('@marketing-Promotion - Edit product voucher with discount by fix amount', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionVoucherPage = new Promotion_VoucherPage(page);
    const voucherCreateVoucherPage = new Voucher_CreateVoucherPage(page);
    const editCreateVoucherPage = new Voucher_EditVoucherPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateProductVoucherWithDiscountByFixAmount(await voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await voucher_name);
    await editCreateVoucherPage.EditProductVoucherWithDiscountByFixAmount(await edit_voucher_name)
    await promotionVoucherPage.SearchProductVoucherAndClickEdit(await edit_voucher_name);
    await editCreateVoucherPage.VerifyEditProductVoucherWithDiscountByFixAmount(await edit_voucher_name, await voucher_code);
    await promotionVoucherPage.SearchProductVoucherAndDeleteVoucher(await edit_voucher_name);
});
