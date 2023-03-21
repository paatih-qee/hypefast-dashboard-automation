const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    editProfileChangeEmailPage = saaSDashboard.getChangeEmailPage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    promotionPage = saaSDashboard.getPromotionPage();
    productListPage = saaSDashboard.getProductListPage();
    managementInventoryProductListPage = saaSDashboard.getManagementInventoryProductListPage();
    await loginPage.goToLoginPage();
});

test('Search and view detail on product tokopedia only with variant ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const product = {name:'Auto Tokped Single With Varian', sku:'', marketplace:'Tokopedia', category:'Film & Musik/Musik/CD & DVD Musik', stock:'200', desc:'Product Automation Tokped Only With Variant', preorder:'Ya', condition:'Baru', weight:'0.2 Kg', price:'Rp 80.000',min_order:'1', wholesale_price:[]};
    const variant1 = {name:'POP',sku:'OTOTEST02A',stock:'100',price:'Rp80.000'};
    const variant2 = {name:'JAZZ',sku:'OTOTEST02B',stock:'100',price:'Rp80.000'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('tokopedia','shopee','tiktok');
    await productListPage.searchByProductName(await product.name);
    await productListPage.verifySingleProductwithVariantList(product,variant1,variant2);
    await productListPage.viewDetailSingleProductwithVariant(product,variant1,variant2);
});

test('Search and view detail on product shopee only with variant ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const product = {name:'Auto Shopee Single With Varian', sku:'OTOTEST06', marketplace:'Shopee', category:'Hobi & Koleksi/CD, DVD & Bluray', desc:'Auto Product Single With Variant', preorder:'Ya', condition:'Lama', weight:'0.1 Kg', price:'Rp 90.000',min_order:'0', stock:'100', total_variant:'2', wholesale_price:[['12','36','88.000'],['37','64','85.000']]};
    const variant1 = {name:'POP',sku:'OTOTEST06A',stock:'0',price:'Rp90.000'};
    const variant2 = {name:'JAZZ',sku:'OTOTEST06B',stock:'100',price:'Rp90.000'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('tokopedia','shopee','tiktok');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(await product.name);
    await productListPage.verifySingleProductwithVariantList(product,variant1,variant2);
    await productListPage.viewDetailSingleProductwithVariant(product,variant1,variant2);
});

test('Search and view detail on product tiktok only with variant ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const product = {name:'Auto Grouped With Variant', sku:'', marketplace:'TikTok Shop', category:'Telepon & Elektronik/Aksesori Ponsel/Casing, Pelindung Layar, & Stiker', desc:'Iphone Case With Varian Good Condition Desc', preorder:'Tidak', condition:'Baru', weight:'0.1 Kg', price:'Rp 3.000', min_order:'0', stock:'193', total_variant:'2', wholesale_price:[]};
    const variant1 = {name:'Black', sku:'OTOTEST04A', stock:'97', price:'Rp3.000'};
    const variant2 = {name:'Red', sku:'OTOTEST04B', stock:'96', price:'Rp3.000'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('tokopedia', 'shopee', 'tiktok');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(product.name);
    await productListPage.verifySingleProductwithVariantList(product, variant1, variant2);
    await productListPage.viewDetailSingleProductwithVariant(product, variant1, variant2);
});


