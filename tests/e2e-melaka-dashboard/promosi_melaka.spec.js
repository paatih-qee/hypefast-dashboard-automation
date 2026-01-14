const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const { ProductListPage } = require('../../pages/saas-dashboard/ProductListPage');

let pointOfSalesProductListpage, managementInventoryAddMelakaProductPage, productListPage, saaSDashboard, landingPage, homePage, loginPage, env, promosiMelaka_CreatePage, promosiMelaka_Page, melakaCatalogPromotionBuyerPage, melakaCatalogOrderConfirmationPage, melakaCatalogBuyerDeliveryInfoPage, melakaCatalogPromotionCreatePage, melakaCatalogPromotionPage

test.describe.configure({ mode: 'parallel' });

//tags @promosi-perprodak-e2e-dekstop-serial
// tags @promosi-ongkir-e2e-dekstop-serial

test.use({
    permissions: ['clipboard-read', 'clipboard-write']
});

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
    melakaCatalogPromotionBuyerPage = saaSDashboard.getMelakaCatalogPromotionBuyerPage();
    melakaCatalogOrderConfirmationPage = saaSDashboard.getMelakaCatalogOrderConfirmationPage();
    melakaCatalogBuyerDeliveryInfoPage = saaSDashboard.getMelakaCatalogBuyerDeliveryInfoPage();
    melakaCatalogPromotionCreatePage = saaSDashboard.getMelakaCatalogPromotionCreatePage();
    melakaCatalogPromotionPage = saaSDashboard.getMelakaCatalogPromotionPage();
    env = process.env.ENV;
});

test('Create Promosi perprodak menggunakan persentase dan create prodak sebelumnya (tags: @promosiperprodak1 @promosi-perprodak-e2e-dekstop-serial )', async ({page})=> {
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const promotion_data = {name: await randomizer.RandomPromotionName(), channel:'Melaka kasir', product1 : '', product2:'Pisau Dapur', percent:'5', nominal:'1000'};
    const promotion_create_data = {promotion_rules: 'Promosi Per Produk',name:'',start_date : '', end_date : '', start_time: ' ', end_time:'', aktivasi_promosi: 'Manual'}
    const create_data = {harga_product_1 :'' ,  sku_product_1:'', stock_product_1 : '', harga_product_2 :'' ,  sku_product_2:'', stock_product_2 : ''}
    const add_product = {panjang : '5', lebar:'5', tinggi : '5', weight : '100', sni : '1234',bpom:'1234',product_sku :'', stock :'1111', price : '10000',name : await randomizer.RandomPromotionName(), description : ' untuk promosi perprodak cuiiii '}
    const product = {product1:'', product2:'z POS DisVou', product3:'depan lx', product4:'belakang gts'}
    const promotion_menu_url = {url: 'https://dashboard.staging.melaka.io/promotion/store'}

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
    await promosiMelaka_CreatePage.selectMelakaKasirInRadioBtn();
    await promosiMelaka_CreatePage.getStartDate(promotion_create_data)
    await promosiMelaka_CreatePage.setEndDate()
    await promosiMelaka_CreatePage.getEndDate(promotion_create_data)
    await promosiMelaka_CreatePage.selectPilihSemuaHariCheckbox()
    await promosiMelaka_CreatePage.getStartTime(promotion_create_data)
    await promosiMelaka_CreatePage.getEndTime(promotion_create_data)
    await promosiMelaka_CreatePage.selectPromotionRule(promotion_create_data)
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

    await promosiMelaka_CreatePage.validatePopupKonfirmastiCreatePromotion(promotion_create_data, promotion_data)
    await promosiMelaka_CreatePage.clickSimpanButtonOnPopupKonfirmasi()

    await promosiMelaka_Page.validateNamePromotionInList(promotion_create_data)
    await promosiMelaka_Page.validateLocationPromotionInList(promotion_data)
    await promosiMelaka_Page.validateAturanPromosiPromotionInList(promotion_create_data)
    await promosiMelaka_Page.checkStatusPromotionActive()
    await promosiMelaka_Page.clickLihatDetailPromotionInList()
    await promosiMelaka_Page.validateAturanPromosiInPopupDetailPromotion(promotion_create_data)
    
    await melakaCatalogPromotionBuyerPage.goToPromosiMelakaDashboard(promotion_menu_url)

    await promosiMelaka_Page.NonaktifkanPromotion()
    await promosiMelaka_Page.KonfirmationNonaktifPromotionInPopupConfirmatio()
    await promosiMelaka_Page.checkStatusPromotionNonaktif()
});

