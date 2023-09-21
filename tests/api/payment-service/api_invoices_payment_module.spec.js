const {test, request} = require('@playwright/test');
const {OthersAPI} = require('../../../utils/api/api-payment-module/othersAPI');
const {InvoicesAPI} = require('../../../utils/api/api-payment-module/invoicesAPI');
const {randomCatalogInvoices} = require('../../../helper/randomValues');

let auth, basic_auth, api

test.beforeAll(async()=>
{
    const apiContext = await request.newContext();
    auth = new OthersAPI(apiContext);
    basic_auth = await auth.paymentBasicAuth();
    api = new InvoicesAPI(apiContext)
});

test('API - Internal - Create new catalog invoices( @api-payment-invoices )', async ({request})=>
{
    let invoice_data = {user_id:'3602de14-fdd4-44f4-b77e-21036be8aac4', ref:randomCatalogInvoices(), ref_id:'9994423',ref_type:'catalog',
                        payor_name: 'Payor Catalog 1', payor_phone:'+6286678812345', payor_email: 'payor_catalog1@sdet.com',
                        amount:25000}
    await api.createPaymentInvoice(basic_auth, invoice_data);
});

test('API - Internal - Create new catalog invoices with existing invoice ref ( @api-payment-invoices )', async ({request})=>
{
    let invoice_data = {user_id:'3602de14-fdd4-44f4-b77e-21036be8aac4', ref:'', ref_id:'9994423',ref_type:'catalog',
                        payor_name: 'Payor Catalog 1', payor_phone:'+6286678812345', payor_email: 'payor_catalog1@sdet.com',
                        amount:88888}
    await api.createPaymentInvoiceWithExistingInvoiceRef(basic_auth, invoice_data);
});

test('API - Internal - Create new catalog invoices with invalid params ( @api-payment-invoices )', async ({request})=>
{
    await api.createPaymentInvoiceWithInvalidParams(basic_auth);
});

test('API - Internal - Release Invoice Payment ( @api-payment-release-invoices )', async ({request})=>
{
    const invoices_id = process.env['INVOICE_ID'];
    await api.releaseInvoicePayment(basic_auth, invoices_id);
});

test('API - Internal - Release Invalid Invoice Payment ( @api-payment-release-invoices )', async ({request})=>
{
    await api.releaseInvalidInvoicePayment(basic_auth);
});