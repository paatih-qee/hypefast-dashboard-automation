const {test, request} = require('@playwright/test');
const {RefundsAPI} = require('../../../utils/api/api-payment-module/refundAPI');
const {OthersAPI} = require('../../../utils/api/api-payment-module/othersAPI');

let api, auth, basic_auth

test.beforeAll(async()=>
{
    const apiContext = await request.newContext();
    auth = new OthersAPI(apiContext);
    basic_auth = await auth.paymentBasicAuth();
    api = new RefundsAPI(apiContext);
});

// need to change ref_id and ref_type based on invoice
test('API - Create Refund Request for Bank Transfer ( @api-payment-refund)', async ({request})=>
{
    const refund_data = {user_id:'a1a6d5ca-665b-4ee9-8695-533aa86afdb9',ref_id:'9989987',ref_type:'catalog', desc:'testing refund',
                        bank_code:'BTN',account_holder_name:'Payment Refund',account_number:'987898657'}
    await api.createRefunds(basic_auth, refund_data);
});

// need to change ref_id and ref_type based on invoice
test('API - Create Refund Request for e-Wallet ( @api-payment-refund)', async ({request})=>
{
    const refund_data = {user_id:'a1a6d5ca-665b-4ee9-8695-533aa86afdb9',ref_id:'1234123',ref_type:'catalog', desc:'testing refund'}
    await api.createRefundseWallet(basic_auth, refund_data);
});

test('API - Failed to Request Refund Without bank account ( @api-payment-refund)', async ({request})=>
{
    const refund_data = {user_id:'a1a6d5ca-665b-4ee9-8695-533aa86afdb9',ref_id:'7689796',ref_type:'catalog', desc:'testing refund',
                        bank_code:'999',account_holder_name:'Payment Refund',account_number:'987898657'}
    await api.createWithoutBankAccountRefunds(basic_auth, refund_data);
});

test('API - Failed to Request Refund Unpaid Invoices ( @api-payment-refund)', async ({request})=>
{
    const refund_data = {user_id:'a1a6d5ca-665b-4ee9-8695-533aa86afdb9',ref_id:'9989987',ref_type:'catalog', desc:'testing refund',
                        bank_code:'999',account_holder_name:'Payment Refund',account_number:'987898657'}
    await api.createUnpaidInvoiceRefunds(basic_auth, refund_data);
});
