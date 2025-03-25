const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saaSDashboard, landingPage, homePage, loginPage,virtualBundlingPage,virtualBundling_CreatePage, virtualBundling_EditPage, pointOfSalesProductListpage, env

test.describe.configure({ mode: 'parallel' });

//tags @virtual_bundling_dekstop_smoke

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    virtualBundlingPage = saaSDashboard.getVirtualBundlingPage();
    virtualBundling_CreatePage = saaSDashboard.getVirtualBundling_CreatePage();
    pointOfSalesProductListpage = saaSDashboard.getPointOfSalesProductListPage();
    virtualBundling_EditPage = saaSDashboard.getVirtualBundling_EditPage();

    env = process.env.ENV;
});

test('validate create bundling page using same Name (tags: @namebundlingsame)', async ({page})=> {
    // not valid, because user create catalog with same name
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const bundle_data = {name:await randomizer.RandomVirtualProductBundlingname(), description: 'testing bundling', SKU: await randomizer.RandomSku(), harga:'25000'};
    const bundle_product = {product1:'Kompor Minyak', product2:'roller 11gr'};
    const create_data ={productname1:'', productsku1:'', productqtt1:'', productname2:'', productsku2:'', productqtt2:''}

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVirtualBundlingMenu();
    await virtualBundlingPage.goToCreateBundle();
    // tbc
})

test('validate create bundling page using same sku (tags: @virtual_bundling_dekstop_smoke @skubundlingsame)', async ({page})=> {
    // bikin manual dl pake sku yang sama
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const bundle_data = {name:'Bundle Duplicate', description: 'testing bundling untuk yang cuplicate', SKU: 'KOM-Z-00724', harga:'25000'};
    const bundle_product = {product1:'Kompor Minyak', product2:'roller 11gr'};
    const create_data ={productname1:'', productsku1:'', productqtt1:'', productname2:'', productsku2:'', productqtt2:''}
    const name_bundle_create = {names:''}

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVirtualBundlingMenu();
    await virtualBundlingPage.goToCreateBundle();
    await virtualBundlingPage.goToCreateBundle();
    await virtualBundling_CreatePage.validateVirtualBundlingCreatePage();
    await virtualBundling_CreatePage.inputImage();
    await virtualBundling_CreatePage.inputNameBundling(bundle_data, name_bundle_create);
    await virtualBundling_CreatePage.inputDescriptionBundling(bundle_data);
    await virtualBundling_CreatePage.inputSKUBundling(bundle_data);
    await virtualBundling_CreatePage.inputHargaBundling(bundle_data);
    await virtualBundling_CreatePage.addIsiBundleUsing2ProductNonVarian(bundle_product, create_data);
    await virtualBundling_CreatePage.validatProductInputUsing2ProductNonVarian(create_data);
    await virtualBundling_CreatePage.clickSimpanToValidateSKUSame();
})

test('validate create bundling page (tags: @virtual_bundling_dekstop_smoke @pbvalidate)', async ({page})=> {
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const bundle_data = {name:await randomizer.RandomVirtualProductBundlingname(), description: 'testing bundling', SKU: await randomizer.RandomSku(), harga:'5'};
    
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVirtualBundlingMenu();
    await virtualBundlingPage.goToCreateBundle();
    await virtualBundling_CreatePage.validateDescription(bundle_data);
    await virtualBundling_CreatePage.validatePrice(bundle_data);
})

test('create prodcut bundling (tags: @virtual_bundling_dekstop_smoke @pb1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const bundle_data = {name:await randomizer.RandomVirtualProductBundlingname(), description: 'testing bundling create random sucess !!', SKU: await randomizer.RandomSku(), harga:'25000'};
    const bundle_product = {product1:'Kompor Minyak', product2:'roller 12gr'};
    const create_data ={productname1:'', productsku1:'', productqtt1:'', productname2:'', productsku2:'', productqtt2:''};
    const name_bundle_create = {names:''};
    const open_cashier_balance = '1000';


    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVirtualBundlingMenu();
    await virtualBundlingPage.goToCreateBundle();
    await virtualBundling_CreatePage.validateVirtualBundlingCreatePage();
    await virtualBundling_CreatePage.inputImage();
    await virtualBundling_CreatePage.inputNameBundling(bundle_data, name_bundle_create);
    await virtualBundling_CreatePage.inputDescriptionBundling(bundle_data);
    await virtualBundling_CreatePage.inputSKUBundling(bundle_data);
    await virtualBundling_CreatePage.inputHargaBundling(bundle_data);
    await virtualBundling_CreatePage.addIsiBundleUsing2ProductNonVarian(bundle_product, create_data);
    await virtualBundling_CreatePage.validatProductInputUsing2ProductNonVarian(create_data);
    await virtualBundling_CreatePage.clickSimpan();
    await virtualBundlingPage.checkBundlingCreate(name_bundle_create);
    await loginPage.goToPosLoginPage();
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    await pointOfSalesProductListpage.searchBundlingProductInPos(name_bundle_create);
    await virtualBundlingPage.goToBundlingPage();
    await virtualBundlingPage.deleteBundle(name_bundle_create);
    await loginPage.goToPosLoginPage();
    await pointOfSalesProductListpage.searchBundlingProductInPosDelete(name_bundle_create);

});

test('validate create bundling page (tags: @virtual_bundling_dekstop_smoke @editbundling)', async ({page})=> {
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const bundle_data = {name:'zz bundle edit', description: 'testing bundling yang akan diedit', SKU: 'edit-1', harga:'500', Product1: 'Kompor Minyak - Kompor Minyak', Product2: 'Pisau Dapur - Pisau Dapur'};
    const bundle_data_edit = {name:'zzh bundle edit satu', description: 'testing bundling yang akan diedit udah di edit', SKU: 'edit-1', harga:'1000', Product1: 'Pulpen Pilot'};
    const create_data ={productname1:'', productsku1:'', productqtt1:'', productname2:'', productsku2:'', productqtt2:''};

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);

    await homePage.goToVirtualBundlingMenu();

    await virtualBundlingPage.searchBundling(bundle_data,bundle_data_edit);
    await virtualBundlingPage.goToEditPage();

    await virtualBundling_EditPage.validateVirtualBundlingEditPageWithExistingData(bundle_data);
    await virtualBundling_EditPage.editNameBundling(bundle_data_edit);
    await virtualBundling_EditPage.editDescriptionBundling(bundle_data_edit);
    await virtualBundling_EditPage.editPriceBundling(bundle_data_edit);
    await virtualBundling_EditPage.deleteProductBundling(bundle_data);
    await virtualBundling_EditPage.addNewEditBundlingProduct(bundle_data_edit, create_data);
    await virtualBundling_EditPage.clickSimpan();

    await virtualBundlingPage.searchEditBundling(bundle_data_edit);  
    await virtualBundlingPage.goToEditPage();

    await virtualBundling_EditPage.validateVirtualBundlingEditPageWithEditedData(bundle_data_edit,bundle_data);
    console.log('Sudah masuk disini')
    await virtualBundling_EditPage.resetDataEdit(bundle_data);
    await virtualBundling_EditPage.clickSimpan();

    await virtualBundlingPage.searchBundling(bundle_data);
    await virtualBundlingPage.validateSearch(bundle_data);
})
