const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saaSDashboard, melakaCatalogPromotionCreatePage, melakaCatalogPromotionPage,  landingPage, homePage, loginPage, productCollectionPage, productCollection_CreatePage, productCollection_EditPage, env

test.describe.configure({ mode: 'parallel' });

//tags @productcollection_e2e

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    productCollectionPage = saaSDashboard.getProductCollectionPage();
    productCollection_CreatePage = saaSDashboard.getProductCollection_CreatePage();
    productCollection_EditPage = saaSDashboard.getProductCollection_EditPage();
    melakaCatalogPromotionPage = saaSDashboard.getMelakaCatalogPromotionPage();
    melakaCatalogPromotionCreatePage = saaSDashboard.getMelakaCatalogPromotionCreatePage();
    env = process.env.ENV;
});

test('Create Collection -  edit - delete (tags: @collectionpage @e2e-catalog-promotion-create-dekstop-staging-serial )', async ({page})=> {
    // not valid, because user create catalog with same name
    const account = {email:'catalogcollectiondev@mail.com', password:'Testingdev123!'};
    const collectionData = {name:await randomizer.RandomVirtualProductBundlingname(), product:'kampas rem 125'};
    const collection_create = {names:''};
    const collection_edit = {names:''};
    const collection_getdata = {productname1:'', sku1:'', totalProduct:''}
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToProductCollection();
    await productCollectionPage.goToAddCollection();
    await productCollection_CreatePage.inputCollectionName(collectionData, collection_create);
    await productCollection_CreatePage.addProduct1(collectionData, collection_getdata);
    await productCollection_CreatePage.validateDataProduct1(collection_getdata);
    await productCollection_CreatePage.simpanCollection();
    await productCollectionPage.sucessNotificationAddCollectionDisplayed();
    await productCollectionPage.searchCollection(collection_create);
    await productCollectionPage.validateNewCollection(collectionData, collection_getdata);
    await productCollectionPage.goToEditCollectionPage();
    await productCollection_EditPage.validateDataBeforeEditPage(collectionData)
    await productCollection_EditPage.editNameCollection(collection_create, collection_edit);
    await productCollection_EditPage.simpanEditCollection();
    await productCollectionPage.sucessNotificationEditCollectionDisplayed(collection_edit);
    // cek ke menu katalok, ada ga ini yang udah di buat.
    await homePage.goToMelakaCatalogMenu();
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    await melakaCatalogPromotionCreatePage.checkCollectionCreateInAddProductPopup(collection_edit);

    await homePage.goToProductCollection();

    await productCollectionPage.searchEditCollection(collection_edit);
    await productCollectionPage.deleteCollection();
    await productCollectionPage.sucessNotificationDeleteEditedCollectionDisplayed(collection_edit);
    await productCollectionPage.searchDeleteCollection(collection_edit);
    // dek di menu katalok kalo yang baru di buat ada di pas create

    
});