//Shipping Promo Staging
test('Create promosi ongkir and inactivate the promotion on staging (tags: @shippingpromotion-staging @promosi-ongkir-e2e-dekstop-serial)', async ({page})=> {
    const account = {email:'super_royal@gmail.com', password:'Testing123!'};
    const promotion_data = {name: await randomizer.RandomPromotionName(), channel:'Catalog Nona Online'};
    const promotion_create_data = {promotion_rules: 'Promo Ongkos Kirim',name:'',start_date : '', end_date : '', start_time: '', end_time:'', min_nominal_order: '10000', max_discount: '20000', aktivasi_promosi: 'Otomatis'};
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7635-catalog-nona-online', name:'Catalog Nona Online'}
    const promotion_menu_url = {url: 'https://dashboard.staging.melaka.io/promotion/store'}
    const price_perproduct = {product1 : ''}
    const ProductData = 
    {
        product_name1:'Nona Rara Batik 1', 
        varian_product_name1 : 'Nona Rara Batik 1', 
        product_sku1:'', 
        quantity1:'1', 
        product_name2:'Cessa Wangi', 
        varian_product_name2 : 'Cessa Wangi', 
    }
    const CustomerData = 
    {
        post_code :'13420', 
        city:'Jakarta Timur, DKI Jakarta', 
        profinsi:'jakarta',
        kecamatan : 'Jatinegara', 
        addres:'jalan wibawamukti residence', 
        name:'Jajang Nurjaman', 
        no_tlp:'899798765787',
        email:'kuntoro@mail.com',
        sels_name:'Zura Testing',
        informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'
    }
    const OrderData = 
    {
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '' , 
        courier : 'JNE Reguler', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        service_fee : '',
    }

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    //Create promosi ongkir
    await homePage.userGoToPromosiMelakaMenu();
    await promosiMelaka_Page.ClickTambahPromosiBaruButton();    
    await promosiMelaka_CreatePage.inputPromotionname(promotion_data, promotion_create_data);
    await promosiMelaka_CreatePage.pilihChannelPromotionDroplist();
    await promosiMelaka_CreatePage.searchChannelInDroplistChannel(promotion_data);
    await promosiMelaka_CreatePage.selectCatalogInDroplist(promotion_data);
    await promosiMelaka_CreatePage.getStartDate(promotion_create_data)
    await promosiMelaka_CreatePage.setEndDate()
    await promosiMelaka_CreatePage.getEndDate(promotion_create_data)
    await promosiMelaka_CreatePage.selectPilihSemuaHariCheckbox()
    await promosiMelaka_CreatePage.getStartTime(promotion_create_data)
    await promosiMelaka_CreatePage.getEndTime(promotion_create_data)
    await promosiMelaka_CreatePage.selectPromotionRule(promotion_create_data)
    await promosiMelaka_CreatePage.inputMinNominalOrderShipping(promotion_create_data)
    await promosiMelaka_CreatePage.inputMaxDiscountShipping(promotion_create_data)
    await promosiMelaka_CreatePage.clickAktifasiOtomatisRadioButton()
    await promosiMelaka_CreatePage.clickSimpanButton()
    
    await promosiMelaka_CreatePage.validatePopupKonfirmastiCreatePromotion(promotion_create_data, promotion_data)
    await promosiMelaka_CreatePage.clickSimpanButtonOnPopupKonfirmasi()

    await promosiMelaka_Page.validateNamePromotionInList(promotion_create_data)
    await promosiMelaka_Page.validateLocationCatalogPromotionInList(promotion_data)
    await promosiMelaka_Page.validateAturanPromosiPromotionInList(promotion_create_data)
    await promosiMelaka_Page.checkStatusPromotionActive()
    await promosiMelaka_Page.clickLihatDetailPromotionInList()
    await promosiMelaka_Page.validatePromosiOngkirInDetailPromotion(promotion_create_data)

    //Validate promosi ongkir displayed in catalog promotion list
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.buyerClickOnPromotionDiscBtnInHomepage()
    await melakaCatalogPromotionBuyerPage.buyerValidatePromoOngkirAvailableInPopup(promotion_create_data)
    await melakaCatalogPromotionBuyerPage.buyerClickOnCloseBtnInPromotionListModal()
    // add to cart product
    await melakaCatalogPromotionBuyerPage.buyerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerGoToDetailProduct()
    await melakaCatalogPromotionBuyerPage.buyerGoToChooseVarianPopup()
    await melakaCatalogPromotionBuyerPage.buyerInputQttVarian1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerAddVarianProduct()
    
    await melakaCatalogPromotionBuyerPage.buyerClickCekKeranjangBtn() 
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogBuyerDeliveryInfoPage.buyerChooseShipingCourier(OrderData)
    //Validate promosi ongkir displayed in popup on entry point from checkout page
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickPromotionDiscBtn()
    await melakaCatalogPromotionBuyerPage.buyerValidatePromoOngkirAvailableInPopup(promotion_create_data)
    await melakaCatalogPromotionBuyerPage.buyerValidatePromoOngkirAppliedInPopup()

    //Go to dashboard to inactive the promosi ongkir
    await melakaCatalogPromotionBuyerPage.goToPromosiMelakaDashboard(promotion_menu_url)
    await promosiMelaka_Page.NonaktifkanPromotion();
    //Validate promosi ongkir is not displayed in catalog promotion list
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.buyerClickOnPromotionDiscBtnInHomepage()
    await melakaCatalogPromotionBuyerPage.buyerValidatePromoOngkirNotAvailable()
});

