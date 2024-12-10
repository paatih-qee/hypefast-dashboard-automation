const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const { ProductListPage } = require('../../pages/saas-dashboard/ProductListPage');

let pointOfSalesProductListpage, managementInventoryAddMelakaProductPage, productListPage, saaSDashboard, landingPage, homePage, loginPage, env, promosiMelaka_CreatePage, promosiMelaka_Page

test.describe.configure({ mode: 'parallel' });

//tags @promosi-perprodak-e2e-dekstop-serial

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    promosiMelaka_CreatePage = saaSDashboard.getPromosiMelaka_CreatePage();
    promosiMelaka_Page = saaSDashboard.getPromosiMelaka_Page();
    productListPage = saaSDashboard.getProductListPage();
    managementInventoryAddMelakaProductPage = saaSDashboard.getManagementInventoryAddMelakaProductPage();
    pointOfSalesProductListpage = saaSDashboard.getPointOfSalesProductListPage()
    env = process.env.ENV;
});

test('Create Promosi perprodak menggunakan persentase (tags: @promosiperprodak1 @promosi-perprodak-e2e-dekstop-serial )', async ({page})=> {
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const promotion_data = {name: await randomizer.RandomPromotionName(), channel:'Melaka Kasir', product1 : '', product2:'Pisau Dapur', percent:'5', nominal:'1000'};
    const promotion_create_data = {promotion_rules: '',name:'',start_date : '', end_date : '', start_time: ' ', end_time:''}
    const create_data = {harga_product_1 :'' ,  sku_product_1:'', stock_product_1 : '', harga_product_2 :'' ,  sku_product_2:'', stock_product_2 : ''}
    const add_product = {panjang : '5', lebar:'5', tinggi : '5', weight : '100', sni : '1234',bpom:'1234',product_sku :'', stock :'1111', price : '10000',name : await randomizer.RandomPromotionName(), description : ' untuk promosi perprodak cuiiii '}
    const product = {product1:'', product2:'z POS DisVou', product3:'depan lx', product4:'belakang gts'}


    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);

    // add product dulu karena ada validasi ga bisa add promo dengan prodak yang sama
    await homePage.goToInventoryManagementMenu()
    await homePage.userGoToProductSubMenu()
    await productListPage.userGoToCreateManualProduct();
    await managementInventoryAddMelakaProductPage.inputValidImage()
    await managementInventoryAddMelakaProductPage.inputValidName(add_product, promotion_data, product)
    await managementInventoryAddMelakaProductPage.inputValidDescription(add_product)
    await managementInventoryAddMelakaProductPage.inputValidProductPrice(add_product)
    await managementInventoryAddMelakaProductPage.inputValidStock(add_product)
    await managementInventoryAddMelakaProductPage.clickGenerateSKU(add_product)
    await managementInventoryAddMelakaProductPage.userInputBpom(add_product)
    await managementInventoryAddMelakaProductPage.userInputSNI(add_product)
    await managementInventoryAddMelakaProductPage.userInputbarcode(add_product)
    await managementInventoryAddMelakaProductPage.inputValidWeight(add_product)
    await managementInventoryAddMelakaProductPage.userInputUkuran(add_product)
    await managementInventoryAddMelakaProductPage.userSaveproduct()

    // create promo prodak yang di buat
    await homePage.userGoToPromosiMelakaMenu();
    await promosiMelaka_Page.ClickTambahPromosiBaruButton();    
    await promosiMelaka_CreatePage.inputPromotionname(promotion_data, promotion_create_data);
    await promosiMelaka_CreatePage.pilihChannelPromotionDroplist();
    await promosiMelaka_CreatePage.searchChannelInDroplistChannel(promotion_data);
    await promosiMelaka_CreatePage.selectMelakaKasirInDroplist();
    await promosiMelaka_CreatePage.getStartDate(promotion_create_data)
    await promosiMelaka_CreatePage.setEndDate()
    await promosiMelaka_CreatePage.getEndDate(promotion_create_data)
    await promosiMelaka_CreatePage.selectPilihSemuaHariCheckbox()
    await promosiMelaka_CreatePage.getStartTime(promotion_create_data)
    await promosiMelaka_CreatePage.getEndTime(promotion_create_data)
    await promosiMelaka_CreatePage.selectPromosiPerprodak(promotion_create_data)
    await promosiMelaka_CreatePage.ClickPilihProductButton()
    await promosiMelaka_CreatePage.searchProduct1InPopupProduct(promotion_data)
    await promosiMelaka_CreatePage.getInfoProduct1(create_data)
    await promosiMelaka_CreatePage.selectProduct()
    await promosiMelaka_CreatePage.clickPilihDanSimpanInPopupAddProduct()
    await promosiMelaka_CreatePage.ClickPilihProductButton()
    await promosiMelaka_CreatePage.searchProduct2InPopupProduct(promotion_data)
    await promosiMelaka_CreatePage.getInfoProduct2(create_data)
    await promosiMelaka_CreatePage.selectProduct()
    await promosiMelaka_CreatePage.clickPilihDanSimpanInPopupAddProduct()
    await promosiMelaka_CreatePage.checkErrorDuplicateProductPromotion()
    await promosiMelaka_CreatePage.deleteScondProduct()
    await promosiMelaka_CreatePage.setPromoProduct1UsingPercent(promotion_data)
    //await promosiMelaka_CreatePage.setPromoProduct2UsingNominal(promotion_data)
    await promosiMelaka_CreatePage.clickAktifasiManualRadioButton()
    await promosiMelaka_CreatePage.clickSimpanButton()

    await promosiMelaka_Page.validateNamePromotionInList(promotion_create_data)
    await promosiMelaka_Page.validateLocationPromotionInList(promotion_data)
    await promosiMelaka_Page.validateAturanPromosiInPopupDetailPromotion(promotion_create_data)

    await promosiMelaka_Page.checkStatusPromotionActive()
    await promosiMelaka_Page.NonaktifkanPromotion()
    await promosiMelaka_Page.KonfirmationNonaktifPromotionInPopupConfirmatio()
    await promosiMelaka_Page.checkStatusPromotionNonaktif()
    await promosiMelaka_Page.NonaktifkanPromotion()
    await promosiMelaka_Page.KonfirmationNonaktifPromotionInPopupConfirmatio()

});

