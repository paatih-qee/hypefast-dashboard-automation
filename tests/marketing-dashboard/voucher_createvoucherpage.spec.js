const {test} = require('@playwright/test');

const {LoginPage} = require('../../pages/marketing-dashboard/LoginPage.js')
const {HomePage} = require('../../pages/marketing-dashboard/HomePage.js')
const {Promotion_VoucherPage} = require('../../pages/marketing-dashboard/Promotion_VoucherPage.js')
const {Voucher_CreateVoucherPage} = require('../../pages/marketing-dashboard/Voucher_CreateVoucherPage.js')


test.only('Promotion - voucher Page Check', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionVoucherPage = new Promotion_VoucherPage(page);
    const voucherCreateVoucherPage = new Voucher_CreateVoucherPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToVoucherSubmenu();
    await promotionVoucherPage.GoToCreateVoucher();
    await voucherCreateVoucherPage.CreateVoucherCheck();

});