//Promotion all products (percentage) - staging
test('Create Promosi all products menggunakan persentase (tags: @promosiallproduct1 @promosi-perprodak-e2e-dekstop-serial)', async ({page})=> {
    const account = {email: 'super_royal@gmail.com', password: 'Testing123!'};
    const promotion_data = {name: await randomizer.RandomPromotionName(), channel:'B2B automation catalog', percent:'1'};
    const promotion_create_data = {promotion_rules: 'Promosi Per Produk',name:'',start_date : '', end_date : '', start_time: ' ', end_time:'', aktivasi_promosi: 'Otomatis'}
    const promotion_menu_url = {url: 'https://dashboard.staging.melaka.io/promotion/store'}
    const catalog_url = {url: 'https://c.market.staging.melaka.io/8047-b2b-automation-catalog', name:'B2B automation catalog'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);

    // create promo prodak yang di buat
    await homePage.userGoToPromosiMelakaMenu();
    await promosiMelaka_Page.validatePromotionStatusShouldInactive(promotion_data);
    await promosiMelaka_Page.ClickTambahPromosiBaruButton();    
    await promosiMelaka_CreatePage.inputPromotionname(promotion_data, promotion_create_data);
    await promosiMelaka_CreatePage.pilihChannelPromotionDroplist();
    await promosiMelaka_CreatePage.searchChannelInDroplistChannel(promotion_data);
    await promosiMelaka_CreatePage.selectCatalogInDroplist();
    await promosiMelaka_CreatePage.getStartDate(promotion_create_data)
    await promosiMelaka_CreatePage.setEndDate()
    await promosiMelaka_CreatePage.getEndDate(promotion_create_data)
    await promosiMelaka_CreatePage.selectPilihSemuaHariCheckbox()
    await promosiMelaka_CreatePage.getStartTime(promotion_create_data)
    await promosiMelaka_CreatePage.getEndTime(promotion_create_data)
    await promosiMelaka_CreatePage.selectPromotionRule(promotion_create_data)
    await promosiMelaka_CreatePage.chooseSemuaProduk()
    await promosiMelaka_CreatePage.inputPercentageValueInSemuaProduk(promotion_data)

    await promosiMelaka_CreatePage.clickAktifasiOtomatisRadioButton()
    await promosiMelaka_CreatePage.clickSimpanButton()

    await promosiMelaka_CreatePage.validatePopupKonfirmastiCreatePromotion(promotion_create_data, promotion_data)
    await promosiMelaka_CreatePage.clickSimpanButtonOnPopupKonfirmasi()

    await promosiMelaka_Page.validateNamePromotionInList(promotion_create_data)
    await promosiMelaka_Page.validateLocationCatalogPromotionInList(promotion_data)
    await promosiMelaka_Page.validateAturanPromosiPromotionInList(promotion_create_data)
    await promosiMelaka_Page.checkStatusPromotionActive()
    await promosiMelaka_Page.clickLihatDetailPromotionInList()
    await promosiMelaka_Page.validateAturanPromosiInPopupDetailPromotion(promotion_create_data)
    await promosiMelaka_Page.validatePromotionPercentageSemuaProductInDetail(promotion_data, promotion_create_data)
    
    //Validate promo all products applied di catalog
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.validatePromoAllProductsAppliedOnCatalog(promotion_data)

    //Nonaktifkan promotion
    await melakaCatalogPromotionBuyerPage.goToPromosiMelakaDashboard(promotion_menu_url)
    await promosiMelaka_Page.NonaktifkanPromotion()
    await promosiMelaka_Page.KonfirmationNonaktifPromotionInPopupConfirmatio()
    await promosiMelaka_Page.checkStatusPromotionNonaktif()
});