test('Search and view detail on grouped product shopee and tokopedia with variant ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const shopee_product = {name:'Auto Grouped With Varian', sku:'OTOTEST04', marketplace:'Shopee', category:'Hobi & Koleksi/CD, DVD & Bluray', desc:'Test Product Auto Grouped', preorder:'Ya', condition:'Lama', weight:'0.1 Kg', price:'Rp 30.000',min_order:'0', stock:'300', total_variant:'3', wholesale_price:[]};
    const variant_shopee1 = {name:'POP',sku:'OTOTEST04A',stock:'100',price:'Rp30.000'};
    const variant_shopee2 = {name:'JAZZ',sku:'OTOTEST04B',stock:'100',price:'Rp30.000'};
    const variant_shopee3 = {name:'ROCK',sku:'OTOTEST04C',stock:'100',price:'Rp30.000'};
    const tokped_product = {name:'Auto Grouped With Varian', sku:'', marketplace:'Tokopedia', category:'Film & Musik/Musik/CD & DVD Musik', desc:'Auto product grouped with varian', preorder:'Tidak', condition:'Baru', weight:'0.1 Kg', price:'Rp 30.000',min_order:'1', stock:'500', total_variant:'3', wholesale_price:[['120','239','20.000'],['240','10.000','18.000']]};
    const variant_tokped1 = {name:'POP',sku:'OTOTEST04A',stock:'100',price:'Rp30.000'};
    const variant_tokped2 = {name:'JAZZ',sku:'OTOTEST04B',stock:'100',price:'Rp30.000'};
    const variant_tokped3 = {name:'ROCK',sku:'OTOTEST04C',stock:'300',price:'Rp30.000'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(await shopee_product.name);
    await productListPage.verifyGroupedProductwithVariantList(shopee_product, tokped_product);
    await productListPage.searchByProductName(await shopee_product.sku);
    await productListPage.verifyGroupedProductwithVariantList(shopee_product, tokped_product);
    await productListPage.verifyGroupedProductVariantShopee(shopee_product,variant_shopee1,variant_shopee2,variant_shopee3);
    await productListPage.verifyGroupedProductVariantTokopedia(tokped_product,variant_tokped1,variant_tokped2,variant_tokped3);
    await productListPage.viewDetailGroupedProductwithVariant(shopee_product,variant_shopee1,variant_shopee2);
    await productListPage.viewDetailGroupedProductwithVariant(tokped_product,variant_tokped1,variant_tokped2);
});

// SAAS-3704 (in progress development) - Scenario 2 - First Grouping (Green Color)
test.skip('Search and view detail on grouped product shopee, tokopedia and tiktok with variant ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const shopee_product = {name:'Auto Grouped Variant Smartphone Case', sku:'AUTO-GROUP-VARIANT-CASE', marketplace:'shopee', category:'Handphone & Aksesoris/Aksesoris/Casing & Skin/Casing & Skin Handphone', desc:'Auto Grouped Variant Smartphone Case', preorder:'Tidak', condition:'Baru', weight:'0.1 Kg', price:'Rp 50.000',min_order:'0', stock:'100', total_variant:'2', wholesale_price:[]};
    const variant_shopee1 = {name:'hitam',sku:'AUTO-GROUP-VARIANT-CASE',stock:'50',price:'Rp50.000'};
    const variant_shopee2 = {name:'merah',sku:'AUTO-GROUP-VARIANT-CASE',stock:'50',price:'Rp50.000'};
    const tokped_product = {name:'Different A Auto Grouped Variant Smartphone Case', sku:'AUTO-GROUP-VARIANT-CASE', marketplace:'tokopedia', category:'Handphone & Tablet/Power Bank/Power Case', desc:'Different A Auto Grouped Variant Smartphone Case Desc', preorder:'Tidak', condition:'Baru', weight:'0.1 Kg', price:'Rp 100.000',min_order:'1', stock:'100', total_variant:'1', wholesale_price:[]};
    const variant_tokped1 = {name:'Hitam',sku:'AUTO-GROUP-VARIANT-CASE',stock:'100',price:'Rp100.000'};
    const tiktok_product = {name:'Auto Grouped Variant Smartphone Case', sku:'', marketplace:'tiktok', category:'Phones & Electronics - Phone Accessories - Cases, Screen Protectors & Stickers', desc:'Auto Grouped Variant Smartphone Case Desc', preorder:'Tidak', condition:'Baru', weight:'0.1 Kg', price:'Rp 30.000',min_order:'', stock:'200', total_variant:'2', wholesale_price:[]};
    const variant_tiktok1 = {name:'Black',sku:'',stock:'100',price:'Rp50.000'};
    const variant_tiktok2 = {name:'Red',sku:'',stock:'100',price:'Rp50.000'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(tokped_product.name);
    await productListPage.verifyGroupedProductwithVariantList(shopee_product, tokped_product, tiktok_product);
    await productListPage.filterByMarketplace('shopee');
    await productListPage.searchByProductName(shopee_product.sku);
    await productListPage.verifyGroupedProductwithVariantList(shopee_product, tokped_product, tiktok_product);
    await productListPage.verifyGroupedProductVariantShopee(shopee_product,variant_shopee1,variant_shopee2);
    await productListPage.verifyGroupedProductVariantTokopedia(tokped_product,variant_tokped1);
    await productListPage.verifyGroupedProductVariantTiktok(tiktok_product,variant_tiktok1,variant_tiktok2);
    await productListPage.viewDetailGroupedProductwithVariant(shopee_product,variant_shopee1,variant_shopee2);
    await productListPage.viewDetailGroupedProductwithVariant(tokped_product,variant_tokped1);
    await productListPage.viewDetailGroupedProductwithVariant(tiktok_product,variant_tiktok1,variant_tiktok2);
});

