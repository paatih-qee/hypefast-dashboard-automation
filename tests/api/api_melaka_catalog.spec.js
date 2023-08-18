const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {CatalogAPI} = require('../../utils/api/api-marketing-promotion/catalog');
const randomizer = require('../../helper/randomizer_user_saas')

let apiContext, login, cookies, melakaCatalog, response

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    melakaCatalog = new CatalogAPI(apiContext);
    // cookies = await login.loginViaAPI(email,password);
    cookies = new Object();
    response = new Object();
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

test('Melaka Catalog - PUT Update Status Catalog ( tags : @api @api_melaka_catalog )', async ({request})=>
{
    const email = 'promotion_catalog1@mail.com';
    const password = 'Testingdev123!';
    const catalog_data = {catalog_name:'Melaka Catalog 2000'}
    
    // Login to melaka dashboard
    cookies = await login.loginViaAPI(email,password);
    // Filter spesific catalog
    responseGetCatalog = await melakaCatalog.getAllCatalogList(cookies);
    // Update status catalog from active to inactive
    responseUpdateStatusCatalog = await melakaCatalog.UpdateStatusCatalog(cookies, responseGetCatalog, await catalog_data.catalog_name, false);
    // Assert successfully update status catalog from active to inactive
    await melakaCatalog.assertSuccessUpdateCatalog(responseUpdateStatusCatalog, 'false');
    // Update status catalog from inactive to active
    responseUpdateStatusCatalog = await melakaCatalog.UpdateStatusCatalog(cookies, responseGetCatalog, await catalog_data.catalog_name, true);
    // Assert successfully update status catalog from inactive to active
    await melakaCatalog.assertSuccessUpdateCatalog(responseUpdateStatusCatalog, 'true');
});

test('Melaka Catalog - POST Create Catalog ( tags : @api @api_melaka_catalog )', async ({request})=>
{
    const email = 'promotion_catalog1@mail.com';
    const password = 'Testingdev123!';
    const catalog_data = {catalog_name:randomizer.RandomName(), product_id:2602, master_product_variant:2602, product_name:'Auto multi ended 02 - Auto multi ended 02', product_sku:'AME02', product_image:'https://storage.googleapis.com/melaka-public-images/default-images/empty_product_image.png', product_price:65000}
    
    // Login to melaka dashboard
    cookies = await login.loginViaAPI(email,password);
    // Post for create catalog
    responseCreateCatalog = await melakaCatalog.postCreateCatalog(cookies, catalog_data);
    // Assert successfully create catalog
    await melakaCatalog.assertSuccessfullyCreateCatalog(responseCreateCatalog);
    // Filter spesific catalog
    responseGetCatalog = await melakaCatalog.getAllCatalogList(cookies);
    // Assert catalog Data
    await melakaCatalog.assertCatalogData(responseGetCatalog, await catalog_data.catalog_name);
    // Update status catalog from active to inactive
    responseUpdateStatusCatalog = await melakaCatalog.UpdateStatusCatalog(cookies, responseGetCatalog, await catalog_data.catalog_name, false);
    // Assert successfully update status catalog from active to inactive
    await melakaCatalog.assertSuccessUpdateCatalog(responseUpdateStatusCatalog, 'false');
    // Update status catalog from inactive to active
    responseUpdateStatusCatalog = await melakaCatalog.UpdateStatusCatalog(cookies, responseGetCatalog, await catalog_data.catalog_name, true);
    // Assert successfully update status catalog from inactive to active
    await melakaCatalog.assertSuccessUpdateCatalog(responseUpdateStatusCatalog, 'true');
    // Delete catalog
    responseCreateCatalog = await melakaCatalog.deleteCatalog(cookies, responseGetCatalog, await catalog_data.catalog_name);
});

test('Melaka Catalog - GET Get Content Of Public Catalog ( tags : @api @api_melaka_catalog )', async ({request})=>
{
    const email = 'promotion_catalog1@mail.com';
    const password = 'Testingdev123!';
    const catalog_data = {catalog_name:'Melaka catalog product variant'};
    
    // Login to melaka dashboard
    cookies = await login.loginViaAPI(email,password);
    // Filter spesific catalog
    responseGetCatalog = await melakaCatalog.getAllCatalogList(cookies);
    // Get content of public catalog
    responseGetContentOfPublicCatalog = await melakaCatalog.getContentOfPublicCatalog(cookies, responseGetCatalog, await catalog_data.catalog_name);
    // Assert successfully get content of public catalog
    await melakaCatalog.assertSuccessfullyGetContentOfPublicCatalog(responseGetContentOfPublicCatalog);
    // Assert content data type content of public catalog
    await melakaCatalog.assertDataTypeContentOfContentPublicCatalog(responseGetContentOfPublicCatalog);
});

test('Melaka Catalog - POST Checkout Product Catalog ( tags : @api @api_melaka_catalog )', async ({request})=>
{
    const email = 'promotion_catalog1@mail.com';
    const password = 'Testingdev123!';
    const catalog_data = {catalog_name:'Melaka catalog product variant'};
    const recipient = {name:randomizer.RandomName(), phone_number:'081281337228', address:'Jl. Halimun Raya No.39, Guntur, Setiabudi, South Jakarta City, Jakarta 12980', city_id:3216, zip_code:'51095'}
    const checkout_data = {quantity:2, phone_number:'081281337228', notes:'Tolong segera diproses order nya'}
    
    // Login to melaka dashboard
    cookies = await login.loginViaAPI(email,password);
    // Filter spesific catalog
    responseGetCatalog = await melakaCatalog.getAllCatalogList(cookies);
    // Get content of public catalog
    responseGetContentOfPublicCatalog = await melakaCatalog.getContentOfPublicCatalog(cookies, responseGetCatalog, await catalog_data.catalog_name);
    // Post checkout public catalog
    responsePostCheckoutCatalog = await melakaCatalog.postCheckoutCatalog(cookies, responseGetCatalog, responseGetContentOfPublicCatalog, await catalog_data.catalog_name, recipient, checkout_data);
});