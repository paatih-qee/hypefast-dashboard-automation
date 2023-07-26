const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {CatalogAPI} = require('../../utils/api/api-marketing-promotion/catalog');

let cookies;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    melakaCatalog = new CatalogAPI(apiContext);
    // cookies = await login.loginViaAPI(email,password);
    let cookies = new Object();
    let response = new Object();
});

test('Melaka Catalog - GET List of Catalog ( tags : @api @api_melaka_catalog )', async ({request})=>
{
    const email = 'promotion_catalog1@mail.com';
    const password = 'Testingdev123!';
    
    // Login to melaka dashboard
    cookies = await login.loginViaAPI(email,password);
    // Get melaka catalog list
    response = await melakaCatalog.getAllCatalogList(cookies);
    // Assert successfully get catalog list
    await melakaCatalog.assertSuccessfullyGetCatalogList(response);
    // Assert content of catalog list data not null or empty
    await melakaCatalog.assertContentOfCatalogListNotNull(response);
    // Assert content data type of catalog list 
    await melakaCatalog.assertDataTypeContentOfCatalogList(response);
});

test('Melaka Catalog - GET Catalog Summaries ( tags : @api @api_melaka_catalog )', async ({request})=>
{
    const email = 'promotion_catalog1@mail.com';
    const password = 'Testingdev123!';
    
    // Login to melaka dashboard
    cookies = await login.loginViaAPI(email,password);
    // Get melaka catalog summaries
    response = await melakaCatalog.getCatalogSummaries(cookies);
    // Assert successfully get catalog summaries
    await melakaCatalog.assertSuccessfullyGetCatalogSummaries(response);
    // Assert content of catalog summaries data not null or empty
    await melakaCatalog.assertContentOfCatalogSummariesNotNull(response);
    // Assert content data type of catalog summaries 
    await melakaCatalog.assertDataTypeContentOfCatalogSummaries(response);
});