// SAAS-3704 (in progress development) - Scenario 2 - Second Grouping (Blue Color)
test.skip('Search and view detail on grouped product shopee, tokopedia and tiktok with single ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const shopee_product = {name:'Auto Grouped Single Smartphone Case', sku:'AUTO-GROUP-SINGLE-CASE', marketplace:'shopee', category:'Handphone & Aksesoris/Aksesoris/Casing & Skin/Casing & Skin Handphone', desc:'Auto Grouped Single Smartphone Case', preorder:'Tidak', condition:'Baru', weight:'0.1 Kg', price:'Rp 50.000',min_order:'0', stock:'50', wholesale_price:[]};
    const tokped_product = {name:'Different A Auto Grouped Single Smartphone Case', sku:'AUTO-GROUP-SINGLE-CASE', marketplace:'tokopedia', category:'Handphone & Tablet/Power Bank/Power Case', desc:'Different A Auto Grouped Single Smartphone Case Desc', preorder:'Tidak', condition:'Baru', weight:'0.1 Kg', price:'Rp 100.000',min_order:'1', stock:'100', wholesale_price:[]};
    const tiktok_product = {name:'Auto Grouped Single Smartphone Case', sku:'', marketplace:'tiktok', category:'Phones & Electronics - Phone Accessories - Cases, Screen Protectors & Stickers', desc:'Auto Grouped Single Smartphone Case', preorder:'Tidak', condition:'Baru', weight:'0.1 Kg', price:'Rp 500.000',min_order:'', stock:'500 ', wholesale_price:[]};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(tokped_product.name);
    await productListPage.verifyGroupedProductwithNoVariantList(shopee_product, tokped_product, tiktok_product);
    await productListPage.viewDetailGroupedProductwithNoVariant(shopee_product);
    await productListPage.viewDetailGroupedProductwithNoVariant(tokped_product);
    await productListPage.viewDetailGroupedProductwithNoVariant(tiktok_product);
    await productListPage.filterByMarketplace('tiktok');
    await productListPage.searchByProductName(tiktok_product.name);
    await productListPage.verifyGroupedProductwithNoVariantList(shopee_product, tokped_product, tiktok_product);
    await productListPage.viewDetailGroupedProductwithNoVariant(shopee_product);
    await productListPage.viewDetailGroupedProductwithNoVariant(tokped_product);
    await productListPage.viewDetailGroupedProductwithNoVariant(tiktok_product);
});

