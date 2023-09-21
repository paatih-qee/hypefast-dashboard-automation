const {test, request} = require('@playwright/test');
const {DisbursementAPI} = require('../../../utils/api/api-payment-module/disbursementAPI');
const {SaasAPIBase} = require('../../../utils/api/SaasAPIBase');
const {OthersAPI} = require('../../../utils/api/api-payment-module/othersAPI');

let api, login, other_api, cookies

test.beforeAll(async()=>
{
    const apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    api = new DisbursementAPI(apiContext);
    other_api = new OthersAPI(apiContext);
    const email = process.env[process.env.ENV+'_PAYMENT_ADD_BANK_USERNAME'];
    const password = process.env[process.env.ENV+'_PAYMENT_ADD_BANK_PASSWORD'];
    cookies = await login.loginViaAPI(email,password);
});


test('API - Get bank option disbursement lists ( @api-payment-disbursement )', async ({request})=>
{
    await api.getDisbursementBankList(cookies);
});

test('API - Add or Update disbursement bank account ( @api-payment-disbursement )', async ({request})=>
{
    const email = process.env[process.env.ENV+'_PAYMENT_ADD_BANK_USERNAME'];
    const password = process.env[process.env.ENV+'_PAYMENT_ADD_BANK_PASSWORD'];
    let ory_cookies = await login.loginViaAPI(email,password);
    const bank_account = {id:1, account_name:'Sutarya',account_number:'99998888'}

    await api.addDisbursementBankAccountDetails(ory_cookies, bank_account);
});

test('API - Verify disbursement bank account ( @api-payment-disbursement )', async ({request})=>
{
    const verification_code = process.env['VERIFICATION_CODE'];
    await api.verifyDisbursementBankAccount(cookies, verification_code);
});

test('API - Cannot udpate not verified disbursement bank account ( @api-payment-disbursement )', async ({request})=>
{
    const bank_account = {id:1, account_name:'Sutarya',account_number:'99998888'}
    await api.invalidUpdateDisbursementBankAccountDetails(cookies, bank_account);
});

test('API - Invalid verification code disbursement bank account ( @api-payment-disbursement )', async ({request})=>
{
    const verification_code = '06a6c5aa-0c3f-4bd2-b2c4-331cf5ebfxx1'
    await api.invalidVerificationCodeDisbursementBankAccount(cookies, verification_code);
});