const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saaSDashboard, landingPage, homePage, loginPage, env, promosiMelaka_CreatePage, promosiMelaka_Page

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
    env = process.env.ENV;
});

test('Create Promosi perprodak menggunakan persentase (tags: @promosiperprodak1 @promosi-perprodak-e2e-dekstop-serial )', async ({page})=> {
    // not valid, because user create catalog with same name
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const promotion_data = {name: await randomizer.RandomPromotionName(), channel:'Melaka Kasir', product1 : 'Kompor Minyak', product2:'Pisau Dapur', percent:'5', nominal:'1000'};
    const promotion_create_data = {promotion_rules: '',name:'',start_date : '', end_date : '', start_time: ' ', end_time:''}
    const create_data = {harga_product_1 :'' ,  sku_product_1:'', stock_product_1 : '', harga_product_2 :'' ,  sku_product_2:'', stock_product_2 : ''}
    
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.userGoToPromosiMelakaMenu();
    await promosiMelaka_Page.ClickTambahPromosiBaruButton();    
    await promosiMelaka_CreatePage.inputPromotionname(promotion_data, promotion_create_data);
    await promosiMelaka_CreatePage.pilihChannelPromotionDroplist();
    await promosiMelaka_CreatePage.searchChannelInDroplistChannel(promotion_data);
    await promosiMelaka_CreatePage.selectMelakaKasirInDroplist();
    await promosiMelaka_CreatePage.getStartDate(promotion_create_data)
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
    await promosiMelaka_CreatePage.setPromoProduct1UsingPercent(promotion_data)
    await promosiMelaka_CreatePage.setPromoProduct2UsingNominal(promotion_data)
    await promosiMelaka_CreatePage.clickAktifasiManualRadioButton()
    await promosiMelaka_CreatePage.clickSimpanButton()

    await promosiMelaka_Page.validateNamePromotionInList(promotion_create_data)
    await promosiMelaka_Page.validateLocationPromotionInList(promotion_data)
    await promosiMelaka_Page.validateAturanPromosiInPopupDetailPromotion(promotion_create_data)

    await promosiMelaka_Page.checkStatusPromotionActive()
    await promosiMelaka_Page.NonaktifkanPromotion()
    await promosiMelaka_Page.KonfirmationNonaktifPromotionInPopupConfirmatio()
    await promosiMelaka_Page.checkStatusPromotionNonaktif()

});