test.skip('Search and view detail on grouped product shopee, tokopedia and tiktok with variant. But tiktok connection expired ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''}; // Will be added later for account shopee tokopedia variant but tiktok variant is expired
    const shopee_product = {name:'Auto Grouped With Varian', sku:'OTOTEST04', marketplace:'shopee', category:'Hobi & Koleksi/CD, DVD & Bluray', desc:'Test Product Auto Grouped', preorder:'Ya', condition:'Lama', weight:'0.1 Kg', price:'Rp 30.000',min_order:'0', stock:'300', total_variant:'3', wholesale_price:[]};
    const variant_shopee1 = {name:'POP',sku:'OTOTEST04A',stock:'100',price:'Rp30.000'};
    const variant_shopee2 = {name:'JAZZ',sku:'OTOTEST04B',stock:'100',price:'Rp30.000'};
    const variant_shopee3 = {name:'ROCK',sku:'OTOTEST04C',stock:'100',price:'Rp30.000'};
    const tokped_product = {name:'Auto Grouped With Varian', sku:'', marketplace:'tokopedia', category:'Film & Musik/Musik/CD & DVD Musik', desc:'Auto product grouped with varian', preorder:'Tidak', condition:'Baru', weight:'0.1 Kg', price:'Rp 30.000',min_order:'1', stock:'500', total_variant:'3', wholesale_price:[['120','239','20.000'],['240','10.000','18.000']]};
    const variant_tokped1 = {name:'POP',sku:'OTOTEST04A',stock:'100',price:'Rp30.000'};
    const variant_tokped2 = {name:'JAZZ',sku:'OTOTEST04B',stock:'100',price:'Rp30.000'};
    const variant_tokped3 = {name:'ROCK',sku:'OTOTEST04C',stock:'300',price:'Rp30.000'};
    const tiktok_product = {name:'Auto Grouped With Varian Good Condition', sku: '', marketplace:'tiktok', category:'Toys & Hobbies - Musical Instruments & Accessories - Music Accessories', desc:'Tiktok Auto product grouped with varian', preorder:'', condition:'', weight:'0.1 Kg', price:'Rp 30.000',min_order:'', stock:'300', total_variant:'3', wholesale_price:[]};
    const variant_tiktok1 = {name:'POP',sku:'OTOTEST04A',stock:'100',price:'Rp30.000'};
    const variant_tiktok2 = {name:'JAZZ',sku:'OTOTEST04B',stock:'100',price:'Rp30.000'};
    const variant_tiktok3 = {name:'ROCK',sku:'OTOTEST04C',stock:'300',price:'Rp30.000'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(tiktok_product.name);
    await productListPage.validateProductNotFound();
    await productListPage.searchByProductName(shopee_product.name);
    await productListPage.verifyGroupedProductwithVariantList(shopee_product, tokped_product);
    await productListPage.searchByProductName(tokped_product.name);
    await productListPage.verifyGroupedProductwithVariantList(shopee_product, tokped_product);
    await productListPage.verifyGroupedProductVariantShopee(shopee_product,variant_shopee1,variant_shopee2,variant_shopee3);
    await productListPage.verifyGroupedProductVariantTokopedia(tokped_product,variant_tokped1,variant_tokped2,variant_tokped3);
    await productListPage.viewDetailGroupedProductwithVariant(shopee_product,variant_shopee1,variant_shopee2);
    await productListPage.viewDetailGroupedProductwithVariant(tokped_product,variant_tokped1,variant_tokped2);
});

test('Search and view detail on product tokopedia only with no variant ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const product = {name:'Auto Tokped Single No Varian', sku:'OTOTEST01', marketplace:'Tokopedia', category:'Film & Musik/Musik/CD & DVD Musik',desc:'Product Only On Tokopedia And Have No Varian', preorder:'Tidak', condition:'Baru', weight:'0.1 Kg', price:'Rp 50.000',min_order:'1', stock:'0', total_variant:'0', wholesale_price:[['20','49','45.000'],['50','99','40.000'],['100','10.000','35.000']]};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(await product.name);
    await productListPage.verifySingleProductwithNoVariantList(product);
    await productListPage.viewDetailSingleProductwithNoVariant(product);
});

test('Search and view detail on product shopee only with no variant ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const product = {name:'Auto Shopee Single No Varian', sku:'OTOTEST05', marketplace:'Shopee', category:'Hobi & Koleksi/CD, DVD & Bluray', stock:'100', desc:'Auto product single no varian', preorder:'Tidak', condition:'Baru', weight:'0.1 Kg', price:'Rp 80.000',min_order:'0', total_variant:'0', wholesale_price:[['12','36','78.000'],['37','64','75.000']]};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(await product.name);
    await productListPage.verifySingleProductwithNoVariantList(await product);
    await productListPage.viewDetailSingleProductwithNoVariant(await product);

});

test('Search and view detail on product tiktok only with no variant ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const product = {name:'Case Iphone Good Condition In Black Color 010101', sku:'', marketplace:'TikTok Shop', category:'Telepon & Elektronik/Aksesori Ponsel/Casing, Pelindung Layar, & Stiker', desc:'Case Iphone Good Condition In Black Color Desc', preorder:'Tidak', condition:'Baru', weight:'0.1 Kg', price:'Rp 100.000', min_order:'0', stock:'10', total_variant:'0', wholesale_price:[]};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(product.name);
    await productListPage.verifySingleProductwithNoVariantList(product);
    await productListPage.viewDetailSingleProductwithNoVariant(product);
});

