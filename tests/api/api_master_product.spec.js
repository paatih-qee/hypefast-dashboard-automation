const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {ProductsAPI} = require('../../utils/api/api-product/products.js');

let cookies;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    masterProduct = new ProductsAPI(apiContext);
    // cookies = await login.loginViaAPI(email,password);
    let cookies = new Object();
    let response = new Object();
});

test('Melaka Master Product - GET List of Master Products ( tags :@api-product  )', async ({request})=>
{
    const email = 'akuna@mail.com';
    const password = 'Testingdev123!';
    
    // Login to melaka dashboard
    cookies = await login.loginViaAPI(email,password);
    // Get melaka product list
    response = await masterProduct.getAllProductsList(cookies);
    // Assert successfully get product list
    await masterProduct.assertSuccessfullyGetProductsList(response);
    // Assert content of product list data not null or empty
    await masterProduct.assertContentOfProducsListNotNull(response);
    // Assert content data type of product list
    await masterProduct.assertDataTypeContentOfProductsList(response);
});
