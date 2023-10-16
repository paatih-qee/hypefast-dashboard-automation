const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saaSDashboard, loginPage, registerPage, editProfilePage, homePage,melakaCatalogPromotionPage, melakaCatalogPromotionCreatePage,
mailtrapPage, mpConnectionPage, editProfileChangeEmailPage, env, melakaCatalogGeneralSettingPage, myBalancePage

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
    editProfilePage = saaSDashboard.getEditProfilePage();
    registerPage = saaSDashboard.getRegisterPage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    editProfileChangeEmailPage = saaSDashboard.getChangeEmailPage();
    melakaCatalogGeneralSettingPage = saaSDashboard.getMelakaCatalogGeneralSettingPage();
    myBalancePage = saaSDashboard.getMyBalancePage();
    env = process.env.ENV;
});

// New Catalog Test

test('Validate salin link will be disable after user turn off toggle catalog ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' ,url:''}
    const product_1 = {product_name:'Auto voucher baju kemeja',product_variant:'Auto voucher baju kemeja', product_sku:'', product_price:'', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_variant:'TONG KUNING', product_sku:'', product_price:'', quantity:'2'};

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
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Turn off the toggle catalog
    await melakaCatalogPromotionPage.settingToggleCatalog('Off', catalog_data);
    // Assert copy link button after status catalog is inactive
    await melakaCatalogPromotionPage.assertCatalogCardWhenTheStatusCatalogIsActiveOrInactive('Inactive');
    // Turn on the toggle catalog
    await melakaCatalogPromotionPage.settingToggleCatalog('On', catalog_data);
    // Assert copy link button after status catalog is inactive
    await melakaCatalogPromotionPage.assertCatalogCardWhenTheStatusCatalogIsActiveOrInactive('Active');
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product no variant without discount ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' ,url:''}
    const store_name = 'Account B'
    const product_1 = {product_name:'Auto voucher baju kemeja', product_variant:'Auto voucher baju kemeja', product_sku:'', product_price:'', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_variant:'TONG KUNING', product_sku:'', product_price:'', quantity:'2'};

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
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickSeeDetailButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_1, product_2);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('User open the melaka catalog page with unverified user ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    var new_user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    var update_email_data = {email:randomizer.RandomEmail()}

    test.slow();
    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(new_user);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
    // Unverified user hit direct catalog melaka page url
    await homePage.hitCatalogMelakaPageUrl();
    await homePage.seeUnverifiedPopupNotification();
    // Unverified user hit direct create catalog melaka page url
    await homePage.hitCreateCatalogMelakaPageUrl();
    await homePage.seeUnverifiedPopupNotification();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user);
    // Verify email on mailtrap
    await mailtrapPage.verifyEmail(await new_user.email);
    // Go to login page
    await loginPage.goToLoginPage();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccount(new_user);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.validateDetaultCatalogButtonIsDisabled();
    await melakaCatalogPromotionPage.validateDefaultCatalogPage('Belum tersedia', '-', '-', 'Belum tersedia', 'Rp -','Rp -', 'Belum tersedia');
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.successUpdateEmail(update_email_data);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogPromotionMenu();
    await homePage.seeUnverifiedPopupNotification();
});

test('Validate default create melaka catalog promotion page ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Validate melaka catalog promotion create opage
    await melakaCatalogPromotionCreatePage.validateDefaultCatalogCreatePage();
});

test('Validate melaka catalog promotion page shop information and sales revenue is not empty ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const bank_account = {bank_name:'Bank BRI', name:'Ad* ****wo',number:'******4455'};
    const phone_number = '+628*****6789';
    const gross_income = 'Rp 6.553.000';
    const net_income = 'Rp 6.553.000';
    const address = 'Graha Binakarsa, Jl. H. R. Rasuna Said, Karet Kuningan, Setiabudi'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Validate melaka promotion catalog page when phone number and bank account and sales revenue is not empty
    await melakaCatalogPromotionPage.validateDefaultCatalogPage(bank_account.bank_name, bank_account.name, bank_account.number, phone_number, gross_income, net_income, address);
});

