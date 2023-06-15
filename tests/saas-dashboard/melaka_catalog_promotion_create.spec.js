const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas')

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    homePage = saaSDashboard.getHomePage();
    loginPage = saaSDashboard.getLoginPage();
    melakaCatalogPromotionPage = saaSDashboard.getMelakaCatalogPromotionPage();
    melakaCatalogPromotionCreatePage = saaSDashboard.getMelakaCatalogPromotionCreatePage();
    env = process.env.ENV;
});

test.skip('Validate minimum & maximum catalog name character ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const catalog_name = 'catalog promotion for casing xiaomi mi 91'
    const expected_catalog_name = 'catalog promotion for casing xiaomi mi 9'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Validate minimum & maximum catalog name character
    await melakaCatalogPromotionCreatePage.validateMinAndMaxCatalogNameChar(catalog_name, expected_catalog_name);
});

test.skip('Save catalog button validation ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const catalog_name = await randomizer.RandomCatalogName();
    const product_1 = {product_name:'Auto multi ended 01', product_sku:'AME01'}
    const product_2 = {product_name:'Auto multi ended 02', product_sku:'AME02'}


    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Validate minimum & maximum catalog name character
    await melakaCatalogPromotionCreatePage.checkSaveCatalogValidation(catalog_name, product_1, product_2);
});

test.skip('Validate empty stock label on master sku popup ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const product = {product_name:'Auto Tokped Single No Varian'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Validate minimum & maximum catalog name character
    await melakaCatalogPromotionCreatePage.checkEmptyStockLabelOnMasterSkuPopup(product);
});

test.skip('Create catalog without discount ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const catalog_name = await randomizer.RandomCatalogName();
    const product_1 = {product_name:'Auto multi ended 01', product_sku:'AME01'}
    const product_2 = {product_name:'Auto multi ended 02', product_sku:'AME02'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(catalog_name);
    await melakaCatalogPromotionCreatePage.clickAddPromotionCatalog();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validatecatalogList(catalog_name);
});