//Promotion all products (fix amount) - staging
test('Create Promosi all products menggunakan fix amount (tags: @promosiallproduct2 @promosi-perprodak-e2e-dekstop-serial )', async ({page})=> {
    const account = {email: 'super_royal@gmail.com', password: 'Testing123!'};
    const promotion_data = {name: await randomizer.RandomPromotionName(), channel:'B2B automation catalog', nominal:'1195'};
    const promotion_create_data = {promotion_rules: 'Promosi Per Produk',name:'',start_date : '', end_date : '', start_time: ' ', end_time:'', aktivasi_promosi: 'Otomatis'}
    const promotion_menu_url = {url: 'https://dashboard.staging.melaka.io/promotion/store'}
    const catalog_url = {url: 'https://c.market.staging.melaka.io/8047-b2b-automation-catalog', name:'B2B automation catalog'}
    const melaka_catalog_menu_url = {url: 'https://dashboard.staging.melaka.io/catalog'}
    const product = {product_name: 'Box Tisu Rajut'}
    const collection_data = {totalProductCollection1:''}
    const ProductData = 
    {
        product_name1:'Box Tisu Rajut'
    }

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);

    //create promo prodak yang di buat
    await homePage.userGoToPromosiMelakaMenu();
    await promosiMelaka_Page.validatePromotionStatusShouldInactive(promotion_data);
    await promosiMelaka_Page.ClickTambahPromosiBaruButton();    
    await promosiMelaka_CreatePage.inputPromotionname(promotion_data, promotion_create_data);
    await promosiMelaka_CreatePage.pilihChannelPromotionDroplist();
    await promosiMelaka_CreatePage.searchChannelInDroplistChannel(promotion_data);
    await promosiMelaka_CreatePage.selectCatalogInDroplist();
    await promosiMelaka_CreatePage.getStartDate(promotion_create_data)
    await promosiMelaka_CreatePage.setEndDate()
    await promosiMelaka_CreatePage.getEndDate(promotion_create_data)
    await promosiMelaka_CreatePage.selectPilihSemuaHariCheckbox()
    await promosiMelaka_CreatePage.getStartTime(promotion_create_data)
    await promosiMelaka_CreatePage.getEndTime(promotion_create_data)
    await promosiMelaka_CreatePage.selectPromotionRule(promotion_create_data)
    await promosiMelaka_CreatePage.chooseSemuaProduk()
    await promosiMelaka_CreatePage.inputFixAmountValueInSemuaProduk(promotion_data)

    await promosiMelaka_CreatePage.clickAktifasiOtomatisRadioButton()
    await promosiMelaka_CreatePage.clickSimpanButton()

    await promosiMelaka_CreatePage.validatePopupKonfirmastiCreatePromotion(promotion_create_data, promotion_data)
    await promosiMelaka_CreatePage.clickSimpanButtonOnPopupKonfirmasi()

    await promosiMelaka_Page.validateNamePromotionInList(promotion_create_data)
    await promosiMelaka_Page.validateLocationCatalogPromotionInList(promotion_data)
    await promosiMelaka_Page.validateAturanPromosiPromotionInList(promotion_create_data)
    await promosiMelaka_Page.checkStatusPromotionActive()
    await promosiMelaka_Page.clickLihatDetailPromotionInList()
    await promosiMelaka_Page.validateAturanPromosiInPopupDetailPromotion(promotion_create_data)
    await promosiMelaka_Page.validatePromotionFixAmountSemuaProductInDetail(promotion_data, promotion_create_data)
    
    //Validate promo all products applied di catalog
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.validatePromoAllProductsAppliedOnCatalog(promotion_data)

    //add new product to catalog
    await homePage.goToMelakaCatalogMenuDashboard(melaka_catalog_menu_url);
    await melakaCatalogPromotionCreatePage.clickSeeMoreButtonCatalogCard(catalog_url);
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.chooseProductNonVarianinPopupAddProduct(product);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionCreatePage.clickSaveCatalogOnConfirmationPopup();

    //Validate promo all productsn applied di product yang baru ditambahkan
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.validatePromoAllProductsAppliedOnCatalog(promotion_data)

    //remove product yang baru ditambahkan dari catalog
    await homePage.goToMelakaCatalogMenuDashboard(melaka_catalog_menu_url);
    await melakaCatalogPromotionCreatePage.clickSeeMoreButtonCatalogCard(catalog_url);
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.chooseProductNonVarianinPopupAddProduct(product);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionCreatePage.clickSaveCatalogOnConfirmationPopup();

    //Validate product yang ditambahkan berhasil di remove dari catalog
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.salesSearchFirstProductNoResult(ProductData)
    
    //Nonaktifkan promotion
    await melakaCatalogPromotionBuyerPage.goToPromosiMelakaDashboard(promotion_menu_url)
    await promosiMelaka_Page.NonaktifkanPromotion()
    await promosiMelaka_Page.KonfirmationNonaktifPromotionInPopupConfirmatio()
    await promosiMelaka_Page.checkStatusPromotionNonaktif()
});

