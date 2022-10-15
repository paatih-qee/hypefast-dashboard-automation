const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    editProfilePage = saasDashboard.getEditProfilePage();
    editProfileChangeEmailPage = saasDashboard.getChangeEmailPage();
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
    await productListPage.searchByProductName(await product.name);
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
    await productListPage.searchByProductName(await product.name);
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
    await productListPage.searchByProductName(await shopee_product.name);
    await productListPage.verifyGroupedProductwithVariantList(shopee_product, tokped_product);
    await productListPage.searchByProductName(await shopee_product.sku);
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
    await productListPage.searchByProductName(await product.name);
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
    await productListPage.searchByProductName(await product.name);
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
    await productListPage.verifyGroupedProductwithNoVariantList(shopee_product, tokped_product);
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

test.skip('Search with invalid keyword and product not found ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const product = {name:'',sku:'',category:'',};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee','tokopedia');
    // search by invalid keyword
    await productListPage.searchByProductName('Invalid Keyword');
    await productListPage.validateProductNotFound();
    // search by product name not found
    await productListPage.searchByProductName('Kwaci 2000');
    await productListPage.validateProductNotFound();
    // search by product SKU not found
    await productListPage.searchByProductName('ABCKMD009');
    await productListPage.validateProductNotFound();
    // search by unacceptable keyword
    await productListPage.searchByProductName(await product.stock);
    await productListPage.validateProductNotFound();
    await productListPage.searchByProductName(await product.category);
    await productListPage.validateProductNotFound();
    await productListPage.searchByProductName(await product.price);
    await productListPage.validateProductNotFound();
});

test.skip('Filter by marketplace when no marketplace connected ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const product = {name:'',sku:'',category:'',};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateNoMarketplaceConnection();
    await productListPage.filterByMarketplace('semua');
    await productListPage.validateProductNotFound();
    await productListPage.filterByMarketplace('shopee');
    await productListPage.validateProductNotFound();
    await productListPage.filterByMarketplace('tokopedia');
    await productListPage.validateProductNotFound();
});

test.skip('Search and Filter by marketplace when already connected to shopee ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const shopee_single_product = {name:'',sku:'', marketplace:'shopee'};
    const tokped_single_product = {name:'',sku:'', marketplace:'tokopedia'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee');
    await productListPage.filterByMarketplace('tokopedia');
    await productListPage.validateProductNotFound();
    await productListPage.searchByProductName(await tokped_single_product.name);
    await productListPage.validateProductNotFound();
    await productListPage.filterByMarketplace('shopee');
    await productListPage.searchByProductName(await shopee_single_product.name);
    await productListPage.viewDetailSingleProductwithNoVariant(shopee_single_product);
});

test.skip('Search and Filter by marketplace when already connected to tokopedia ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const shopee_single_product = {name:'',sku:'', marketplace:'shopee'};
    const tokped_single_product = {name:'',sku:'', marketplace:'tokopedia'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('tokopedia');
    await productListPage.filterByMarketplace('shopee');
    await productListPage.validateProductNotFound();
    await productListPage.searchByProductName(await shopee_single_product.name);
    await productListPage.validateProductNotFound();
    await productListPage.filterByMarketplace('tokopedia');
    await productListPage.searchByProductName(await tokped_single_product.name);
    await productListPage.viewDetailSingleProductwithNoVariant(tokped_single_product);
});

test.skip('Search and Filter by marketplace when already connected to shopee and tokopedia ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const shopee_product = {name:'',sku:'', marketplace:'shopee'};
    const tokped_product = {name:'',sku:'', marketplace:'tokopedia'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee','tokopedia');
    await productListPage.validateProductIsExist();
    await productListPage.filterByMarketplace('shopee');
    await productListPage.searchByProductName(shopee_product.name);
    await productListPage.verifyGroupedProductwithNoVariantList(shopee_product, tokped_product);
    await productListPage.filterByMarketplace('tokopedia');
    await productListPage.searchByProductName(tokped_product.name);
    await productListPage.verifyGroupedProductwithNoVariantList(shopee_product, tokped_product);
});

test.skip('Filter by product stock ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const product = {name:'',sku:'', stock:100, marketplace:'shopee'};
    const min_stock = (product.stock - 1).toString();
    const max_stock = (product.stock + 1).toString();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee','tokopedia');
    await productListPage.validateProductIsExist();
    await productListPage.filterByMinimumStock(min_stock);
    await productListPage.filterByMaximumStock(max_stock);
    await productListPage.verifySingleProductwithNoVariantList(product);
    await productListPage.clickAturUlangFilter();
    await productListPage.filterByMinimumStock(min_stock);
    await productListPage.searchByProductName(product.name);
    await productListPage.verifySingleProductwithNoVariantList(product);
    await productListPage.clickAturUlangFilter();
    await productListPage.filterByMaximumStock(max_stock);
    await productListPage.searchByProductName(product.name);
    await productListPage.verifySingleProductwithNoVariantList(product);
    await productListPage.clickAturUlangFilter();
    await productListPage.filterByInvalidStockRange(min_stock, max_stock);
});

test.skip('Go to product list page with unverified user ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const unverified_account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(unverified_account.email, unverified_account.password);
    await homePage.goToProductList();
    await productListPage.validateProductListPageForUnverifiedUser();
});

test.skip('Already connected with shopee and change email to unverified ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee');
    // change email
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(update_email_data);
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee');
    await productListPage.validateSyncronizeProductDataLinkIsDisabled();
});

test.skip('Already connected with tokopedia and change email to unverified ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('tokopedia');
    // change email
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(update_email_data);
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('tokopedia');
    await productListPage.validateSyncronizeProductDataLinkIsDisabled();
});

test.skip('Already connected with shopee and tokopedia and change email to unverified ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee','tokopedia');
    // change email
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(update_email_data);
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    await homePage.goToProductList();
    await productListPage.validateMarketplaceConnection('shopee','tokopedia');
    await productListPage.validateSyncronizeProductDataLinkIsDisabled();
});