const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saaSDashboard, landingPage, homePage, loginPage, voucherPage, voucher_CreatePage, voucher_DetailPage,  env

test.describe.configure({ mode: 'parallel' });

//tags @voucher_e2e_dekstop, harus serial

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
    env = process.env.ENV;
});

test('create Voucher using percentage,without max potongan Voucher, using code serupa, and voucher terbatas (tags: @voucher1 @voucher_e2e_dekstop)', async ({page})=> {
    // not valid, because user create catalog with same name
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const voucher_data = {location : 'kasir' ,voucher_quota : '3', voucher_code : await randomizer.RandomVoucherCode(), name : await randomizer.RandomVoucherName(), description: "ini voucher buat testing smoke test and sanity aja sih", percent : '5', start_date : '', end_date : '', minimum_pembelian_value : '30000'} ;
    const data_create ={status : '', name_voucher : '', description : '', percentage_value :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : '', voucher_code : ''};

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
    await voucher_CreatePage.getEndDate(voucher_data, data_create);
    await voucher_CreatePage.inputMinimumPembelian(voucher_data, data_create);
    await voucher_CreatePage.choiceCreateSameCode();
    await voucher_CreatePage.choiceLimitedVoucherQuota();
    await voucher_CreatePage.inputVoucherQuota(voucher_data, data_create);
    await voucher_CreatePage.inputVoucherCode(voucher_data, data_create);
    await voucher_CreatePage.createVoucher(data_create);

    await voucherPage.validateVoucherCreateName(data_create);
    await voucherPage.vaidateDescriptionVoucherCreate(data_create);
    await voucherPage.validateQuotaVouchercreate(data_create);
    await voucherPage.validateTerpakaiVoucher();
    await voucherPage.validateBesaranVoucherCreate(data_create);
    await voucherPage.validateDurationVoucher(data_create);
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
    await voucher_DetailPage.validateVoucherCode(data_create);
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

test('create Voucher using percentage,with max potongan Voucher, using code serupa, and voucher tidak terbatas (tags: @voucher2 @voucher_e2e_dekstop)', async ({page})=> {
    // not valid, because user create catalog with same name
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const voucher_data = {Maksimum_potongan : '10000', location : 'kasir' ,voucher_quota : '3', voucher_code : await randomizer.RandomVoucherCode(), name : await randomizer.RandomVoucherName(), description: "ini voucher buat testing smoke test and sanity aja sih", percent : '5', start_date : '', end_date : '', minimum_pembelian_value : '30000'} ;
    const data_create ={Maksimum_potongan : '', status : '', name_voucher : '', description : '', percentage_value :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : '', voucher_code : ''};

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
    await voucher_CreatePage.getEndDate(voucher_data, data_create);
    await voucher_CreatePage.inputMinimumPembelian(voucher_data, data_create);
    await voucher_CreatePage.choiceCreateSameCode();
    await voucher_CreatePage.choiceUnlimitedVoucherQuota();
    await voucher_CreatePage.inputVoucherCode(voucher_data, data_create);
    await voucher_CreatePage.createVoucher(data_create);

    await voucherPage.validateVoucherCreateName(data_create);
    await voucherPage.vaidateDescriptionVoucherCreate(data_create);
    await voucherPage.validateQuotaVoucherunlimited();
    await voucherPage.validateTerpakaiVoucher();
    await voucherPage.validateBesaranVoucherCreate(data_create);
    await voucherPage.validateDurationVoucher(data_create);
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
    await voucher_DetailPage.validateVoucherCode(data_create);
    await voucher_DetailPage.backToList();

    await voucherPage.setVoucherNonAktif();
    await voucherPage.confirmNonAktifPopup();
    await voucherPage.checkStatusToNonAktif();

})

test('check using same voucher code for unic code multiple quota (tags: @voucher5 @voucher_e2e_dekstop)', async ({page})=> {
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const voucher_data = {existing_name: 'voucher untuk duplicate',voucher_code_uniq : await randomizer.RandomVoucherCode(), Exis_code : 'duplicate', wrong_voucher_code : '1 2 3 4' , uniq_voucher : '111', third_uniq_voucher : '333', second_uniq_voucher : '222', first_uniq_voucher : '111', quota_voucher : '3', Maksimum_potongan : '10000', location : 'kasir' ,voucher_quota : '3', voucher_code : "duplicate", name : await randomizer.RandomVoucherName(), description: "ini voucher buat testing smoke test and sanity aja sih", percent : '5', start_date : '', end_date : '', minimum_pembelian_value : '30000'} ;
    const data_create ={quota_voucher : '' , first_uniq_voucher :'' ,second_uniq_voucher : '', third_uniq_voucher : '333', Maksimum_potongan : '', status : '', name_voucher : '', description : '', percentage_value :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : '', voucher_code : ''};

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
    await voucher_CreatePage.getEndDate(voucher_data, data_create);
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
    await voucher_CreatePage.errorSameNameVoucher();
    await voucher_CreatePage.inputVoucherName(voucher_data, data_create);
    await voucher_CreatePage.createVoucher(data_create);
    await voucherPage.validateVoucherCreateName(data_create);
    await voucherPage.vaidateDescriptionVoucherCreate(data_create);
    await voucherPage.validateQuotaVoucherunlimited();
    await voucherPage.validateTerpakaiVoucher();
    await voucherPage.validateBesaranVoucherCreate(data_create);
    await voucherPage.validateDurationVoucher(data_create);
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
    await voucher_DetailPage.validateFirstVoucherCode(data_create);
    await voucher_DetailPage.validateSecondVoucherCode(data_create);
    await voucher_DetailPage.validateThirdVoucherCode(data_create);
    await voucher_DetailPage.backToList();

    await voucherPage.setVoucherNonAktif();
    await voucherPage.confirmNonAktifPopup();
    await voucherPage.checkStatusToNonAktif();

})

test('check using same voucher code (tags: @voucher3 @voucher_e2e_dekstop)', async ({page})=> {
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const voucher_data = {wrong_voucher_code : '1 2 3 4' , uniq_voucher : '111', third_uniq_voucher : '333', second_uniq_voucher : '222', first_uniq_voucher : '111', quota_voucher : '3', Maksimum_potongan : '10000', location : 'kasir' ,voucher_quota : '3', voucher_code : "duplicate", name : await randomizer.RandomVoucherName(), description: "ini voucher buat testing smoke test and sanity aja sih", percent : '5', start_date : '', end_date : '', minimum_pembelian_value : '30000'} ;
    const data_create ={Maksimum_potongan : '', status : '', name_voucher : '', description : '', percentage_value :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : '', voucher_code : ''};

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
    await voucher_CreatePage.getEndDate(voucher_data, data_create);
    await voucher_CreatePage.inputMinimumPembelian(voucher_data, data_create);

    await voucher_CreatePage.choiceCreateSameCode();
    await voucher_CreatePage.choiceUnlimitedVoucherQuota();
    await voucher_CreatePage.inputEksistingVoucherCode(voucher_data);
    await voucher_CreatePage.createVoucher(data_create);
    await voucher_CreatePage.validateDuplicateVoucher();

    await voucher_CreatePage.choiceUniqCodeManual();
    await voucher_CreatePage.inputEksistingVoucherCodeInUniqCode(voucher_data);
    await voucher_CreatePage.createVoucher(data_create);
    await voucher_CreatePage.validateDuplicateVoucherUniqCodeSection();

    await voucher_CreatePage.choiceCreateSameCode();
    await voucher_CreatePage.choiceLimitedVoucherQuota();
    await voucher_CreatePage.inputEksistingVoucherCode(voucher_data);
    await voucher_CreatePage.createVoucher(data_create);
    await voucher_CreatePage.validateDuplicateVoucher();
})

test('check using same voucher code for unic code multiple quota (tags: @voucher4 @voucher_e2e_dekstop)', async ({page})=> {
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const voucher_data = {wrong_voucher_code : '1 2 3 4' , uniq_voucher : '111', third_uniq_voucher : '333', second_uniq_voucher : '222', first_uniq_voucher : '111', quota_voucher : '3', Maksimum_potongan : '10000', location : 'kasir' ,voucher_quota : '3', voucher_code : "duplicate", name : await randomizer.RandomVoucherName(), description: "ini voucher buat testing smoke test and sanity aja sih", percent : '5', start_date : '', end_date : '', minimum_pembelian_value : '30000'} ;
    const data_create ={Maksimum_potongan : '', status : '', name_voucher : '', description : '', percentage_value :'', start_date : '', end_date : '', minimum_pembelian : '', voucher_quota : '', voucher_code : ''};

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