//Promotion all products - negative case - staging
test('Create Promosi all products di catalog yang sama dengan periode yang sama dan promo aktif (tags: @promosiallproduct3 @promosi-perprodak-e2e-dekstop-serial )', async ({page})=> {
    const account = {email: 'super_royal@gmail.com', password: 'Testing123!'};
    const promotion_data = {name: await randomizer.RandomPromotionName(), channel:'B2B Katalog', nominal:'1000'};
    const promotion_create_data = {promotion_rules: 'Promosi Per Produk',name:'',start_date : '', end_date : '', start_time: ' ', end_time:'', aktivasi_promosi: 'Otomatis'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);

    // create promo prodak yang di buat
    await homePage.userGoToPromosiMelakaMenu();
    await promosiMelaka_Page.ClickTambahPromosiBaruButton();    
    await promosiMelaka_CreatePage.inputPromotionname(promotion_data, promotion_create_data);
    await promosiMelaka_CreatePage.pilihChannelPromotionDroplist();
    await promosiMelaka_CreatePage.searchChannelInDroplistChannel(promotion_data);
    await promosiMelaka_CreatePage.selectCatalogInDroplist();
    await promosiMelaka_CreatePage.getStartDate(promotion_create_data)
    await promosiMelaka_CreatePage.setEndDate()
    await promosiMelaka_CreatePage.getEndDate(promotion_create_data)
    await promosiMelaka_CreatePage.selectPilihSemuaHariCheckbox()
    await promosiMelaka_CreatePage.getStartTime(promotion_create_data)
    await promosiMelaka_CreatePage.getEndTime(promotion_create_data)
    await promosiMelaka_CreatePage.selectPromotionRule(promotion_create_data)
    await promosiMelaka_CreatePage.chooseSemuaProduk()
    await promosiMelaka_CreatePage.inputFixAmountValueInSemuaProduk(promotion_data)
    await promosiMelaka_CreatePage.clickAktifasiOtomatisRadioButton()
    await promosiMelaka_CreatePage.clickSimpanButton()
    await promosiMelaka_CreatePage.validatePopupKonfirmastiCreatePromotion(promotion_create_data, promotion_data)
    await promosiMelaka_CreatePage.clickSimpanButtonOnPopupKonfirmasi()
    await promosiMelaka_CreatePage.validateErrorDuplicateActivePromotion() 
});