test('Search and view detail on product tiktok only with no variant and expired connection ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};
    const product = {name:'Valve Steam Deck 512 GB of large storage', sku:'', marketplace:'TikTok Shop', category:'Data Storage & Software', desc:'Valve Steam Game that has largest storage of 512 GB', preorder:'Tidak', condition:'Baru', weight:'5 Kg', price:'Rp 20.000.000', min_order:'0', stock:'50', total_variant:'0', wholesale_price:[]};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    // If connection expired, icon of related marketplace should not be shown (same as marketplace unconnected)
    await productListPage.validateMarketplaceUnconnected('tiktok');
    await productListPage.validateNoProductData();
    await productListPage.searchByProductName(product.name);
    await productListPage.validateProductNotFound();
});

test('Search and view detail on grouped product shopee and tokopedia with no variant ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const shopee_product = {name:'Auto Grouped Shopee No Varian', sku:'OTOTEST03', marketplace:'Shopee', category:'Hobi & Koleksi/CD, DVD & Bluray', desc:'Product Auto Grouped', preorder:'Tidak', condition:'Baru', weight:'0.3 Kg', price:'Rp 100.000',min_order:'0', stock:'0', total_variant:'0', wholesale_price:[]};
    const tokped_product = {name:'Auto Grouped No Varian', sku:'OTOTEST03', marketplace:'Tokopedia', category:'Film & Musik/Musik/CD & DVD Musik', desc:'Auto Grouped No Variant', preorder:'Tidak', condition:'Baru', weight:'0.3 Kg', price:'Rp 10.000',min_order:'1', stock:'0', total_variant:'0', wholesale_price:[]};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(shopee_product.name);
    await productListPage.verifyGroupedProductwithNoVariantList(shopee_product, tokped_product);
    await productListPage.viewDetailGroupedProductwithNoVariant(shopee_product);
    await productListPage.viewDetailGroupedProductwithNoVariant(tokped_product);
});

test.skip('Search and view detail on grouped product shopee, tokopedia and tiktok with no variant ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const shopee_product = {name:'Auto Grouped Shopee No Varian', sku:'OTOTEST03', marketplace:'shopee', category:'Hobi & Koleksi/CD, DVD & Bluray', desc:'Product Auto Grouped', preorder:'Tidak', condition:'Baru', weight:'0.3 Kg', price:'Rp 100.000',min_order:'0', stock:'0', total_variant:'0', wholesale_price:[]};
    const tokped_product = {name:'Auto Grouped No Varian', sku:'OTOTEST03', marketplace:'tokopedia', category:'Film & Musik/Musik/CD & DVD Musik', desc:'Auto Grouped No Variant', preorder:'Tidak', condition:'Baru', weight:'0.3 Kg', price:'Rp 10.000',min_order:'1', stock:'0', total_variant:'0', wholesale_price:[]};
    const tiktok_product = {name:'Auto Grouped Tiktok No Varian', sku: 'OTOTEST03', marketplace:'tiktok', category:'Phones & Electronics - Audio & Video - Audio & Video Accessories', desc:'Auto Grouped Tiktok No Varian Description', preorder:'', condition:'', weight:'0.3 Kg', price:'Rp 100.000', min_order:'', stock:'0', total_variant:'0', wholesale_price:[]};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok');
    await productListPage.validateProductIsExist();
    await productListPage.searchByProductName(tiktok_product.name);
    await productListPage.verifyGroupedProductwithNoVariantList(shopee_product, tokped_product, tiktok_product);
    await productListPage.viewDetailGroupedProductwithNoVariant(shopee_product);
    await productListPage.viewDetailGroupedProductwithNoVariant(tokped_product);
    await productListPage.viewDetailGroupedProductwithNoVariant(tiktok_product);
});

test('Already connected with shopee and have no data from marketplace ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel)', async ({page})=>
{
    const account = {email:'shopee_only_dummy@mail.com', password:'Testingdev123!'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceUnconnected('tokopedia', 'tiktok');
    await productListPage.validateNoProductData();
    await productListPage.filterByMarketplace('tokopedia');
    await productListPage.validateProductNotFound();
    await productListPage.filterByMarketplace('tiktok');
    await productListPage.validateProductNotFound();
});

test('Access to Marketplace Connection form Product List Page and Check notification on Promotion List ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateNoMarketplaceConnection();
    await productListPage.clickSyncronizeProductDataButton();
    await productListPage.verifyPopupAddMarketplaceConnectionAndStayOnProductListPage();
    await productListPage.clickSyncronizeProductDataButton();
    await productListPage.verifyPopupAddMarketplaceConnectionAndAccessMarketplaceConnectionPage();
    await mpConnectionPage.verifyNoMarketplaceConnected();
    await homePage.goToMyPromotionMenu();
    await promotionPage.clickCreateNewPromotionButton();
    await promotionPage.validateNotificationBarProductDataSync();
});

