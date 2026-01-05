const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saaSDashboard, landingPage, homePage, loginPage, voucherPage, voucher_CreatePage, voucher_DetailPage, melakaCatalogPromotionBuyerPage, melakaCatalogOrderConfirmationPage, loyalty_Login, loyalty_MainPage, melakaCatalogPromotionCreatePage, melakaCatalogPromotionPage,  env

test.describe.configure({ mode: 'parallel' });

//tags @voucher_e2e_dekstop, harus serial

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
    voucherPage = saaSDashboard.getVoucherPage();
    voucher_CreatePage = saaSDashboard.getVoucher_CreatePage();
    voucher_DetailPage = saaSDashboard.getVoucher_DetailPage();
    melakaCatalogPromotionBuyerPage = saaSDashboard.getMelakaCatalogPromotionBuyerPage();
    melakaCatalogOrderConfirmationPage = saaSDashboard.getMelakaCatalogOrderConfirmationPage();
    loyalty_Login = saaSDashboard.getLoyalty_Login();
    loyalty_MainPage = saaSDashboard.getLoyalty_MainPage();
    melakaCatalogPromotionCreatePage = saaSDashboard.getMelakaCatalogPromotionCreatePage();
    melakaCatalogPromotionPage = saaSDashboard.getMelakaCatalogPromotionPage();
    env = process.env.ENV;
});