//Shipping Promo Production
test('Create promosi ongkir and inactivate the promotion on production (tags: @production-shipping-promotion @production-promosi-ongkir-e2e-dekstop-serial)', async ({page})=> {
    const account = {email:'sdetproductionb@gmail.com', password:'Testingprod123!'};
    const promotion_data = {name: await randomizer.RandomPromotionName(), channel:'Katalog Shipping'};
    const promotion_create_data = {promotion_rules: 'Promo Ongkos Kirim',name:'',start_date : '', end_date : '', start_time: '', end_time:'', min_nominal_order: '10000', max_discount: '20000', aktivasi_promosi: 'Otomatis'};
    const catalog_url = {url: 'https://c.market.melaka.app/296-katalog-shipping', name:'Katalog Shipping'}
    const promotion_menu_url = {url: 'https://dashboard.melaka.app/promotion/store'}
    const price_perproduct = {product1 : ''}
    const ProductData = 
    {
        product_name1:'NRB Hijau', 
        varian_product_name1 : 'NRB Hijau', 
        product_sku1:'', 
        quantity1:'1', 
        product_name2:'Cessa Wangi', 
        varian_product_name2 : 'Cessa Wangi', 
        quantity2:'1',
    }
    const CustomerData = 
    {
        post_code :'13420', 
        city:'Jakarta Timur, DKI Jakarta', 
        profinsi:'jakarta',
        kecamatan : 'Jatinegara', 
        addres:'jalan wibawamukti residence', 
        name:'Jajang Nurjaman', 
        no_tlp:'899798765787',
        email:'kuntoro@mail.com',
        sels_name:'Zura Testing',
        informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'
    }
    const OrderData = 
    {
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '' , 
        courier : 'JNE Reguler', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        service_fee : '',
    }

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    //Create promosi ongkir
    await homePage.userGoToPromosiMelakaMenu();
    await promosiMelaka_Page.ClickTambahPromosiBaruButton();    
    await promosiMelaka_CreatePage.inputPromotionname(promotion_data, promotion_create_data);
    await promosiMelaka_CreatePage.pilihChannelPromotionDroplist();
    await promosiMelaka_CreatePage.searchChannelInDroplistChannel(promotion_data);
    await promosiMelaka_CreatePage.selectCatalogInDroplist(promotion_data);
    await promosiMelaka_CreatePage.getStartDate(promotion_create_data)
    await promosiMelaka_CreatePage.setEndDate()
    await promosiMelaka_CreatePage.getEndDate(promotion_create_data)
    await promosiMelaka_CreatePage.selectPilihSemuaHariCheckbox()
    await promosiMelaka_CreatePage.getStartTime(promotion_create_data)
    await promosiMelaka_CreatePage.getEndTime(promotion_create_data)
    await promosiMelaka_CreatePage.selectPromotionRule(promotion_create_data)
    await promosiMelaka_CreatePage.inputMinNominalOrderShipping(promotion_create_data)
    await promosiMelaka_CreatePage.inputMaxDiscountShipping(promotion_create_data)
    await promosiMelaka_CreatePage.clickAktifasiOtomatisRadioButton()
    await promosiMelaka_CreatePage.clickSimpanButton()
    
    await promosiMelaka_CreatePage.validatePopupKonfirmastiCreatePromotion(promotion_create_data, promotion_data)
    await promosiMelaka_CreatePage.clickSimpanButtonOnPopupKonfirmasi()

    await promosiMelaka_Page.validateNamePromotionInList(promotion_create_data)
    await promosiMelaka_Page.validateLocationCatalogPromotionInList(promotion_data)
    await promosiMelaka_Page.validateAturanPromosiPromotionInList(promotion_create_data)
    await promosiMelaka_Page.checkStatusPromotionActive()
    await promosiMelaka_Page.clickLihatDetailPromotionInList()
    await promosiMelaka_Page.validatePromosiOngkirInDetailPromotion(promotion_create_data)

    //Validate promosi ongkir displayed in popup on entry point from homepage
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.buyerClickOnPromotionDiscBtnInHomepage()
    await melakaCatalogPromotionBuyerPage.buyerValidatePromoOngkirAvailableInPopup(promotion_create_data)
    await melakaCatalogPromotionBuyerPage.buyerClickOnCloseBtnInPromotionListModal()

    // add to cart product
    await melakaCatalogPromotionBuyerPage.buyerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerGoToDetailProduct()
    await melakaCatalogPromotionBuyerPage.buyerGoToChooseVarianPopup()
    await melakaCatalogPromotionBuyerPage.buyerInputQttVarian1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerAddVarianProduct()

    await melakaCatalogPromotionBuyerPage.buyerClickCekKeranjangBtn() 
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogBuyerDeliveryInfoPage.buyerChooseShipingCourier(OrderData)
    //Validate promosi ongkir displayed in popup on entry point from checkout page
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickPromotionDiscBtn()
    await melakaCatalogPromotionBuyerPage.buyerValidatePromoOngkirAvailableInPopup(promotion_create_data)
    await melakaCatalogPromotionBuyerPage.buyerValidatePromoOngkirAppliedInPopup()

    //Go to dashboard to inactive the promosi ongkir
    await melakaCatalogPromotionBuyerPage.goToPromosiMelakaDashboard(promotion_menu_url)
    await promosiMelaka_Page.NonaktifkanPromotion();
    //Validate promosi ongkir is not displayed in catalog promotion list
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.buyerClickOnPromotionDiscBtnInHomepage()
    await melakaCatalogPromotionBuyerPage.buyerValidatePromoOngkirNotAvailable()
});