test('Search with invalid keyword and product not found ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const product = {name:'Auto Tokped Single With Varian', sku:'', marketplace:'Tokopedia', category:'Film & Musik/Musik/CD & DVD Musik', stock:'200', desc:'Product Automation Tokped Only With Variant', preorder:'Ya', condition:'Baru', weight:'0.2 Kg', price:'Rp 80.000',min_order:'1', wholesale_price:[]};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia');
    // await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok'); Commented until Titok is released on Staging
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

test('Filter by marketplace when no marketplace connected ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateNoMarketplaceConnection();
});

test('Search and Filter by marketplace when already connected to shopee only ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel)', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const tokped_single_product = {name:'Auto Tokped Single With Varian', sku:'', marketplace:'Tokopedia', category:'Film & Musik/Musik/CD & DVD Musik', stock:'200', desc:'Product Automation Tokped Only With Variant', preorder:'Ya', condition:'Baru', weight:'0.2 Kg', price:'Rp 80.000',min_order:'1', wholesale_price:[]};
    const shopee_single_product = {name:'Auto Tempat Sampah Kaleng', sku:'', marketplace:'Shopee', category:'Perlengkapan Rumah/Perawatan Rumah/Tempat Sampah', stock:'1.100', desc:'Tempat Sampah Kaleng Tapi Bukan Kaleng Kaleng', preorder:'Tidak', condition:'Baru', weight:'8 Kg', price:'Rp 50.000',min_order:'0', total_variant:'0', wholesale_price:[]};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee');
    await productListPage.validateMarketplaceUnconnected('tokopedia','tiktok');
    await productListPage.filterByMarketplace('tokopedia');
    await productListPage.validateProductNotFound();
    await productListPage.searchByProductName(await tokped_single_product.name);
    await productListPage.validateProductNotFound();
    await productListPage.filterByMarketplace('shopee');
    await productListPage.searchByProductName(await shopee_single_product.name);
    await productListPage.viewDetailSingleProductwithNoVariant(shopee_single_product);
});

test('Search and Filter by marketplace when already connected to shopee and tokopedia ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const shopee_product = {name:'Auto Grouped Shopee No Varian', sku:'OTOTEST03', marketplace:'Shopee', category:'Hobi & Koleksi/CD, DVD & Bluray', desc:'Product Auto Grouped', preorder:'Tidak', condition:'Baru', weight:'0.3 Kg', price:'Rp 100.000',min_order:'0', stock:'0', total_variant:'0', wholesale_price:[]};
    const tokped_product = {name:'Auto Grouped No Varian', sku:'OTOTEST03', marketplace:'Tokopedia', category:'Film & Musik/Musik/CD & DVD Musik', desc:'Auto Grouped No Variant', preorder:'Tidak', condition:'Baru', weight:'0.3 Kg', price:'Rp 10.000',min_order:'1', stock:'0', total_variant:'0', wholesale_price:[]};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok');
    await productListPage.validateProductIsExist();
    await productListPage.filterByMarketplace('shopee');
    await productListPage.searchByProductName(shopee_product.name);
    await productListPage.verifyGroupedProductwithNoVariantList(shopee_product, tokped_product);
    await productListPage.filterByMarketplace('tokopedia');
    await productListPage.searchByProductName(tokped_product.name);
    await productListPage.verifyGroupedProductwithNoVariantList(shopee_product, tokped_product);
    await productListPage.filterByMultipleMarketplace('shopee & tokopedia');
    await productListPage.searchByProductName(shopee_product.name);
    await productListPage.verifyGroupedProductwithNoVariantList(shopee_product, tokped_product);
});

