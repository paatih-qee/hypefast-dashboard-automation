const {test, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {DiscountAPI} = require('../../utils/api/api-marketing-promotion/discount');
const {VoucherAPI} = require('../../utils/api/api-marketing-promotion/voucher');

let apiContext, login, discount, voucher

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    discount = new DiscountAPI(apiContext);
    voucher = new VoucherAPI(apiContext);
});

test('Promotion - Delete and End All Scheduled Discount (tags : @api-delete-all-promotion @api-delete-all-discount)', async ({request})=>
{
    const email = process.env['CLEANUP_DISCOUNT_USERNAME'];
    const password = 'Testingdev123!';
    const cookies = await login.loginViaAPI(email,password);
    await discount.deleteAllDiscount(cookies, 'scheduled');
    await discount.endAllOngoingDiscount(cookies);
    console.log("akun deleted = "+email);
});

test('Promotion - Delete and End All Scheduled Voucher (tags : @api-delete-all-promotion @api-delete-all-voucher)', async ({request})=>
{
    const email = process.env['CLEANUP_VOUCHER_USERNAME'];
    const password = 'Testingdev123!';
    const cookies = await login.loginViaAPI(email,password);
    await voucher.deleteAllVouchers(cookies, 'scheduled');
    await voucher.endAllOngoingVouchers(cookies);
    console.log("akun deleted = "+email);
});

test('Promotion - Delete and End All Draft (tags : @api-delete-all-promotion @api-delete-all-draft)', async ({request})=>
{
    const email = process.env['CLEANUP_DRAFT_USERNAME'];
    const password = 'Testingdev123!';
    const cookies = await login.loginViaAPI(email,password);
    await voucher.deleteAllVouchers(cookies, 'draft');
    await discount.deleteAllDiscount(cookies, 'draft');
    console.log("akun deleted = "+email);
});