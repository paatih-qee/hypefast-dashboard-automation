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
    productList = saasDashboard.getProductListPage();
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
    await productList.validateMarketplaceConnection('tokopedia');
    await productList.validateProductIsExist();
    await productList.searchByProductName(product.name);
    await productList.verifySingleProductwithVariantList(product,variant1,variant2);
    await productList.viewDetailSingleProductwithVariant(product,variant1,variant2);
});

test.skip('Search and view detail on product shopee only with variant ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const product = {name:'',sku:''};
    const variant1 = {name:'',sku:''};
    const variant2 = {name:'',sku:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productList.validateMarketplaceConnection('shopee');
    await productList.validateProductIsExist();
    await productList.searchByProductName(product.name);
    await productList.verifySingleProductwithVariantList(product,variant1,variant2);
    await productList.viewDetailSingleProductwithVariant(product,variant1,variant2);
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
    await productList.validateMarketplaceConnection('shopee','tokopedia');
    await productList.validateProductIsExist();
    await productList.searchByProductName(shopee_product.name);
    await productList.verifyGroupedProductwithVariantList(shopee_product, tokped_product);
    await productList.verifyGroupedProductVariantShopee(shopee_product,varian_shopee1,varian_shopee2);
    await productList.verifyGroupedProductVariantTokopedia(tokped_product,varian_tokped1,varian_tokped2);
    await productList.viewDetailGroupedProductwithVariant(shopee_product,varian_shopee1,varian_shopee2);
    await productList.viewDetailGroupedProductwithVariant(tokped_product,varian_tokped1,varian_tokped2);
});

test.skip('Search and view detail on product tokopedia only with no variant ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const product = {name:'',sku:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productList.validateMarketplaceConnection('tokopedia');
    await productList.validateProductIsExist();
    await productList.searchByProductName(product.name);
    await productList.verifySingleProductwithNoVariantList(product);
    await productList.viewDetailSingleProductwithNoVariant(product);
});

test.skip('Search and view detail on product shopee only with no variant ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const product = {name:'',sku:''};
    const variant1 = {name:'',sku:''};
    const variant2 = {name:'',sku:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productList.validateMarketplaceConnection('shopee');
    await productList.validateProductIsExist();
    await productList.searchByProductName(product.name);
    await productList.verifySingleProductwithNoVariantList(product);
    await productList.viewDetailSingleProductwithNoVariant(product);

});

test.skip('Search and view detail on grouped product shopee and tokopedia with no variant ( tags: @melaka-products @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const shopee_product = {name:'',sku:'', marketplace:'shopee'};
    const tokped_product = {name:'',sku:'', marketplace:'tokopedia'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToProductList();
    await productList.validateMarketplaceConnection('shopee','tokopedia');
    await productList.validateProductIsExist();
    await productList.searchByProductName(shopee_product.name);
    await productList.verifyGroupedProductwithNoVariantList(shopee_product, tokped_product)
    await productList.viewDetailGroupedProductwithNoVariant(shopee_product);
    await productList.viewDetailGroupedProductwithNoVariant(tokped_product);
});



