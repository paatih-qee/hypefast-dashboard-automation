const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    promotionPage = saasDashboard.getPromotionPage();
    productListPage = saasDashboard.getProductListPage();
    await loginPage.goToLoginPage();
});

test.skip('Search and view detail on product tokopedia only with variant ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const product = {name:'',sku:''};
    const variant1 = {name:'',sku:''};
    const variant2 = {name:'',sku:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('tokopedia');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(product.name);
    await productListPage.verifySingleProductwithVariantList(product,variant1,variant2);
    await productListPage.viewDetailSingleProductwithVariant(product,variant1,variant2);
});

test.skip('Search and view detail on product shopee only with variant ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const product = {name:'',sku:''};
    const variant1 = {name:'',sku:''};
    const variant2 = {name:'',sku:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(product.name);
    await productListPage.verifySingleProductwithVariantList(product,variant1,variant2);
    await productListPage.viewDetailSingleProductwithVariant(product,variant1,variant2);
});

test.skip('Search and view detail on grouped product shopee and tokopedia with variant ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const shopee_product = {name:'',sku:'', marketplace:'shopee'};
    const varian_shopee1 = {name:'',sku:''}
    const varian_shopee2 = {name:'',sku:''}
    const tokped_product = {name:'',sku:'', marketplace:'tokopedia'};
    const varian_tokped1 = {name:'',sku:''}
    const varian_tokped2 = {name:'',sku:''}
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee','tokopedia');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(shopee_product.name);
    await productListPage.verifyGroupedProductwithVariantList(shopee_product, tokped_product);
    await productListPage.verifyGroupedProductVariantShopee(shopee_product,varian_shopee1,varian_shopee2);
    await productListPage.verifyGroupedProductVariantTokopedia(tokped_product,varian_tokped1,varian_tokped2);
    await productListPage.viewDetailGroupedProductwithVariant(shopee_product,varian_shopee1,varian_shopee2);
    await productListPage.viewDetailGroupedProductwithVariant(tokped_product,varian_tokped1,varian_tokped2);
});

test.skip('Search and view detail on product tokopedia only with no variant ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const product = {name:'',sku:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('tokopedia');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(product.name);
    await productListPage.verifySingleProductwithNoVariantList(product);
    await productListPage.viewDetailSingleProductwithNoVariant(product);
});

test.skip('Search and view detail on product shopee only with no variant ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const product = {name:'',sku:''};
    const variant1 = {name:'',sku:''};
    const variant2 = {name:'',sku:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(product.name);
    await productListPage.verifySingleProductwithNoVariantList(product);
    await productListPage.viewDetailSingleProductwithNoVariant(product);

});

test.skip('Search and view detail on grouped product shopee and tokopedia with no variant ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const shopee_product = {name:'',sku:'', marketplace:'shopee'};
    const tokped_product = {name:'',sku:'', marketplace:'tokopedia'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee','tokopedia');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(shopee_product.name);
    await productListPage.verifyGroupedProductwithNoVariantList(shopee_product, tokped_product)
    await productListPage.viewDetailGroupedProductwithNoVariant(shopee_product);
    await productListPage.viewDetailGroupedProductwithNoVariant(tokped_product);
});

test.skip('Already connected with shopee and have no data from marketplace ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee');
    await productListPage.filterByMarketplace('shopee');
    await productListPage.validateNoProductData();
});

test.skip('Already connected with tokopedia and have no data from marketplace ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('tokopedia');
    await productListPage.filterByMarketplace('tokopedia');
    await productListPage.validateNoProductData();
});

test.skip('Already connected with shopee and tokopedia and have no data from marketplace ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee','tokopedia');
    await productListPage.filterByMarketplace('semua');
    await productListPage.validateNoProductData();
});

test.skip('Sync product data when already connected to shopee ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee');
    await productListPage.clickSyncronizeProductDataLink();
    await productListPage.validateSyncProductInProgress();
    await productListPage.validateSyncProductFinished();
});

test.skip('Sync product data when already connected to tokopedia ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('tokopedia');
    await productListPage.clickSyncronizeProductDataLink();
    await productListPage.validateNoPopupMarketplaceConnection();
    await productListPage.validateSyncProductInProgress();
    await productListPage.validateSyncProductFinished();
});

test.skip('Sync product data when already connected to shopee and tokopedia ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee','tokopedia');
    await productListPage.clickSyncronizeProductDataLink();
    await productListPage.validateSyncProductInProgress();
    await productListPage.validateSyncProductFinished();
});

test.skip('Access to Marketplace Connection form Product List Page and Check notification on Promotion List ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateNoMarketplaceConnection();
    await productListPage.verifyPopupAddMarketplaceConnectionAndStayOnProductListPage();
    await productListPage.verifyPopupAddMarketplaceConnectionAndAccessMarketplaceConnectionPage();
    await mpConnectionPage.verifyNoMarketplaceConnected();
    await homePage.goToMyPromotionMenu();
    await promotionPage.validateNotificationBarProductDataSync();
});

test.skip('Validate last sync notification on Promotion List more than 1 hour ago ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    // need to setup unsyncronized jobs to check this scenario
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await promotionPage.validateLastSyncLessThanOneDayAgo();
});

test.skip('Validate last sync notification on Promotion List more than 1 day ago ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    // need to setup unsyncronized jobs to check this scenario
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await promotionPage.validateLastSyncMoreThanOneDayAgo();
});

test.skip('Validate last sync notification on Promotion List less than 1 day ago ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee','tokopedia');
    await productListPage.clickSyncronizeProductDataLink();
    await productListPage.validateSyncProductInProgress();
    await productListPage.validateSyncProductFinished();
    await homePage.goToMyPromotionMenu();
    await promotionPage.validateLastSyncLessThanOneHourAgo();
});