test('create Voucher using percentage,without max potongan Voucher, using code serupa, and voucher terbatas (tags: @voucher1 @voucher_e2e_dekstop @1-testvoucher)', async ({page})=> {
    // not valid, because user create catalog with same name
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const voucher_data = {location : 'kasir' ,voucher_quota : '3', voucher_code : await randomizer.RandomVoucherCode(), name : await randomizer.RandomVoucherName(), description: "ini voucher buat testing smoke test and sanity aja sih", value : '5', start_date : '', end_date : '2029-08-12', minimum_pembelian_value : '30000', tipe_voucher: "Diskon Order", total_days: ''} ;
    const data_create ={status : '', name_voucher : '', description : '', percentage_value :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : '', voucher_code : ''};
    const OrderData = {voucherCode : ''}

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVoucherMenu();
    await voucherPage.goToCreatVoucher();

    await voucher_CreatePage.choiceVoucherLocation(voucher_data);
    await voucher_CreatePage.inputVoucherName(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherDescription(voucher_data, data_create);
    await voucher_CreatePage.choicePercentageRadioButton();
    await voucher_CreatePage.inputPercentageValue(voucher_data, data_create);
    await voucher_CreatePage.getStartDate(voucher_data, data_create);
    await voucher_CreatePage.chooseEndDate(voucher_data);
    await voucher_CreatePage.inputMinimumPembelian(voucher_data, data_create);
    await voucher_CreatePage.choiceCreateSameCode();
    await voucher_CreatePage.choiceLimitedVoucherQuota();
    await voucher_CreatePage.inputVoucherQuota(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherCode(voucher_data, data_create);
    await voucher_CreatePage.createVoucher(data_create);
    await voucher_CreatePage.clickSimpanBtnInCreateVoucherModal()

    await voucherPage.validateVoucherCreateName(data_create);
    await voucherPage.validateQuotaVouchercreate(data_create);
    await voucherPage.validateTerpakaiVoucher();
    await voucherPage.validateDurationVoucher(voucher_data);
    await voucherPage.validateStatusVoucherCreate(data_create);

    await voucherPage.goToDetailVoucher();
    await voucher_DetailPage.validateStatusVoucher();
    //await voucher_DetailPage.validateLocationVoucher(voucher_data);
    await voucher_DetailPage.validateVoucherName(data_create);
    await voucher_DetailPage.validateVoucherDescription(data_create);
    await voucher_DetailPage.validateVouchervaluePercentage(data_create);
    await voucher_DetailPage.validateVoucherStartDate(data_create);
    await voucher_DetailPage.validateVoucherEndDate(data_create);
    await voucher_DetailPage.validateMinimumPembelian(data_create);
    await voucher_DetailPage.validateQuotaVoucher(data_create);
    await voucher_DetailPage.validateVoucherCode(data_create, OrderData);
    await voucher_DetailPage.backToList();

    await voucherPage.setVoucherNonAktif();
    await voucherPage.confirmNonAktifPopup();
    await voucherPage.checkStatusToNonAktif();
    await voucherPage.filterByNonAktif();
    await voucherPage.checkNameVoucherInNonAktifResult(data_create);

    await voucherPage.goToDetailVoucher();
    await voucher_DetailPage.checkStatusAfterNonAktif();
    await voucher_DetailPage.backToList();

    await voucherPage.setVoucherAktif();
    await voucherPage.confirmAktifPopup();
    await voucherPage.validateStatusVoucherCreate(data_create);

    await voucherPage.goToDetailVoucher();
    await voucher_DetailPage.validateStatusVoucher();
    await voucher_DetailPage.backToList();

    await voucherPage.setVoucherNonAktif();
    await voucherPage.confirmNonAktifPopup();
    await voucherPage.checkStatusToNonAktif();
    await voucherPage.filterByNonAktif();
    await voucherPage.checkNameVoucherInNonAktifResult(data_create);

})

test('create Voucher using percentage,with max potongan Voucher, using code serupa, and voucher tidak terbatas (tags: @voucher2 @voucher_e2e_dekstop @testvoucher)', async ({page})=> {
    // not valid, because user create catalog with same name
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const voucher_data = {Maksimum_potongan : '10000', location : 'Kasir' ,voucher_quota : 'Tidak Terbatas', voucher_code : await randomizer.RandomVoucherCode(), name : await randomizer.RandomVoucherName(), description: "ini voucher buat testing smoke test and sanity aja sih", value : '5', start_date : '', end_date : '2029-09-01', minimum_pembelian_value : '30000', tipe_voucher: "Diskon Order", total_days: ''} ;
    const data_create ={Maksimum_potongan : '', status : '', name_voucher : '', description : '', percentage_value :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : '', voucher_code : ''};
    const OrderData = {voucherCode : ''}

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVoucherMenu();
    await voucherPage.goToCreatVoucher();

    await voucher_CreatePage.choiceVoucherLocation(voucher_data);
    await voucher_CreatePage.inputVoucherName(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherDescription(voucher_data, data_create);
    await voucher_CreatePage.choicePercentageRadioButton();
    await voucher_CreatePage.inputPercentageValue(voucher_data, data_create);
    await voucher_CreatePage.choiceMaxPotonganTogle();
    await voucher_CreatePage.setMaxPotongan(voucher_data, data_create);
    await voucher_CreatePage.getStartDate(voucher_data, data_create);
    await voucher_CreatePage.chooseEndDate(voucher_data);
    await voucher_CreatePage.inputMinimumPembelian(voucher_data, data_create);
    await voucher_CreatePage.choiceCreateSameCode();
    await voucher_CreatePage.choiceUnlimitedVoucherQuota();
    await voucher_CreatePage.inputVoucherCode(voucher_data, data_create);
    await voucher_CreatePage.createVoucher(data_create);
    await voucher_CreatePage.validateConfirmationModalCreateVoucher(voucher_data)
    await voucher_CreatePage.clickSimpanBtnInCreateVoucherModal()

    await voucherPage.validateVoucherCreateName(data_create);
    await voucherPage.validateQuotaVoucherunlimited();
    await voucherPage.validateTerpakaiVoucher();
    await voucherPage.validateDurationVoucher(voucher_data);
    await voucherPage.validateStatusVoucherCreate(data_create);

    await voucherPage.goToDetailVoucher();
    await voucher_DetailPage.validateStatusVoucher();
    //await voucher_DetailPage.validateLocationVoucher(voucher_data);
    await voucher_DetailPage.validateVoucherName(data_create);
    await voucher_DetailPage.validateVoucherDescription(data_create);
    await voucher_DetailPage.validateVouchervaluePercentage(data_create);
    await voucher_DetailPage.validateVoucherStartDate(data_create);
    await voucher_DetailPage.validateVoucherEndDate(data_create);
    await voucher_DetailPage.validateMinimumPembelian(data_create);
    await voucher_DetailPage.validateVoucherCode(data_create, OrderData);
    await voucher_DetailPage.backToList();

    await voucherPage.setVoucherNonAktif();
    await voucherPage.confirmNonAktifPopup();
    await voucherPage.checkStatusToNonAktif();

})

test('check using same voucher code for unic code multiple quota (tags: @voucher5 @voucher_e2e_dekstop)', async ({page})=> {
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const voucher_data = {existing_name: 'voucher untuk duplicate',voucher_code_uniq : await randomizer.RandomVoucherCode(), Exis_code : 'duplicate', wrong_voucher_code : '1 2 3 4' , uniq_voucher : '111', third_uniq_voucher : '333', second_uniq_voucher : '222', first_uniq_voucher : '111', quota_voucher : '3', Maksimum_potongan : '10000', location : 'kasir' ,voucher_quota : '3', voucher_code : "duplicate", name : await randomizer.RandomVoucherName(), description: "ini voucher buat testing smoke test and sanity aja sih", value : '5', start_date : '', end_date : '', minimum_pembelian_value : '30000', tipe_voucher: 'Diskon Order', total_days: ''} ;
    const data_create ={quota_voucher : '' , first_uniq_voucher :'' ,second_uniq_voucher : '', third_uniq_voucher : '333', Maksimum_potongan : '', status : '', name_voucher : '', description : '', percentage_value :'', start_date : '', end_date : '2029-12-30', minimum_pembelian : '', voucher_quota : '', voucher_code : ''};
    const OrderData = {voucherCode : ''}

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVoucherMenu();
    await voucherPage.goToCreatVoucher();

    await voucher_CreatePage.choiceVoucherLocation(voucher_data);
    await voucher_CreatePage.inputExistingName(voucher_data);
    await voucher_CreatePage.inputVoucherDescription(voucher_data, data_create);
    await voucher_CreatePage.choicePercentageRadioButton();
    await voucher_CreatePage.inputPercentageValue(voucher_data, data_create);
    await voucher_CreatePage.choiceMaxPotonganTogle();
    await voucher_CreatePage.setMaxPotongan(voucher_data, data_create);
    await voucher_CreatePage.getStartDate(voucher_data, data_create);
    await voucher_CreatePage.chooseEndDate(voucher_data);
    await voucher_CreatePage.inputMinimumPembelian(voucher_data, data_create);

    await voucher_CreatePage.choiceUniqCodeManual();
    await voucher_CreatePage.inputQuotaVoucherUniqCOde(voucher_data, data_create);
    await voucher_CreatePage.inputFirstVoucherUniqCode(voucher_data, data_create);
    await voucher_CreatePage.inputScondVoucherUniqCode(voucher_data, data_create);
    //still have bug, sehingga validateVoucherCodeErrorAlreadyExistThirdRow ini gagal, defect : https://hypefast-it.atlassian.net/browse/SANS-2200
    //await voucher_CreatePage.inputThirdVoucherUsingAlreadyExist(voucher_data);
    //await voucher_CreatePage.createVoucher(data_create);
    //await voucher_CreatePage.validateVoucherCodeErrorAlreadyExistThirdRow();
    await voucher_CreatePage.inputThirdVoucherUniqCode(voucher_data, data_create);
    await voucher_CreatePage.createVoucher(data_create);
    await voucher_CreatePage.clickSimpanBtnInCreateVoucherModal()

    await voucher_CreatePage.errorSameNameVoucher();
    await voucher_CreatePage.inputVoucherName(voucher_data, data_create);
    await voucher_CreatePage.createVoucher(data_create);
    await voucher_CreatePage.validateConfirmationModalCreateVoucher(voucher_data)
    await voucher_CreatePage.clickSimpanBtnInCreateVoucherModal()

    await voucherPage.validateVoucherCreateName(data_create);
    await voucherPage.validateQuotaVoucherunlimited();
    await voucherPage.validateTerpakaiVoucher();
    await voucherPage.validateDurationVoucher(voucher_data);
    await voucherPage.validateStatusVoucherCreate(data_create);
    await voucherPage.goToDetailVoucher();
    await voucher_DetailPage.validateStatusVoucher();
    //await voucher_DetailPage.validateLocationVoucher(voucher_data);
    await voucher_DetailPage.validateVoucherName(data_create);
    await voucher_DetailPage.validateVoucherDescription(data_create);
    await voucher_DetailPage.validateVouchervaluePercentage(data_create);
    await voucher_DetailPage.validateVoucherStartDate(data_create);
    await voucher_DetailPage.validateVoucherEndDate(data_create);
    await voucher_DetailPage.validateMinimumPembelian(data_create);
    await voucher_DetailPage.validateQuotaVoucher(data_create);
    await voucher_DetailPage.validateFirstVoucherCode(data_create, OrderData);
    await voucher_DetailPage.validateSecondVoucherCode(data_create);
    await voucher_DetailPage.validateThirdVoucherCode(data_create);
    await voucher_DetailPage.backToList();

    await voucherPage.setVoucherNonAktif();
    await voucherPage.confirmNonAktifPopup();
    await voucherPage.checkStatusToNonAktif();

})

test('check using same voucher code (tags: @voucher3 @voucher_e2e_dekstop)', async ({page})=> {
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const voucher_data = {wrong_voucher_code : '1 2 3 4' , uniq_voucher : '111', third_uniq_voucher : '333', second_uniq_voucher : '222', first_uniq_voucher : '111', quota_voucher : '3', Maksimum_potongan : '10000', location : 'kasir' ,voucher_quota : '3', voucher_code : "duplicate", name : await randomizer.RandomVoucherName(), description: "ini voucher buat testing smoke test and sanity aja sih", value : '5', start_date : '', end_date : '2029-12-30', minimum_pembelian_value : '30000', tipe_voucher: 'Diskon Order', total_days: ''} ;
    const data_create ={Maksimum_potongan : '', status : '', name_voucher : '', description : '', percentage_value :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : '', voucher_code : ''};
    const OrderData = {voucherCode : ''}

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVoucherMenu();
    await voucherPage.goToCreatVoucher();

    await voucher_CreatePage.choiceVoucherLocation(voucher_data);
    await voucher_CreatePage.inputVoucherName(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherDescription(voucher_data, data_create);
    await voucher_CreatePage.choicePercentageRadioButton();
    await voucher_CreatePage.inputPercentageValue(voucher_data, data_create);
    await voucher_CreatePage.choiceMaxPotonganTogle();
    await voucher_CreatePage.setMaxPotongan(voucher_data, data_create);
    await voucher_CreatePage.getStartDate(voucher_data, data_create);
    await voucher_CreatePage.chooseEndDate(voucher_data);
    await voucher_CreatePage.inputMinimumPembelian(voucher_data, data_create);

    await voucher_CreatePage.choiceCreateSameCode();
    await voucher_CreatePage.choiceUnlimitedVoucherQuota();
    await voucher_CreatePage.inputEksistingVoucherCode(voucher_data);
    await voucher_CreatePage.createVoucher(data_create);
    await voucher_CreatePage.clickSimpanBtnInCreateVoucherModal()
    await voucher_CreatePage.validateDuplicateVoucher();

    await voucher_CreatePage.choiceUniqCodeManual();
    await voucher_CreatePage.inputEksistingVoucherCodeInUniqCode(voucher_data);
    await voucher_CreatePage.createVoucher(data_create);
    await voucher_CreatePage.clickSimpanBtnInCreateVoucherModal()
    await voucher_CreatePage.validateDuplicateVoucherUniqCodeSection();

    await voucher_CreatePage.choiceCreateSameCode();
    await voucher_CreatePage.choiceLimitedVoucherQuota();
    await voucher_CreatePage.inputEksistingVoucherCode(voucher_data);
    await voucher_CreatePage.createVoucher(data_create);
    await voucher_CreatePage.clickSimpanBtnInCreateVoucherModal()
    await voucher_CreatePage.validateDuplicateVoucher();
})

test('check using same voucher code for unic code multiple quota (tags: @voucher4 @voucher_e2e_dekstop)', async ({page})=> {
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const voucher_data = {wrong_voucher_code : '1 2 3 4' , uniq_voucher : '111', third_uniq_voucher : '333', second_uniq_voucher : '222', first_uniq_voucher : '111', quota_voucher : '3', Maksimum_potongan : '10000', location : 'kasir' ,voucher_quota : '3', voucher_code : "duplicate", name : await randomizer.RandomVoucherName(), description: "ini voucher buat testing smoke test and sanity aja sih", value : '5', start_date : '', end_date : '', minimum_pembelian_value : '30000', total_days: ''} ;
    const data_create ={Maksimum_potongan : '', status : '', name_voucher : '', description : '', percentage_value :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : '', voucher_code : ''};
    const OrderData = {voucherCode : ''}

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVoucherMenu();
    await voucherPage.goToCreatVoucher();

    await voucher_CreatePage.choiceUniqCodeManual();
    await voucher_CreatePage.inputQuotaVoucherUniqCOde(voucher_data,data_create);
    await voucher_CreatePage.inputFirstVoucherUniqCodeduplicate(voucher_data, data_create);
    await voucher_CreatePage.inputSecondVoucherUniqCodeUsingSameWithFirstCode(voucher_data, data_create);
    await voucher_CreatePage.validateDuplicateVoucherCodeErrorInSecondRow();
    await voucher_CreatePage.inputThirdVoucherUniqCodeWithWrongVoucherFormat(voucher_data, data_create);
    await voucher_CreatePage.validateVoucherCodeErrorUsingSpaceInThirdRow();
})

//Catalog voucher staging
test('Create voucher diskon order, using percentage, without max potongan Voucher, using code serupa, and voucher terbatas (tags: @voucher6 @voucher_e2e_dekstop @voucher_catalog_1 @testvoucher)', async ({page})=> {
    const account = {email:'super_royal@gmail.com', password:'Testing123!'};
    const voucher_data = {location : 'Catalog Nona Online' ,voucher_quota : '3', voucher_code : await randomizer.RandomVoucherCode(), name : await randomizer.RandomVoucherName(), description: "voucher untuk automation", value : '10', start_date : '', end_date : '2029-12-30', minimum_pembelian_value : '10000', tipe_voucher : 'Diskon Order', loyalty : 'false', total_days: ''} ;
    const data_create ={status : '', name_voucher : '', description : '', percentage_value :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : '', voucher_code : '', value : ''};
    const OrderData = {voucherCode : ''}

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVoucherMenu();
    await voucherPage.goToCreatVoucher();
    //Create a voucher
    await voucher_CreatePage.chooseCatalogLocation(voucher_data);
    await voucher_CreatePage.inputVoucherName(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherDescription(voucher_data, data_create);
    await voucher_CreatePage.clickTipeVoucherDiskonOrder();
    await voucher_CreatePage.choicePercentageRadioButton();
    await voucher_CreatePage.inputPercentageValue(voucher_data, data_create);


    await voucher_CreatePage.getStartDate(voucher_data, data_create);
    await voucher_CreatePage.chooseEndDate(voucher_data);
    await voucher_CreatePage.inputMinimumPembelian(voucher_data, data_create);
    await voucher_CreatePage.choiceCreateSameCode();
    await voucher_CreatePage.choiceLimitedVoucherQuota();
    await voucher_CreatePage.inputVoucherQuota(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherCode(voucher_data, data_create);
    await voucher_CreatePage.createVoucher(data_create);
    await voucher_CreatePage.validateConfirmationModalCreateVoucher(voucher_data)
    await voucher_CreatePage.validateVoucherWithoutMaxDiskonInPopupKonfirmasi(voucher_data)
    await voucher_CreatePage.clickSimpanBtnInCreateVoucherModal()
    //Validate voucher in voucher list
    await voucherPage.validateVoucherCreateName(data_create);
    await voucherPage.validateTipeVoucherInVoucherList(voucher_data)
    await voucherPage.validateLoyaltyInVoucherList(voucher_data)
    await voucherPage.validateQuotaVouchercreate(data_create);
    await voucherPage.validateTerpakaiVoucher();
    await voucherPage.validateDurationVoucher(voucher_data);
    await voucherPage.validateStatusVoucherCreate(data_create);

    await voucherPage.goToDetailVoucher();
    await voucher_DetailPage.validateStatusVoucher();
    await voucher_DetailPage.validateVoucherName(data_create);
    await voucher_DetailPage.validateVoucherDescription(data_create);
    await voucher_DetailPage.validateVouchervaluePercentage(data_create);
    await voucher_DetailPage.validateVoucherStartDate(data_create);
    await voucher_DetailPage.validateVoucherEndDate(data_create);
    await voucher_DetailPage.validateMinimumPembelian(data_create);
    await voucher_DetailPage.validateQuotaVoucher(data_create);
    await voucher_DetailPage.validateVoucherCode(data_create, OrderData);
    await voucher_DetailPage.validateLoyaltyPoint(voucher_data)
})


test('Create voucher diskon order, using percentage,with max potongan voucher, using code serupa, and voucher tidak terbatas (tags: @voucher7 @voucher_e2e_dekstop @voucher_catalog_2 @testvoucher)', async ({page})=> {
    const account = {email:'super_royal@gmail.com', password:'Testing123!'};
    const voucher_data = {Maksimum_potongan : '10000', location : 'Catalog Nona Online', voucher_quota : 'Tidak Terbatas', voucher_code : await randomizer.RandomVoucherCode(), name : await randomizer.RandomVoucherName(), description: "voucher untuk automation", value : '10', start_date : '', end_date : '2029-12-30', minimum_pembelian_value : '10000', tipe_voucher : 'Diskon Order', loyalty : 'false', total_days: ''} ;
    const data_create ={Maksimum_potongan : '10000', status : '', name_voucher : '', description : '', percentage_value :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : 'Unlimited', voucher_code : ''};
    const OrderData = {voucherCode : ''}

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVoucherMenu();
    await voucherPage.goToCreatVoucher();
    //Create a voucher
    await voucher_CreatePage.chooseCatalogLocation(voucher_data);
    await voucher_CreatePage.inputVoucherName(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherDescription(voucher_data, data_create);
    await voucher_CreatePage.clickTipeVoucherDiskonOrder();
    await voucher_CreatePage.choicePercentageRadioButton();
    await voucher_CreatePage.inputPercentageValue(voucher_data, data_create);
    await voucher_CreatePage.choiceMaxPotonganTogle();
    await voucher_CreatePage.setMaxPotongan(voucher_data, data_create);
    await voucher_CreatePage.getStartDate(voucher_data, data_create);
    await voucher_CreatePage.chooseEndDate(voucher_data);
    await voucher_CreatePage.inputMinimumPembelian(voucher_data, data_create);
    await voucher_CreatePage.choiceCreateSameCode();
    await voucher_CreatePage.choiceUnlimitedVoucherQuota();
    await voucher_CreatePage.inputVoucherCode(voucher_data, data_create);
    await voucher_CreatePage.createVoucher(data_create);
    await voucher_CreatePage.validateConfirmationModalCreateVoucher(voucher_data)
    await voucher_CreatePage.validateVoucherWithMaxDiskonInPopupKonfirmasi(voucher_data)
    await voucher_CreatePage.clickSimpanBtnInCreateVoucherModal()
    //Validate voucher in voucher list
    await voucherPage.validateVoucherCreateName(data_create);
    await voucherPage.validateTipeVoucherInVoucherList(voucher_data)
    await voucherPage.validateLoyaltyInVoucherList(voucher_data)
    await voucherPage.validateQuotaVouchercreate(data_create);
    await voucherPage.validateTerpakaiVoucher();
    await voucherPage.validateDurationVoucher(voucher_data);
    await voucherPage.validateStatusVoucherCreate(data_create);

    await voucherPage.goToDetailVoucher();
    await voucher_DetailPage.validateStatusVoucher();
    await voucher_DetailPage.validateVoucherName(data_create);
    await voucher_DetailPage.validateVoucherDescription(data_create);
    await voucher_DetailPage.validateVouchervaluePercentage(data_create);
    await voucher_DetailPage.validateVoucherStartDate(data_create);
    await voucher_DetailPage.validateVoucherEndDate(data_create);
    await voucher_DetailPage.validateMinimumPembelian(data_create);
    await voucher_DetailPage.validateQuotaVoucher(voucher_data);
    await voucher_DetailPage.validateVoucherCode(data_create, OrderData);
    await voucher_DetailPage.validateLoyaltyPoint(voucher_data)
})

test('Create voucher diskon order, using nominal, using code uniq manual (tags: @voucher8 @voucher_e2e_dekstop @voucher_catalog_3)', async ({page})=> {
    const account = {email:'super_royal@gmail.com', password:'Testing123!'};
    const voucher_data = {Maksimum_potongan : '10000', location : 'Catalog Nona Online' ,voucher_quota : '2', voucher_code_uniq : await randomizer.RandomVoucherCode(), name : await randomizer.RandomVoucherName(), description: "voucher untuk automation", value : '1000', start_date : '', end_date : '2029-12-30', minimum_pembelian_value : '10000', tipe_voucher : 'Diskon Order', loyalty : 'false', total_days: ''} ;
    const data_create ={Maksimum_potongan : '10000', status : '', name_voucher : '', description : '', value :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : '', first_uniq_voucher : '', second_uniq_voucher : ''};
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7635-catalog-nona-online', name:'Catalog Nona Online'}
    const price_perproduct = {product1 : ''}
    const ProductData = 
    {
        product_name1:'Nona Rara Batik 1', 
        varian_product_name1 : 'Nona Rara Batik 1', 
        product_sku1:'', 
        quantity1:'1'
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
    const OrderData = {voucherCode : ''}

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVoucherMenu();
    await voucherPage.goToCreatVoucher();
    //Create a voucher
    await voucher_CreatePage.chooseCatalogLocation(voucher_data);
    await voucher_CreatePage.inputVoucherName(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherDescription(voucher_data, data_create);
    await voucher_CreatePage.clickTipeVoucherDiskonOrder();
    await voucher_CreatePage.chooseNominalRadioButton();
    await voucher_CreatePage.inputNominalDiskon(voucher_data);
    await voucher_CreatePage.getStartDate(voucher_data, data_create);
    await voucher_CreatePage.chooseEndDate(voucher_data);
    await voucher_CreatePage.inputMinimumPembelian(voucher_data, data_create);
    await voucher_CreatePage.choiceUniqCodeManual() 
    await voucher_CreatePage.inputQuotaVoucherUniqCOde(voucher_data, data_create)
    await voucher_CreatePage.inputFirstVoucherUniqCode(voucher_data, data_create)
    await voucher_CreatePage.inputScondVoucherUniqCode(voucher_data, data_create)
    await voucher_CreatePage.createVoucher(data_create);
    await voucher_CreatePage.validateConfirmationModalCreateVoucher(voucher_data)
    await voucher_CreatePage.validateVoucherWithoutMaxDiskonInPopupKonfirmasi(voucher_data)
    await voucher_CreatePage.clickSimpanBtnInCreateVoucherModal()
    //Validate voucher in voucher list
    await voucherPage.validateVoucherCreateName(data_create);
    await voucherPage.validateTipeVoucherInVoucherList(voucher_data)
    await voucherPage.validateLoyaltyInVoucherList(voucher_data)
    await voucherPage.validateQuotaVouchercreate(data_create);
    await voucherPage.validateTerpakaiVoucher();
    await voucherPage.validateDurationVoucher(voucher_data);
    await voucherPage.validateStatusVoucherCreate(data_create);

    await voucherPage.goToDetailVoucher();
    await voucher_DetailPage.validateStatusVoucher();
    await voucher_DetailPage.validateVoucherName(data_create);
    await voucher_DetailPage.validateVoucherDescription(data_create);
    await voucher_DetailPage.validateVoucherNominal(voucher_data);
    await voucher_DetailPage.validateVoucherStartDate(data_create);
    await voucher_DetailPage.validateVoucherEndDate(data_create);
    await voucher_DetailPage.validateMinimumPembelian(data_create);
    await voucher_DetailPage.validateQuotaVoucher(voucher_data);
    await voucher_DetailPage.validateFirstVoucherCode(data_create, OrderData);
    await voucher_DetailPage.validateSecondVoucherCode(data_create);
    await voucher_DetailPage.validateLoyaltyPoint(voucher_data)

    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.buyerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerGoToDetailProduct()
    await melakaCatalogPromotionBuyerPage.buyerGoToChooseVarianPopup()
    await melakaCatalogPromotionBuyerPage.buyerInputQttVarian1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerAddVarianProduct()
    
    await melakaCatalogPromotionBuyerPage.buyerClickCekKeranjangBtn() 
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucher(OrderData)
})

test('Create voucher diskon order, using nominal, using code uniq otomatis (tags: @voucher9 @voucher_e2e_dekstop @voucher_catalog_4)', async ({page})=> {
    const account = {email:'super_royal@gmail.com', password:'Testing123!'};
    const voucher_data = {Maksimum_potongan : '10000', location : 'Catalog Nona Online' ,voucher_quota : '1', voucher_code_uniq : await randomizer.RandomVoucherCode(), name : await randomizer.RandomVoucherName(), description: "voucher untuk automation", value : '1000', start_date : '', end_date : '2029-12-30', minimum_pembelian_value : '10000', tipe_voucher : 'Diskon Order', loyalty : 'false', total_days: ''} ;
    const data_create ={Maksimum_potongan : '10000', status : '', name_voucher : '', description : '', value :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : '', voucher_code_uniq : ''};
    const OrderData = {voucherCode : ''}

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVoucherMenu();
    await voucherPage.goToCreatVoucher();
    //Create a voucher
    await voucher_CreatePage.chooseCatalogLocation(voucher_data);
    await voucher_CreatePage.inputVoucherName(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherDescription(voucher_data, data_create);
    await voucher_CreatePage.clickTipeVoucherDiskonOrder();
    await voucher_CreatePage.chooseNominalRadioButton();
    await voucher_CreatePage.inputNominalDiskon(voucher_data);
    await voucher_CreatePage.getStartDate(voucher_data, data_create);
    await voucher_CreatePage.chooseEndDate(voucher_data);
    await voucher_CreatePage.inputMinimumPembelian(voucher_data, data_create);
    await voucher_CreatePage.chooseUniqCodeOtomatis()
    await voucher_CreatePage.inputKodeAwalVoucher(voucher_data);

    await voucher_CreatePage.createVoucher(data_create);
    await voucher_CreatePage.validateConfirmationModalCreateVoucher(voucher_data)
    await voucher_CreatePage.validateVoucherWithoutMaxDiskonInPopupKonfirmasi(voucher_data)
    await voucher_CreatePage.clickSimpanBtnInCreateVoucherModal()
    //Validate voucher in voucher list
    await voucherPage.validateVoucherCreateName(data_create);
    await voucherPage.validateTipeVoucherInVoucherList(voucher_data)
    await voucherPage.validateLoyaltyInVoucherList(voucher_data)
    await voucherPage.validateQuotaVouchercreate(voucher_data);
    await voucherPage.validateTerpakaiVoucher();
    await voucherPage.validateDurationVoucher(voucher_data);
    await voucherPage.validateStatusVoucherCreate(data_create);

    await voucherPage.goToDetailVoucher();
    await voucher_DetailPage.validateStatusVoucher();
    await voucher_DetailPage.validateVoucherName(data_create);
    await voucher_DetailPage.validateVoucherDescription(data_create);
    await voucher_DetailPage.validateVoucherNominal(voucher_data);
    await voucher_DetailPage.validateVoucherStartDate(data_create);
    await voucher_DetailPage.validateVoucherEndDate(data_create);
    await voucher_DetailPage.validateMinimumPembelian(data_create);
    await voucher_DetailPage.validateQuotaVoucher(voucher_data);
    await voucher_DetailPage.validateKodeAwalVoucher(voucher_data);
    await voucher_DetailPage.validateLoyaltyPoint(voucher_data)
})

test('Create voucher diskon product, using kode serupa, voucher terbatas (tags: @voucher10 @voucher_e2e_dekstop @voucher_catalog_5 @testvoucher)', async ({page})=> {
    const account = {email:'super_royal@gmail.com', password:'Testing123!'};
    const voucher_data = {Maksimum_potongan : '10000', location : 'Catalog Nona Online' ,voucher_quota : '2', voucher_code : await randomizer.RandomVoucherCode(), name : await randomizer.RandomVoucherName(), description: "voucher untuk automation", discount_product1 : '10', discount_product2 : '1000', start_date : '', end_date : '2029-12-30', minimum_pembelian_value : '10000', tipe_voucher : 'Diskon Produk', product1: 'Nona Rara Batik 1', product2: 'Nona Rara Batik 1', product2: 'Nona Rara Batik Kuning', loyalty : 'false', total_days: ''} ;
    const data_create ={Maksimum_potongan : '10000', status : '', name_voucher : '', description : '', discount_product1 :'', discount_product2 :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : ''};
    const OrderData = {voucherCodeProduct : ''}

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVoucherMenu();
    await voucherPage.goToCreatVoucher();
    //Create a voucher
    await voucher_CreatePage.chooseCatalogLocation(voucher_data);
    await voucher_CreatePage.inputVoucherName(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherDescription(voucher_data, data_create);
    await voucher_CreatePage.clickTipeVoucherDiskonProduk();
    await voucher_CreatePage.clickPilihProdukBtn();
    await voucher_CreatePage.searchProduct1InPopupPilihProduk(voucher_data);
    await voucher_CreatePage.selectProductInPopupPilihProduk();
    await voucher_CreatePage.clickSimpanBtnInPopupPilihProduk();
    await voucher_CreatePage.inputNominalDiskonPercentageInProduct1(voucher_data);

    await voucher_CreatePage.clickPilihProdukBtn();
    await voucher_CreatePage.searchProduct2InPopupPilihProduk(voucher_data);
    await voucher_CreatePage.selectProductInPopupPilihProduk();
    await voucher_CreatePage.clickSimpanBtnInPopupPilihProduk();
    await voucher_CreatePage.inputNominalDiskonInProduct2(voucher_data);

    await voucher_CreatePage.getStartDate(voucher_data, data_create);
    await voucher_CreatePage.chooseEndDate(voucher_data);
    await voucher_CreatePage.inputMinimumPembelian(voucher_data, data_create);
    await voucher_CreatePage.choiceCreateSameCode();
    await voucher_CreatePage.choiceLimitedVoucherQuota();
    await voucher_CreatePage.inputVoucherQuota(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherCode(voucher_data, data_create);
    await voucher_CreatePage.createVoucher(data_create);
    
    await voucher_CreatePage.validateConfirmationModalCreateVoucher(voucher_data)
    await voucher_CreatePage.validateVoucherDiskonProdukInPopupKonfirmasi(voucher_data, data_create)
    await voucher_CreatePage.clickSimpanBtnInCreateVoucherModal()
    //Validate voucher in voucher list
    await voucherPage.validateVoucherCreateName(data_create);
    await voucherPage.validateTipeVoucherInVoucherList(voucher_data)
    await voucherPage.validateLoyaltyInVoucherList(voucher_data)
    await voucherPage.validateQuotaVouchercreate(data_create);
    await voucherPage.validateTerpakaiVoucher();
    await voucherPage.validateDurationVoucher(voucher_data);
    await voucherPage.validateStatusVoucherCreate(data_create);

    await voucherPage.goToDetailVoucher();
    await voucher_DetailPage.validateStatusVoucher();
    await voucher_DetailPage.validateVoucherName(data_create);
    await voucher_DetailPage.validateVoucherDescription(data_create);
    await voucher_DetailPage.validateVoucherNominalPercentageDiskonProduk1(voucher_data);
    await voucher_DetailPage.validateVoucherNominalDiskonProduk2(voucher_data);
    await voucher_DetailPage.validateVoucherStartDate(data_create);
    await voucher_DetailPage.validateVoucherEndDate(data_create);
    await voucher_DetailPage.validateMinimumPembelian(data_create);
    await voucher_DetailPage.validateQuotaVoucher(voucher_data);
    await voucher_DetailPage.validateVoucherCode(data_create, OrderData);
    await voucher_DetailPage.validateLoyaltyPoint(voucher_data)
})

test('Create loyalty voucher, using kode uniq otomatis, voucher terbatas (tags: @voucher11 @voucher_e2e_dekstop @voucher_catalog_6)', async ({page})=> {
    const account = {email:'melakapca@gmail.com', password:'masuk123'};
    const voucher_data = {location : 'Katalog automation voucher' ,voucher_quota : '1', value: '10000', name : await randomizer.RandomVoucherName(), description: "voucher untuk automation", loyalty_min_point: '50', start_date : '', end_date : '2028-03-16', minimum_pembelian_value : '10000', tipe_voucher : 'Diskon Order', voucher_code_uniq : await randomizer.RandomVoucherCode(), loyalty : 'true', total_days: ''} ;
    const data_create ={status : '', name_voucher : '', description : '', loyalty_min_point: '', value : '', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : '', voucher_code_uniq: ''};
    const loyalty_url = { login:'https://luxcrime.loyalty.staging.melaka.io/login'}
    const VoucherData = { voucher_name : '', required_point : '', total_initial_voucher : '', total_voucher : '', voucher_amount : ''}
    const voucher_menu_url = {url: 'https://dashboard.staging.melaka.io/voucher'}
    const OrderData = {voucherCode : ''}

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVoucherMenu();
    await voucherPage.goToCreatVoucher();
    //Create a voucher
    await voucher_CreatePage.chooseCatalogLocation(voucher_data);
    await voucher_CreatePage.inputVoucherName(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherDescription(voucher_data, data_create);
    await voucher_CreatePage.clickTipeVoucherDiskonOrder();
    await voucher_CreatePage.chooseNominalRadioButton();
    await voucher_CreatePage.inputNominalDiskon(voucher_data);
    await voucher_CreatePage.getStartDate(voucher_data, data_create);
    await voucher_CreatePage.chooseEndDate(voucher_data, data_create);
    await voucher_CreatePage.inputMinimumPembelian(voucher_data, data_create);
    await voucher_CreatePage.clickLoyaltyPointVoucherOn();
    await voucher_CreatePage.inputMinimumPoint(voucher_data);
    await voucher_CreatePage.chooseUniqCodeOtomatis()
    await voucher_CreatePage.inputKodeAwalVoucher(voucher_data);

    await voucher_CreatePage.createVoucher(data_create);
    await voucher_CreatePage.validateConfirmationModalCreateVoucher(voucher_data)
    await voucher_CreatePage.validateVoucherWithoutMaxDiskonInPopupKonfirmasi(voucher_data)
    await voucher_CreatePage.clickSimpanBtnInCreateVoucherModal()
    //Validate voucher in voucher list
    await voucherPage.validateVoucherCreateName(data_create);
    await voucherPage.validateTipeVoucherInVoucherList(voucher_data)
    await voucherPage.validateLoyaltyInVoucherList(voucher_data, VoucherData)
    await voucherPage.validateQuotaVouchercreate(voucher_data);
    await voucherPage.validateTerpakaiVoucher();
    await voucherPage.validateDurationVoucher(voucher_data);
    await voucherPage.validateStatusVoucherCreate(data_create);

    await voucherPage.goToDetailVoucher();
    await voucher_DetailPage.validateStatusVoucher();
    await voucher_DetailPage.validateVoucherName(data_create);
    await voucher_DetailPage.validateVoucherDescription(data_create);
    await voucher_DetailPage.validateVoucherNominal(voucher_data);
    await voucher_DetailPage.validateVoucherStartDate(data_create);
    await voucher_DetailPage.validateVoucherEndDate(data_create);
    await voucher_DetailPage.validateMinimumPembelian(data_create);
    await voucher_DetailPage.validateQuotaVoucher(voucher_data);
    await voucher_DetailPage.validateKodeAwalVoucher(voucher_data);
    await voucher_DetailPage.validateLoyaltyPoint(voucher_data)
    //validate voucher in loyalty page
    await loyalty_Login.buyerGoToLoyaltyLoginPage(loyalty_url)
    await loyalty_MainPage.UserCheckVoucherTersediaBeforeClaim(VoucherData, voucher_data)
    await loyalty_MainPage.goToVoucherMenuDashboard(voucher_menu_url)
    //inactive voucher
    await voucherPage.setVoucherNonAktif();
    await voucherPage.confirmNonAktifPopup();
    await voucherPage.checkStatusToNonAktif();
})

test('Create voucher all products percentage, checking voucher applied when there is a new product added to catalog (tags: @voucher12 @voucher_e2e_dekstop @voucher_catalog_7 @testvoucher)', async ({page})=> {
    const account = {email:'super_royal@gmail.com', password:'Testing123!'};
    const voucher_data = {Maksimum_potongan : '10000', location : 'B2B automation catalog' ,voucher_quota : '2', voucher_code : await randomizer.RandomVoucherCode(), name : await randomizer.RandomVoucherName(), description: "voucher untuk automation", start_date : '', end_date : '2029-12-30', minimum_pembelian_value : '10000', tipe_voucher : 'Diskon Produk', product1: 'Nona Rara Batik 1', product2: 'Nona Rara Batik 1', product2: 'Nona Rara Batik Kuning', loyalty : 'false', total_days: ''} ;
    const data_create ={Maksimum_potongan : '10000', status : '', name_voucher : '', description : '', discount_product1 :'', discount_product2 :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : '', voucher_code : ''};
    const OrderData = {voucherCodeProduct : '', voucherCodeProductAmountPercentage1 : 10};
    const voucher_menu_url = {url: 'https://dashboard.staging.melaka.io/voucher'}
    const catalog_url = {url: 'https://c.market.staging.melaka.io/8047-b2b-automation-catalog', name:'B2B automation catalog'}
    const price_perproduct = {product1 : ''}
    const ProductData = 
    {
        product_name1:'Nona Rara Batik 1', 
        varian_product_name1 : 'Nona Rara Batik 1', 
        product_sku1:'', 
        quantity1:'1',
        product_name2:'Box Tisu Rajut', 
        varian_product_name2 : 'Box Tisu Rajut', 
        product_sku2:'', 
        quantity2:'1'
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
    const melaka_catalog_menu_url = {url: 'https://dashboard.staging.melaka.io/catalog'}
    const product = {product_name: 'Box Tisu Rajut'}

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVoucherMenu();
    await voucherPage.goToCreatVoucher();
    //Create a voucher
    await voucher_CreatePage.chooseCatalogLocation(voucher_data);
    await voucher_CreatePage.inputVoucherName(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherDescription(voucher_data, data_create);
    await voucher_CreatePage.clickTipeVoucherDiskonProduk();
    await voucher_CreatePage.chooseSemuaProduk();
    await voucher_CreatePage.inputNominalDiskonPercentageInSemuaProduk(OrderData);

    await voucher_CreatePage.getStartDate(voucher_data, data_create);
    await voucher_CreatePage.chooseEndDate(voucher_data);
    await voucher_CreatePage.inputMinimumPembelian(voucher_data, data_create);
    await voucher_CreatePage.choiceCreateSameCode();
    await voucher_CreatePage.choiceLimitedVoucherQuota();
    await voucher_CreatePage.inputVoucherQuota(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherCode(voucher_data, data_create);
    await voucher_CreatePage.createVoucher(data_create);
    
    await voucher_CreatePage.validateConfirmationModalCreateVoucher(voucher_data)
    await voucher_CreatePage.validateVoucherDiskonProdukInPopupKonfirmasi(voucher_data, data_create)
    await voucher_CreatePage.clickSimpanBtnInCreateVoucherModal()
    
    //Validate voucher in voucher list
    await voucherPage.validateVoucherCreateName(data_create);
    await voucherPage.validateTipeVoucherInVoucherList(voucher_data)
    await voucherPage.validateLoyaltyInVoucherList(voucher_data)
    await voucherPage.validateQuotaVouchercreate(data_create);
    await voucherPage.validateTerpakaiVoucher();
    await voucherPage.validateDurationVoucher(voucher_data);
    await voucherPage.validateStatusVoucherCreate(data_create);

    //Validate voucher in voucher details
    await voucherPage.goToDetailVoucher();
    await voucher_DetailPage.validateStatusVoucher();
    await voucher_DetailPage.validateVoucherName(data_create);
    await voucher_DetailPage.validateVoucherDescription(data_create);
    await voucher_DetailPage.validateVoucherNominalPercentageSemuaProduk(OrderData);
    await voucher_DetailPage.validateVoucherStartDate(data_create);
    await voucher_DetailPage.validateVoucherEndDate(data_create);
    await voucher_DetailPage.validateMinimumPembelian(data_create);
    await voucher_DetailPage.validateQuotaVoucher(voucher_data);
    await voucher_DetailPage.validateVoucherCode(data_create, OrderData);
    await voucher_DetailPage.validateLoyaltyPoint(voucher_data)

    //add new product to catalog
    await homePage.goToMelakaCatalogMenuDashboard(melaka_catalog_menu_url);
    await melakaCatalogPromotionCreatePage.clickSeeMoreButtonCatalogCard(catalog_url);
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.chooseProductNonVarianinPopupAddProduct(product);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionCreatePage.clickSaveCatalogOnConfirmationPopup();
    
    //Validate voucher can applied in catalog checkout page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherDetailAllProductsOnPopUp(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherAppliedInAllProducts(OrderData)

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
    await melakaCatalogPromotionBuyerPage.salesSearchSecondProductNoResult(ProductData)

    //inactive voucher
    await homePage.goToVoucherMenuDashboard(voucher_menu_url);
    await voucherPage.setVoucherNonAktif();
    await voucherPage.confirmNonAktifPopup();
    await voucherPage.checkStatusToNonAktif();
})

test('Create voucher all products fix amount, using kode serupa, voucher tidak terbatas (tags: @voucher13 @voucher_e2e_dekstop @voucher_catalog_8 @testvoucher)', async ({page})=> {
    const account = {email:'super_royal@gmail.com', password:'Testing123!'};
    const voucher_data = {Maksimum_potongan : '10000', location : 'B2B automation catalog' ,voucher_quota : 'Tidak Terbatas', voucher_code : await randomizer.RandomVoucherCode(), name : await randomizer.RandomVoucherName(), description: "voucher untuk automation", start_date : '', end_date : '2029-12-30', minimum_pembelian_value : '10000', tipe_voucher : 'Diskon Produk', product1: 'Nona Rara Batik 1', product2: 'Nona Rara Batik 1', product2: 'Nona Rara Batik Kuning', loyalty : 'false', total_days: ''} ;
    const data_create ={Maksimum_potongan : '10000', status : '', name_voucher : '', description : '', discount_product1 :'', discount_product2 :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : 'Unlimited'};
    const OrderData = {voucherCodeProduct : '', voucherCodeProductAmountNominal1 : 1000};
    const voucher_menu_url = {url: 'https://dashboard.staging.melaka.io/voucher'}
    const catalog_url = {url: 'https://c.market.staging.melaka.io/8047-b2b-automation-catalog', name:'B2B automation catalog'}
    const price_perproduct = {product1 : ''}
    const ProductData = 
    {
        product_name1:'Nona Rara Batik 1', 
        varian_product_name1 : 'Nona Rara Batik 1', 
        product_sku1:'', 
        quantity1:'1',
        product_name2:'Nona Rara Kebaya', 
        varian_product_name2 : 'Nona Rara Kebaya', 
        product_sku2:'', 
        quantity2:'1'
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

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToVoucherMenu();
    await voucherPage.goToCreatVoucher();
    //Create a voucher
    await voucher_CreatePage.chooseCatalogLocation(voucher_data);
    await voucher_CreatePage.inputVoucherName(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherDescription(voucher_data, data_create);
    await voucher_CreatePage.clickTipeVoucherDiskonProduk();
    await voucher_CreatePage.chooseSemuaProduk();
    await voucher_CreatePage.inputNominalDiskonFixAmountInSemuaProduk(OrderData);

    await voucher_CreatePage.getStartDate(voucher_data, data_create);
    await voucher_CreatePage.chooseEndDate(voucher_data);
    await voucher_CreatePage.inputMinimumPembelian(voucher_data, data_create);
    await voucher_CreatePage.choiceCreateSameCode();
    await voucher_CreatePage.choiceUnlimitedVoucherQuota();
    await voucher_CreatePage.inputVoucherCode(voucher_data, data_create);
    await voucher_CreatePage.createVoucher(data_create);
    
    await voucher_CreatePage.validateConfirmationModalCreateVoucher(voucher_data)
    await voucher_CreatePage.validateVoucherDiskonProdukInPopupKonfirmasi(voucher_data, data_create)
    await voucher_CreatePage.clickSimpanBtnInCreateVoucherModal()

    //Validate voucher in voucher list
    await voucherPage.validateVoucherCreateName(data_create);
    await voucherPage.validateTipeVoucherInVoucherList(voucher_data)
    await voucherPage.validateLoyaltyInVoucherList(voucher_data)
    await voucherPage.validateQuotaVouchercreate(data_create);
    await voucherPage.validateTerpakaiVoucher();
    await voucherPage.validateDurationVoucher(voucher_data);
    await voucherPage.validateStatusVoucherCreate(data_create);

    //Validate voucher in voucher details
    await voucherPage.goToDetailVoucher();
    await voucher_DetailPage.validateStatusVoucher();
    await voucher_DetailPage.validateVoucherName(data_create);
    await voucher_DetailPage.validateVoucherDescription(data_create);
    await voucher_DetailPage.validateVoucherNominalFixAmountSemuaProduk(OrderData);
    await voucher_DetailPage.validateVoucherStartDate(data_create);
    await voucher_DetailPage.validateVoucherEndDate(data_create);
    await voucher_DetailPage.validateMinimumPembelian(data_create);
    await voucher_DetailPage.validateQuotaVoucher(voucher_data);
    await voucher_DetailPage.validateVoucherCode(data_create, OrderData);
    await voucher_DetailPage.validateLoyaltyPoint(voucher_data)

    //Validate voucher can applied in catalog checkout page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherDetailAllProductsOnPopUp (OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherAppliedInAllProducts(OrderData)

    //inactive voucher
    await homePage.goToVoucherMenuDashboard(voucher_menu_url)
    await voucherPage.setVoucherNonAktif();
    await voucherPage.confirmNonAktifPopup();
    await voucherPage.checkStatusToNonAktif();
})