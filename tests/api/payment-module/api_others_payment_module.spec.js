const {test, expect, request} = require('@playwright/test');
const {OthersAPI} = require('../../../utils/api/api-payment-module/othersAPI');

let api, basic_auth

test.beforeAll(async()=>
{
    const apiContext = await request.newContext();
    api = new OthersAPI(apiContext);
    basic_auth = await api.paymentBasicAuth();
});

test('API - Internal - Check Payment Invoice Status with Valid ID ( @api-payment-check-status )', async ({request})=>
{
    const payment_requests_id = '100002'
    const expected_response ={external_id:"invoice-cheeteeinv1",status:"SETTLED",payment_link:"https://checkout-staging.xendit.co/v2/64ca34b7b9e6421208f4622f",expiry_date:"2023-08-03T10:49:27Z"}
    await api.checkInvoiceStatusXenditwithValidID(basic_auth, payment_requests_id, expected_response)
});

test('API - Internal - Check Payment Invoice Status with Invalid ID ( @api-payment-check-status )', async ({request})=>
{
    const payment_requests_id = '100003'
    await api.checkInvoiceStatusXenditwithInvalidID(basic_auth, payment_requests_id)
});