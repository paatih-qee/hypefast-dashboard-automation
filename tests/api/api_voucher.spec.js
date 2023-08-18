const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {VoucherAPI} = require('../../utils/api/api-marketing-promotion/voucher');

let apiContext, login, cookies, api, email, password

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    api = new VoucherAPI(apiContext);
    email = 'voucher_automation_test@mail.com';
    password = 'Testingdev123!';
    cookies = await login.loginViaAPI(email,password);
});

test('Voucher - GET Voucher Code Prefix (tags : @api)', async ({request})=>
{
    await api.getVoucherCodePrefix(cookies);
});

test('Voucher - GET List of Product Voucher (tags : @api)', async ({request})=>
{
    await api.getVoucherProduct(cookies);
});

test('Voucher - GET List of Shop Vouhcer (tags : @api)', async ({request})=>
{
    await api.getVoucherShop(cookies);
});

test('Voucher - GET Duplicate Voucher (tags : @api)(?)', async ({request})=>
{
    await api.getDuplicateVoucher(cookies);
});

test('Voucher - GET Detail Vouchers (tags : @api)(?)', async ({request})=>
{
    await api.getVoucherDetails(cookies,'123');
});

test('Voucher - GET Detail Vouchers Product List(tags : @api)(?)', async ({request})=>
{
    await api.getVoucherDetailProductList(cookies,'123');
});

test('Voucher - E2E Shop Voucher (tags : @api)(?)', async ({request})=>
{
    let object = {};
    const id = await api.createVoucherShop(cookies,object);
    await api.getDetailsVoucherShop(cookies,id,object);
    await api.editDetailsVoucherShop(cookies,id,object);
    await api.deleteVoucherShop(cookies,id);
    await api.getVoucherShopAlreadyDeleted(cookies,id);
});

test('Voucher - E2E Product Voucher (tags : @api)(?)', async ({request})=>
{
    const id = await api.createVoucherProduct(cookies);
    await api.getDetailsVoucherProduct(cookies,id);
    await api.editDetailsVoucherProduct(cookies,id);
    await api.deleteVoucherProduct(cookies,id);
    await api.getVoucherProductAlreadyDeleted(cookies,id);
});