test.skip('Search and Filter by marketplace when already connected to shopee, tokopedia and tiktok ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const shopee_product = {name:'Auto Grouped Shopee No Varian', sku:'OTOTEST03', marketplace:'shopee', category:'Hobi & Koleksi/CD, DVD & Bluray', desc:'Product Auto Grouped', preorder:'Tidak', condition:'Baru', weight:'0.3 Kg', price:'Rp 100.000',min_order:'0', stock:'0', total_variant:'0', wholesale_price:[]};
    const tokped_product = {name:'Auto Grouped No Varian', sku:'OTOTEST03', marketplace:'tokopedia', category:'Film & Musik/Musik/CD & DVD Musik', desc:'Auto Grouped No Variant', preorder:'Tidak', condition:'Baru', weight:'0.3 Kg', price:'Rp 10.000',min_order:'1', stock:'0', total_variant:'0', wholesale_price:[]};
    const tiktok_product = {name:'Auto Grouped Tiktok No Varian', sku:'OTOTEST03', marketplace:'tiktok', category:'Phones & Electronics - Audio & Video - Audio & Video Accessories', desc:'Auto Grouped Tiktok No Varian Description', preorder:'', condition:'', weight:'0.3 Kg', price:'Rp 100.000', min_order:'', stock:'0', total_variant:'0', wholesale_price:[]};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee', 'tokopedia', 'tiktok');
    await productListPage.validateProductIsExist();
    await productListPage.filterByMarketplace('shopee');
    await productListPage.searchByProductName(shopee_product.name);
    await productListPage.verifyGroupedProductwithNoVariantList(shopee_product, tokped_product, tiktok_product);
    await productListPage.filterByMarketplace('tokopedia');
    await productListPage.searchByProductName(tokped_product.name);
    await productListPage.verifyGroupedProductwithNoVariantList(shopee_product, tokped_product, tiktok_product);
    await productListPage.filterByMarketplace('tiktok');
    await productListPage.searchByProductName(tiktok_product.name);
    await productListPage.verifyGroupedProductwithNoVariantList(shopee_product, tokped_product, tiktok_product);
});

test('Filter by product stock ( tags: @melaka-inventory @melaka-parallel @melaka-regression-products-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const product = {name:'Auto Tokped Single No Varian', sku:'OTOTEST01', marketplace:'Tokopedia', category:'Film & Musik/Musik/CD & DVD Musik',desc:'Product Only On Tokopedia And Have No Varian', preorder:'Tidak', condition:'Baru', weight:'0.1 Kg', price:'Rp 50.000',min_order:'1', stock:'0', wholesale_price:[['20','49','45.000'],['50','99','40.000'],['100','10.000','35.000']]};
    const min_stock = (parseInt(product.stock) - 1).toString();
    const max_stock = (parseInt(product.stock) + 1).toString();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok');
    await productListPage.validateProductIsExist();
    await productListPage.filterByMinimumStock(min_stock);
    await productListPage.filterByMaximumStock(max_stock);
    await productListPage.clickAppliedFilterButton();
    await productListPage.searchByProductName(await product.name);
    await productListPage.verifySingleProductwithNoVariantList(product);
    await productListPage.clickAturUlangFilter();
    await productListPage.filterByMinimumStock(min_stock);
    await productListPage.clickAppliedFilterButton();
    await productListPage.validateProductFound();
    await productListPage.clickAturUlangFilter();
    await productListPage.filterByMaximumStock(max_stock);
    await productListPage.clickAppliedFilterButton();
    await productListPage.validateProductFound();
    await productListPage.clickAturUlangFilter();
    await productListPage.filterByInvalidStockRange(min_stock, max_stock);
});

test('Sync product data when already connected to shopee and tokopedia ( tags: @melaka-inventory @melaka-serial @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    test.slow();
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const product = {name:'Auto Tokped Single No Varian', sku:'OTOTEST01', marketplace:'Tokopedia', category:'Film & Musik/Musik/CD & DVD Musik',desc:'Product Only On Tokopedia And Have No Varian', preorder:'Tidak', condition:'Baru', weight:'0.1 Kg', price:'Rp 50.000',min_order:'1', stock:'0', wholesale_price:[['20','49','45.000'],['50','99','40.000'],['100','10.000','35.000']]};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok');
    await productListPage.clickSyncronizeProductDataLink();
    await productListPage.validateSyncProductInProgress();
    await productListPage.validateSyncProductFinished();
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.searchByProductName(product.name);
});

test('Go to product list page with unverified user ( tags: @melaka-inventory @melaka-serial @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    await homePage.goToMappingProductLiveSubmenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
});

test('Validate last sync notification on Promotion List less than 1 hour ago ( tags: @melaka-inventory @melaka-serial @melaka-regression-serial  @melaka-smoke-test-serial-onb)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await homePage.goToMyPromotionMenu();
    await promotionPage.validateLastSyncLessThanOneHourAgo();
});

