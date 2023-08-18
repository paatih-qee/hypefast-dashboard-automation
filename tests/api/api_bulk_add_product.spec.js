const {test, expect, request} = require('@playwright/test');
const {BulkAddProductToMarketplace} = require('../../utils/api/api-bulk-add-product-to-marketplace/bulk_add_product');

let api, email, password

test.beforeAll(async()=>
{
    const apiContext = await request.newContext();
    api = new BulkAddProductToMarketplace(apiContext);
    email = 'seller_shopee@mail.com';
    password = 'Testingdev123!';
});

test.skip('Bulk add product to Tokopedia marketplace (@api-get-access-token )', async ({request})=>
{
    await api.BulkAddProductTokopedia();
});

test('Bulk add product to Shopee marketplace (@api-get-access-token-shopee )', async ({request})=>
{
    await api.BulkAddProductShopee();
});

test.skip('Request from csv (@api-get-access-token )', async ({request})=>
{
    // await api.RequestFromCSV();
});

test.skip('Read data from CSV (@api-get-access-token )', async ({request})=>
{
    await api.ReadDataFromCsv();
});