//Promotion Cashier Production
test('Create a new promotion minimum order value with fixed amount discount single tier for cashier only (tags: @production-cashier-promotion @production-promotion-e2e-dekstop-serial @test-nih)', async ({page})=> {
    const account = {email:'sdetproductionb@gmail.com', password:'Testingprod123!'};
    const promotion_data = {name: await randomizer.RandomPromotionName(), channel:'Melaka kasir'};
    const promotion_create_data = {promotion_rules: 'Nominal Pembelian Minimum',name:'',start_date : '', end_date : '', start_time: '', end_time:'', min_nominal_order_schema: '10000', aktivasi_promosi: 'Otomatis', discount_value: '1000'};
    const product_qtt = {product1:'1'}
    const open_cashier_balance = '1000'
    const product = {product1:'NRB Hijau'}
    const promotion_menu_url = {url: 'https://dashboard.melaka.app/promotion/store'}
    
    //await landingPage.goToHomePage()
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    //Create promosi ongkir
    await homePage.userGoToPromosiMelakaMenu();
    await promosiMelaka_Page.ClickTambahPromosiBaruButton();   
    await promosiMelaka_CreatePage.inputPromotionname(promotion_data, promotion_create_data);
    await promosiMelaka_CreatePage.selectMelakaKasirInRadioBtn();
    await promosiMelaka_CreatePage.getStartDate(promotion_create_data)
    await promosiMelaka_CreatePage.setEndDate()
    await promosiMelaka_CreatePage.getEndDate(promotion_create_data)
    await promosiMelaka_CreatePage.selectPilihSemuaHariCheckbox()
    await promosiMelaka_CreatePage.getStartTime(promotion_create_data)
    await promosiMelaka_CreatePage.getEndTime(promotion_create_data)
    await promosiMelaka_CreatePage.selectPromotionRule(promotion_create_data)
    await promosiMelaka_CreatePage.chooseNominalDiscount()
    await promosiMelaka_CreatePage.inputNominalDiscount(promotion_create_data)
    await promosiMelaka_CreatePage.inputMinPembelian(promotion_create_data)
    await promosiMelaka_CreatePage.clickAktifasiOtomatisRadioButton()
    await promosiMelaka_CreatePage.clickSimpanButton()
    
    await promosiMelaka_CreatePage.validatePopupKonfirmastiCreatePromotion(promotion_create_data, promotion_data)
    await promosiMelaka_CreatePage.clickSimpanButtonOnPopupKonfirmasi()

    await promosiMelaka_Page.validateNamePromotionInList(promotion_create_data)
    await promosiMelaka_Page.validateLocationCatalogPromotionInList(promotion_data)
    await promosiMelaka_Page.validateAturanPromosiPromotionInList(promotion_create_data)
    await promosiMelaka_Page.checkStatusPromotionActive()
    await promosiMelaka_Page.clickLihatDetailPromotionInList()
    await promosiMelaka_Page.validatePromosiNominalPembelianMinimum(promotion_create_data)

    //Checking on POS
    await loginPage.goToPosproductionLoginPage();
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    await pointOfSalesProductListpage.cashierAddToCartProduct1(product);
    await pointOfSalesProductListpage.addQttProduct1(product_qtt)
    await pointOfSalesProductListpage.cashierValidateAutoPromotionApplied(promotion_create_data, promotion_data)

    await melakaCatalogPromotionBuyerPage.goToPromosiMelakaDashboard(promotion_menu_url)

    await promosiMelaka_Page.NonaktifkanPromotion()
    await promosiMelaka_Page.KonfirmationNonaktifPromotionInPopupConfirmatio()
    await promosiMelaka_Page.checkStatusPromotionNonaktif()
})