test('Sync product data when already connected to shopee ( tags: @melaka-inventory @melaka-parallel)', async ({page})=>
{
    test.slow();
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee');
    await productListPage.validateMarketplaceUnconnected('tokopedia','tiktok');
    await productListPage.clickSyncronizeProductDataLink();
    await productListPage.validateSyncProductInProgress();
    await productListPage.validateSyncProductFinished();
});

test.skip('(X) Sync product data when already connected to tokopedia ( tags: @melaka-inventory @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('tokopedia');
    await productListPage.validateMarketplaceUnconnected('shopee','tiktok')
    await productListPage.clickSyncronizeProductDataLink();
    await productListPage.validateNoPopupMarketplaceConnection();
    await productListPage.validateSyncProductInProgress();
    await productListPage.validateSyncProductFinished();
});

test.skip('(X) Validate last sync notification on Promotion List more than 1 day ago ( tags: @melaka-inventory @melaka-parallel )', async ({page})=>
{
    // need to setup unsyncronized jobs to check this scenario
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyPromotionMenu();
    await promotionPage.validateLastSyncMoreThanOneDayAgo();
});

test.skip('(X) Validate last sync notification on Promotion List less than 1 day ago ( tags: @melaka-inventory @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia');
    // await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok'); Commented until Titok is released on Staging
    await productListPage.clickSyncronizeProductDataLink();
    await productListPage.validateSyncProductInProgress();
    await productListPage.validateSyncProductFinished();
    await homePage.goToMyPromotionMenu();
    await promotionPage.validateLastSyncLessThanOneHourAgo();
});

test.skip('(x) Search and Filter by marketplace when already connected to tokopedia only ( tags: @melaka-inventory @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    const shopee_single_product = {name:'',sku:'', marketplace:'shopee'};
    const tokped_single_product = {name:'',sku:'', marketplace:'tokopedia'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('tokopedia');
    await productListPage.validateMarketplaceUnconnected('shopee','tiktok');
    await productListPage.filterByMarketplace('shopee');
    await productListPage.validateProductNotFound();
    await productListPage.searchByProductName(await shopee_single_product.name);
    await productListPage.validateProductNotFound();
    await productListPage.filterByMarketplace('tokopedia');
    await productListPage.searchByProductName(await tokped_single_product.name);
    await productListPage.viewDetailSingleProductwithNoVariant(tokped_single_product);
});

test.skip('(X) Already connected with tokopedia and have no data from marketplace ( tags: @melaka-inventory @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('tokopedia');
    await productListPage.validateMarketplaceUnconnected('shopee','tiktok');
    await productListPage.filterByMarketplace('tokopedia');
    await productListPage.validateProductNotFound();
});

test.skip('(X) Already connected with shopee and tokopedia and have no data from marketplace ( tags: @melaka-inventory @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia');
    // await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok'); Commented until Titok is released on Staging
    await productListPage.filterByMarketplace('semua');
    await productListPage.validateNoProductData();
});

test.skip('Already connected with shopee and tokopedia and change email to unverified ( tags: @melaka-inventory @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia');
    // await productListPage.validateMarketplaceConnected('shopee','tokopedia','tiktok'); Commented until Titok is released on Staging
    // change email
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(update_email_data);
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee','tokopedia');
    await productListPage.validateSyncronizeProductDataLinkIsDisabled();
});

test.skip('(X) Already connected with tokopedia only and change email to unverified ( tags: @melaka-inventory @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('tokopedia');
    await productListPage.validateMarketplaceUnconnected('shopee','tiktok');
    // change email
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(update_email_data);
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('tokopedia');
    await productListPage.validateMarketplaceUnconnected('shopee','tiktok');
    await productListPage.validateSyncronizeProductDataLinkIsDisabled();
});

test.skip('Already connected with shopee only  and change email to unverified ( tags: @melaka-inventory @melaka-parallel )', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee');
    await productListPage.validateMarketplaceUnconnected('tokopedia','tiktok');
    // change email
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(update_email_data);
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToMappingProductLiveSubmenu();
    await productListPage.validateMarketplaceConnected('shopee');
    await productListPage.validateMarketplaceUnconnected('tokopedia','tiktok');
    await productListPage.validateSyncronizeProductDataLinkIsDisabled();
});