test('Validate empty state when shop information and sales revenue is empty ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG3'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG3']}
    const bank_account = {bank_name:'Belum tersedia', name:'-',number:'-'};
    const phone_number = 'Belum tersedia';
    const gross_income = 'Rp -';
    const net_income = 'Rp -';
    const address = 'Belum tersedia';

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Validate melaka promotion catalog page when phone number and bank account and sales revenue is empty
    await melakaCatalogPromotionPage.validateDefaultCatalogPage(bank_account.bank_name, bank_account.name, bank_account.number, phone_number, gross_income, net_income, address);
});

test('Validate catalog general settings with invalid format ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG3'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG3']}
    const prefilled_value = {name:'Melaka Promotion catalog 3',phone:'876787974757'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validateGeneralSettingPageTitle();
    await melakaCatalogGeneralSettingPage.validatePrefilledValue(prefilled_value.name,prefilled_value.phone);
    await melakaCatalogGeneralSettingPage.validateInvalidShopNameField();
    await melakaCatalogGeneralSettingPage.validateInvalidAddressDetailsTextArea();
    await melakaCatalogGeneralSettingPage.validateInvalidZipcodeField();
    await melakaCatalogGeneralSettingPage.validateInvalidProvinceDropdown();
    await melakaCatalogGeneralSettingPage.validateInvalidCityDropdown();
    await melakaCatalogGeneralSettingPage.uploadInvalidLogo();
});

test('Validate user submit general settings with valid format and disclaimer popup create catalog ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    // Test data
    var new_user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:'', password:randomizer.RandomPassword()}
    const address = 'Jalan Juanda 44, Karang Getas';
    const shipping_method = 'Pilih Semua';
    const data = {shop_name: `Toko Katalog ${randomizer.RandomName()}`, phone_number:'86789987788', address: address, province:{query:'JAWA',value:'JAWA BARAT'}, city:{query:'BEKASI',value:'KOTA BEKASI'}, zipcode:'17111',shipping_method:shipping_method}
    const path = './utils/source-files/logo.png'
    const filename = 'logo.png'

    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    // verify email
    await mailtrapPage.verifyEmail(await new_user.email);
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validateGeneralSettingPageTitle();
    await melakaCatalogGeneralSettingPage.checkUnselectedCity();
    await melakaCatalogGeneralSettingPage.uploadLogo(path, filename);
    await melakaCatalogGeneralSettingPage.inputGeneralSetting(data);
    await melakaCatalogGeneralSettingPage.validateSnackbarSuccesstoSubmit();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.addCatalog();
    // Validate disclaimer popup create catalog when there is no catalog yet
    await melakaCatalogPromotionPage.validateDisclaimerPopupCreatecatalog();
});

test('Validate user submit edit general settings with valid format ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_5_USERNAME'], password:process.env[env+'_CATALOG_5_PASSWORD']}
    const address = 'Jalan Prof. Dr. Ir. Soemantri Brojonegoro';
    const address_edited = 'Jalan Juanda 44, Karang Getas';
    const shipping_method = ['Sicepat Express','J&T Express','Anteraja','JNE Express'];
    const shipping_method_edited = ['Ninja Xpress','JET Express','Sentral Cargo','SAP Express'];
    const data = {shop_name: 'Toko Katalog 5', phone_number:'898499445', address: address, province:{query:'JAWA',value:'JAWA BARAT'}, city:{query:'DEPOK',value:'KOTA DEPOK'}, zipcode:'16425',shipping_method:shipping_method}
    const data_edited = {shop_name: 'Toko Katalog X', phone_number:'86789987788', address: address_edited, province:{query:'JAWA',value:'JAWA BARAT'}, city:{query:'BEKASI',value:'KOTA BEKASI'}, zipcode:'17111',shipping_method:shipping_method_edited}
    const phone_info = '+628****9445';
    const phone_info_edited = '+628******7788';
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validateGeneralSettingPageTitle();
    await melakaCatalogGeneralSettingPage.validateExistingGeneralSetting(data);
    await melakaCatalogGeneralSettingPage.unchekShippingMethod(shipping_method)
    await melakaCatalogGeneralSettingPage.inputGeneralSetting(data_edited);
    await melakaCatalogGeneralSettingPage.validateSnackbarSuccesstoSubmit();
    await melakaCatalogPromotionPage.validateDefaultCatalogPage('', '', '', phone_info_edited, 'Rp -', 'Rp -', address_edited);
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validateGeneralSettingPageTitle();
    await melakaCatalogGeneralSettingPage.validateExistingGeneralSetting(data_edited);
    await melakaCatalogGeneralSettingPage.unchekShippingMethod(shipping_method_edited);
    await melakaCatalogGeneralSettingPage.inputGeneralSetting(data);
    await melakaCatalogGeneralSettingPage.validateSnackbarSuccesstoSubmit();
    await melakaCatalogPromotionPage.validateDefaultCatalogPage('', '', '', phone_info, 'Rp -', 'Rp -', address);
});

