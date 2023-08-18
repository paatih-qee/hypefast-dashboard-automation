const {test, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {MasterProductsAPI} = require('../../utils/api/api-marketing-promotion/master_products');
const {UserActionAPI} = require('../../utils/api/api-marketing-promotion/user_action');

let apiContext, login, cookies, masterData, userAction, response

test.describe.configure({ mode: 'parallel' });

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    masterData = new MasterProductsAPI(apiContext);
    userAction = new UserActionAPI(apiContext);
    cookies = new Object();
    response = new Object();
});

test('GET - Master Product List and Details (tags : @api @api-get @mc-api)', async ({request})=>
{
    const email = 'akuna@mail.com';
    const password = 'Testingdev123!';
    const tokopedia_variants = {id:25055,variant_id:0,variant_name:'Auto multi ended 01',price:80000,stock:99,img:'https://images.tokopedia.net/img/cache/200-square/VqbcmM/2022/11/18/7d45f9e6-9804-491f-89d4-54f9d959fa0e.png',sku:'AME01'}
    const tokopedia_product = {id:14905,product_name:'Auto multi ended 01',img:'https://images.tokopedia.net/img/cache/200-square/VqbcmM/2022/11/18/7d45f9e6-9804-491f-89d4-54f9d959fa0e.png',product_sku:'AME01',channel:'tokopedia',description:'',pre_order:false,condition:1,stock:99,price:80000,weight:0.2,minimum_purchase:1,wholesale:null,variant:[tokopedia_variants]};
    const shopee_variants = {id:25532,variant_id:0,variant_name:'Auto multi ended 01',price:80000,stock:99,img:'https://cf.shopee.co.id/file/sg-11134201-22110-n57tfjdxv1jvf1',sku:'AME01'};
    const shopee_product = {id:15211,product_name:'Auto multi ended 01',img:'https://cf.shopee.co.id/file/sg-11134201-22110-n57tfjdxv1jvf1',product_sku:'AME01',channel:'shopee',description:'Automation product for testing purpose only',pre_order:false,condition:1,stock:99,price:80000,weight:0.2,minimum_purchase:0,wholesale:null,variant:[shopee_variants]};

    cookies = await login.loginViaAPI(email,password);
    // get list master data product
    response = await masterData.getListMasterDataProducts(cookies);
    await masterData.assertSuccessfullyGetMasterDataProducts(response);
    await masterData.assertMasterDataProducts(response);
    await masterData.assertPaginationMasterDataProductsFirstPage(response);
    // get master data product details
    response = await masterData.getMasterDataProductDetails(cookies,tokopedia_product.id);
    await masterData.assertSuccessfullyGetMasterDataProductsDetails(response);
    await masterData.assertMasterDataProductDetails(response,tokopedia_product);
    response = await masterData.getMasterDataProductDetails(cookies,shopee_product.id);
    await masterData.assertSuccessfullyGetMasterDataProductsDetails(response);
    await masterData.assertMasterDataProductDetails(response,shopee_product);
});

test('GET - Product List Tokopedia on Discount Creation Step 2 (tags : @api @api-get @mc-api)', async ({request})=>
{
    const email = 'akuna@mail.com';
    const password = 'Testingdev123!';

    cookies = await login.loginViaAPI(email,password);
    response = await masterData.getProductsListOnPromotionStep2(cookies,'tokopedia','discount');
    await masterData.assertSuccessfullyGetProductListOnPromotionStep2(response);
    await masterData.assertProductsListTokopediaOnPromotionStep2(response);
});

test('GET - Product List Shopee on Discount Creation Step 2 (tags : @api @api-get @mc-api)', async ({request})=>
{
    const email = 'akuna@mail.com';
    const password = 'Testingdev123!';

    cookies = await login.loginViaAPI(email,password);
    response = await masterData.getProductsListOnPromotionStep2(cookies,'shopee','discount');
    await masterData.assertSuccessfullyGetProductListOnPromotionStep2(response);
    await masterData.assertProductsListShopeeOnPromotionStep2(response);
});

test('GET - Product List Shopee & Tokopedia on Discount Creation Step 2 (tags : @api @api-get @mc-api)', async ({request})=>
{
    const email = 'akuna@mail.com';
    const password = 'Testingdev123!';

    cookies = await login.loginViaAPI(email,password);
    response = await masterData.getProductsListOnPromotionStep2(cookies,'tokopedia,shopee','discount');
    await masterData.assertSuccessfullyGetProductListOnPromotionStep2(response);
    await masterData.assertProductsListAllOnPromotionStep2(response)
});

test('GET - Product List Voucher Creation Step 2 (tags : @api @api-get @mc-api)', async ({request})=>
{
    const email = 'akuna@mail.com';
    const password = 'Testingdev123!';

    cookies = await login.loginViaAPI(email,password);
    response = await masterData.getProductsListOnPromotionStep2(cookies,'shopee','voucher');
    await masterData.assertSuccessfullyGetProductListOnPromotionStep2(response);
    await masterData.assertProductsListShopeeOnPromotionStep2(response);
});

test('POST - Sync Master Data Product and Check User Action Status Product Info (tags : @api @api-get @mc-api)', async ({request})=>
{
    const email = 'akuna@mail.com';
    const password = 'Testingdev123!';
    let sync_info_data = {sync_status:'done',synced_product_channels: ['tokopedia','shopee'],error_synced_channels: []}

    // login
    cookies = await login.loginViaAPI(email,password);
    // cek user action before sync
    response = await userAction.getUserActionSyncProductInfo(cookies);
    await userAction.assertSyncProductInfoData(response,sync_info_data);
    sync_info_data.sync_status = 'in_progress'
    // sync master data product
    response = await masterData.postSyncMasterDataProduct(cookies,sync_info_data.synced_product_channels);
    await masterData.assertSyncMasterDataProductIsInProgress(response);
    // cek user action during sync
    response = await userAction.getUserActionSyncProductInfo(cookies);
    await userAction.assertSyncProductInfoData(response,sync_info_data);
});