test('Validate user submit general settings with invalid zipcode ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_4_USERNAME'], password:process.env[env+'_CATALOG_4_PASSWORD']}
    const address = 'Jalan Juanda 44, Karang Getas';
    const shipping_method = ['Sicepat Express','J&T Express','Anteraja','JNE Express'];
    const data = {shop_name: 'Toko Katalog 4', phone_number:'86789987788', address: address, province:{query:'JAWA',value:'JAWA BARAT'}, city:{query:'BEKASI',value:'KOTA BEKASI'}, zipcode:'99999',shipping_method:shipping_method}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validateGeneralSettingPageTitle();
    await melakaCatalogGeneralSettingPage.inputGeneralSetting(data);
    await melakaCatalogGeneralSettingPage.validateSnackbarFailedtoSubmit();
});

test('Validate user add bank account catalog ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG3'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG3']}
    const address = {province:'',city:'',zipcode:'',address_details:''}
    const phone_number = '87641990000';
    const shipping_method = ['JNE','JNT','SAP','SiCepat']
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validateGeneralSettingPageTitle();
    await melakaCatalogGeneralSettingPage.validateBankAccountIsNotExist();
    await melakaCatalogGeneralSettingPage.clickAddBankAccount();
    await myBalancePage.validateNoBankAccount();
});

test('Validate user edit bank account catalog( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_5_USERNAME'], password:process.env[env+'_CATALOG_5_PASSWORD']}
    const bank_account = {bank_name:'Bank Central Asia (BCA)',bank_account_number:'88888888',bank_account_holder_name:'Bang Tajir'}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validateGeneralSettingPageTitle();
    await melakaCatalogGeneralSettingPage.validateExistingBankAccount(bank_account);
    // DEFECT
    // await melakaCatalogGeneralSettingPage.clickEditBankAccount();
    // await myBalancePage.validateConfirmedBankAccount(bank_account);
});

test('[DEFECT] Validate general settings prefilled (shop name, phone number, bank account) field ( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const bank_account = {}
    const shop_name = {}
    const phone_number = {}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validatePrefilledShopName(shop_name);
    await melakaCatalogGeneralSettingPage.validatePrefilledBankAccount(bank_account);
    await melakaCatalogGeneralSettingPage.validatePrefilledPhoneNumber(phone_number);
});

test('[DEFECT] Validate general settings with NO phone number preffiled field ( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const bank_account = {}
    const shop_name = {}
    const phone_number = {}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validatePrefilledPhoneNumber('');
    await melakaCatalogGeneralSettingPage.validateHintPhoneNumber();
});

test('Validate filter catalog based on active catalog with result ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e)', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    await melakaCatalogPromotionPage.clickFilter('Katalog Aktif');
    await melakaCatalogPromotionPage.validateAllDataIsActive();
});

test('Validate filter catalog based on inactive catalog with result ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e)', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    await melakaCatalogPromotionPage.clickFilter('Katalog Tidak Aktif');
    await melakaCatalogPromotionPage.validateAllDataIsInactive();
});

test('Validate filter catalog based on all catalog when no result( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e)', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_5_USERNAME'], password:process.env[env+'_CATALOG_5_PASSWORD']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    await melakaCatalogPromotionPage.clickFilter('Semua');
    await melakaCatalogPromotionPage.validateNoCatalogData();

});

test('Validate filter catalog based on active catalog when no result ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e)', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_5_USERNAME'], password:process.env[env+'_CATALOG_5_PASSWORD']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    await melakaCatalogPromotionPage.clickFilter('Katalog Aktif');
    await melakaCatalogPromotionPage.validateNoCatalogData();
});

test('Validate filter catalog based on inactive catalog when no result ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e)', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_5_USERNAME'], password:process.env[env+'_CATALOG_5_PASSWORD']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    await melakaCatalogPromotionPage.clickFilter('Katalog Tidak Aktif');
    await melakaCatalogPromotionPage.validateNoCatalogData();
});