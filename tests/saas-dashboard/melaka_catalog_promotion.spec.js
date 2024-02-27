const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saaSDashboard, loginPage, registerPage, editProfilePage, homePage,melakaCatalogPromotionPage, melakaCatalogPromotionCreatePage,
mailtrapPage, mpConnectionPage, editProfileChangeEmailPage, env, melakaCatalogGeneralSettingPage, myBalancePage, melakaCatalogPromotionBuyerPage,
accountActivationPage,businessInfoPage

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
    melakaCatalogPromotionBuyerPage = saaSDashboard.getMelakaCatalogPromotionBuyerPage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    registerPage = saaSDashboard.getRegisterPage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    editProfileChangeEmailPage = saaSDashboard.getChangeEmailPage();
    melakaCatalogGeneralSettingPage = saaSDashboard.getMelakaCatalogGeneralSettingPage();
    myBalancePage = saaSDashboard.getMyBalancePage();
    melakaCatalogPromotionBuyerPage = saaSDashboard.getMelakaCatalogPromotionBuyerPage();
    accountActivationPage = saaSDashboard.getAccountActivationPage();
    businessInfoPage = saaSDashboard.getBusinessInformationPage();
    env = process.env.ENV;
});

// New Catalog Test

test('Validate salin link will be disable after user turn off toggle catalog ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' ,url:''}
    const product_1 = {product_name:'Auto voucher baju kemeja',product_variant:'Auto voucher baju kemeja', product_sku:'', product_price:'', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_variant:'TONG KUNING', product_sku:'', product_price:'', quantity:'2'};
    const shipping_provider = ['Ninja Xpress','JET Express','Sentral Cargo','SAP Express'];

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online')
    await melakaCatalogPromotionCreatePage.selectPackageHandoverOption('Drop-off');
    await melakaCatalogPromotionCreatePage.selectShippingProviderOption(shipping_provider);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    await melakaCatalogPromotionPage.clickFilter('Semua');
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

test('Create online catalog product no variant without discount ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' ,url:''}
    const store_name = 'Account B'
    const product_1 = {product_name:'Auto voucher baju kemeja', product_variant:'Auto voucher baju kemeja', product_sku:'105', product_price:'Rp 100.000', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_variant:'TONG KUNING', product_sku:'TON-Z-04594', product_price:'Rp 9.000', quantity:'2'};
    const shipping_provider = ['Ninja Xpress','JET Express','Sentral Cargo','SAP Express'];

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online')
    await melakaCatalogPromotionCreatePage.selectPackageHandoverOption('Drop-off');
    await melakaCatalogPromotionCreatePage.selectShippingProviderOption(shipping_provider);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_1, product_2);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('[This test no longer valid due to this epic PORT-177] User open the melaka catalog page with unverified user ( tags:  )', async ({page})=>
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
    //await homePage.checkFinancingBannerAndClose();
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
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
    await homePage.goToMelakaCatalogMenu()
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
    await homePage.goToMelakaCatalogMenu();
    await homePage.seeUnverifiedPopupNotification();
});

test('Validate default create melaka catalog promotion page ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Validate melaka catalog promotion create opage
    await melakaCatalogPromotionCreatePage.validateDefaultCatalogCreatePage();
});

test('Validate melaka catalog promotion page shop information and sales revenue is not empty ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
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
    await homePage.goToMelakaCatalogMenu()
    // Validate melaka promotion catalog page when phone number and bank account and sales revenue is not empty
    await melakaCatalogPromotionPage.validateDefaultCatalogPage(bank_account.bank_name, bank_account.name, bank_account.number, phone_number, gross_income, net_income, address);
});

test('Validate empty state when shop information and sales revenue is empty ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_99_USERNAME'], password:process.env[env+'_CATALOG_99_PASSWORD']}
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
    await homePage.goToMelakaCatalogMenu()
    // Validate melaka promotion catalog page when phone number and bank account and sales revenue is empty
    await melakaCatalogPromotionPage.validateDefaultCatalogPage(bank_account.bank_name, bank_account.name, bank_account.number, phone_number, gross_income, net_income, address);
});

test('Validate catalog general settings with invalid format ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_99_USERNAME'], password:process.env[env+'_CATALOG_99_PASSWORD']}
    const prefilled_value = {name:'Catalog Integration 99',phone:'857878787788'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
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

test('Validate user submit general settings with valid format and disclaimer popup create catalog ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    // Test data
    var new_user1 =  {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}
    const address = 'Jalan Juanda 44, Karang Getas';
    const shipping_method = 'Pilih Semua';
    const data = {shop_name: `Toko Katalog ${randomizer.RandomName()}`, phone_number:'86789987788', address: address, province:{query:'JAWA',value:'JAWA BARAT'}, city:{query:'BEKASI',value:'KOTA BEKASI'}, zipcode:'17111',shipping_method:shipping_method}
    const path = './utils/source-files/logo.png'
    const filename = 'logo.png'

    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerAsOnlineSeller(new_user1);
    await accountActivationPage.validateAccountActivationPage(await new_user1.email);
    await mailtrapPage.newVerifyEmail(await new_user1.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('online seller');
    await businessInfoPage.skipBusinessInfo();
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Go To Catalog Menu
    await homePage.goToMelakaCatalogMenu()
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

test('Validate user submit edit general settings with valid format ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_5_USERNAME'], password:process.env[env+'_CATALOG_5_PASSWORD']}
    const address = 'Jalan Prof. Dr. Ir. Soemantri Brojonegoro';
    const address_edited = 'Jalan Juanda 44, Karang Getas';
    const data = {shop_name: 'Toko Katalog 5', phone_number:'898499445', address: address, province:{query:'JAWA',value:'JAWA BARAT'}, city:{query:'DEPOK',value:'KOTA DEPOK'}, zipcode:'16425'}
    const data_edited = {shop_name: 'Toko Katalog X', phone_number:'86789987788', address: address_edited, province:{query:'JAWA',value:'JAWA BARAT'}, city:{query:'BEKASI',value:'KOTA BEKASI'}, zipcode:'17111'}
    const phone_info = '+628****9445';
    const phone_info_edited = '+628******7788';
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validateGeneralSettingPageTitle();
    await melakaCatalogGeneralSettingPage.validateExistingGeneralSetting(data);
    await melakaCatalogGeneralSettingPage.inputGeneralSetting(data_edited);
    await melakaCatalogGeneralSettingPage.validateSnackbarSuccesstoSubmit();
    await melakaCatalogPromotionPage.validateDefaultCatalogPage('', '', '', phone_info_edited, 'Rp -', 'Rp -', address_edited);
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validateGeneralSettingPageTitle();
    await melakaCatalogGeneralSettingPage.validateExistingGeneralSetting(data_edited);
    await melakaCatalogGeneralSettingPage.inputGeneralSetting(data);
    await melakaCatalogGeneralSettingPage.validateSnackbarSuccesstoSubmit();
    await melakaCatalogPromotionPage.validateDefaultCatalogPage('', '', '', phone_info, 'Rp -', 'Rp -', address);
});

test('Validate user submit general settings with invalid zipcode ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_4_USERNAME'], password:process.env[env+'_CATALOG_4_PASSWORD']}
    const address = 'Jalan Juanda 44, Karang Getas';
    const data = {shop_name: 'Toko Katalog 4', phone_number:'86789987788', address: address, province:{query:'JAWA',value:'JAWA BARAT'}, city:{query:'BEKASI',value:'KOTA BEKASI'}, zipcode:'99999'}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validateGeneralSettingPageTitle();
    await melakaCatalogGeneralSettingPage.inputGeneralSetting(data);
    await melakaCatalogGeneralSettingPage.validateSnackbarFailedtoSubmit();
});

test('Validate user add bank account catalog ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_99_USERNAME'], password:process.env[env+'_CATALOG_99_PASSWORD']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validateGeneralSettingPageTitle();
    await melakaCatalogGeneralSettingPage.validateBankAccountIsNotExist();
    await melakaCatalogGeneralSettingPage.clickAddBankAccount();
    await myBalancePage.validateNoBankAccount();
});

test('Validate user edit bank account catalog( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_5_USERNAME'], password:process.env[env+'_CATALOG_5_PASSWORD']}
    const bank_account = {bank_name:'Bank Central Asia (BCA)',bank_account_number:'88888888',bank_account_holder_name:'Bang Tajir'}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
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
    await homePage.goToMelakaCatalogMenu()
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
    await homePage.goToMelakaCatalogMenu()
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validatePrefilledPhoneNumber('');
    await melakaCatalogGeneralSettingPage.validateHintPhoneNumber();
});

test('Validate filter catalog based on active catalog with result ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e)', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    await melakaCatalogPromotionPage.clickFilter('Katalog Aktif');
    await melakaCatalogPromotionPage.validateAllDataIsActive();
});

test('Validate filter catalog based on inactive catalog with result ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e)', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    await melakaCatalogPromotionPage.clickFilter('Katalog Tidak Aktif');
    await melakaCatalogPromotionPage.validateAllDataIsInactive();
});

test('Validate filter catalog based on all catalog when no result( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e)', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_5_USERNAME'], password:process.env[env+'_CATALOG_5_PASSWORD']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    await melakaCatalogPromotionPage.clickFilter('Semua');
    await melakaCatalogPromotionPage.validateNoCatalogData();

});

test('Validate filter catalog based on active catalog when no result ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e)', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_5_USERNAME'], password:process.env[env+'_CATALOG_5_PASSWORD']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    await melakaCatalogPromotionPage.clickFilter('Katalog Aktif');
    await melakaCatalogPromotionPage.validateNoCatalogData();
});

test('Validate filter catalog based on inactive catalog when no result ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e)', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_5_USERNAME'], password:process.env[env+'_CATALOG_5_PASSWORD']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    await melakaCatalogPromotionPage.clickFilter('Katalog Tidak Aktif');
    await melakaCatalogPromotionPage.validateNoCatalogData();
});

test('Validate buyer see catalog product variant details and description with SKU & Stock visible ( tags: @catalog-support-r1 @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5779-duckbill-fashion-test'
    const shop_info = {store_name:'DUCKBILL FASHION STORE',catalog_name:'Duckbill Fashion Test', total_sku:'4', total_product:'2'}
    const product_variant_parent_2_1 = {product_name:'Duckbill Shoes X Adidas', product_variant:'38', product_sku:'DUC-3-32208', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_variant_parent_2_2= {product_name:'Duckbill Shoes X Adidas', product_variant:'39', product_sku:'DUC-3-23886', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_variant_parent_2_3= {product_name:'Duckbill Shoes X Adidas', product_variant:'40', product_sku:'DUC-4-17477', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_parent_1 = {product_name:'Duckbill Hoodie', product_variant:'-', product_sku:'DUC-Z-99634', product_price:'300000', quantity:'2', stock:'1000'};
    const product_parent_2 = {product_name:'Duckbill Shoes X Adidas', product_sku:'DUC-Z-73801', product_price:'range-price', min_product_price:'250000', max_product_price:'250000', quantity:'2', stock:'1000', variants:[product_variant_parent_2_1,product_variant_parent_2_2,product_variant_parent_2_3]};

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Validate product with SKU ID and Stock Displayed
    await melakaCatalogPromotionBuyerPage.validateCatalogProductList(product_parent_1, product_parent_2);
    await melakaCatalogPromotionBuyerPage.validateSKUIdIsDisplayedInProductList(product_parent_1.product_sku, product_parent_2.product_sku);
    await melakaCatalogPromotionBuyerPage.validateStockIsDisplayedInProductList(product_parent_1.stock);
    // Validate product variant with SKU ID and Stock Displayed
    await melakaCatalogPromotionBuyerPage.validateCatalogProductVariantList(product_parent_2)
    // Validate variant product description
    await melakaCatalogPromotionBuyerPage.validateProductVariantDescription(product_parent_2);
});

test('Validate buyer see catalog product non variant details and description with SKU & Stock visible ( tags: @catalog-support-r1 @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5779-duckbill-fashion-test'
    const shop_info = {store_name:'DUCKBILL FASHION STORE',catalog_name:'Duckbill Fashion Test', total_sku:'4', total_product:'2'}
    const product_variant_parent_2_1 = {product_name:'Duckbill Shoes X Adidas', product_variant:'38', product_sku:'DUC-3-32208', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_variant_parent_2_2= {product_name:'Duckbill Shoes X Adidas', product_variant:'39', product_sku:'DUC-3-23886', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_variant_parent_2_3= {product_name:'Duckbill Shoes X Adidas', product_variant:'40', product_sku:'DUC-4-17477', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_parent_1 = {product_name:'Duckbill Hoodie', product_variant:'-', product_sku:'DUC-Z-99634', product_price:'300000', quantity:'2', stock:'1000', product_desc:'Duckbill Hoodie Exclusive dengan design yang anak muda banget ...!'};
    const product_parent_2 = {product_name:'Duckbill Shoes X Adidas', product_sku:'DUC-Z-73801', product_price:'range-price', min_product_price:'250000', max_product_price:'250000', quantity:'2', stock:'1000', variants:[product_variant_parent_2_1,product_variant_parent_2_2,product_variant_parent_2_3]};

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Validate product with SKU ID and Stock Displayed
    await melakaCatalogPromotionBuyerPage.validateCatalogProductList(product_parent_1, product_parent_2);
    await melakaCatalogPromotionBuyerPage.validateSKUIdIsDisplayedInProductList(product_parent_1.product_sku, product_parent_2.product_sku);
    await melakaCatalogPromotionBuyerPage.validateStockIsDisplayedInProductList(product_parent_1.stock);
    // Validate variant product description
    await melakaCatalogPromotionBuyerPage.validateProductDescription(product_parent_1);
});

test('Validate buyer see catalog product variant details and description with SKU & Stock hidden ( tags: @catalog-support-r1 @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5783-test-hidden-sku'
    const shop_info = {store_name:'DUCKBILL FASHION STORE',catalog_name:'Test Hidden SKU', total_sku:'4', total_product:'2'}
    const product_variant_parent_2_1 = {product_name:'Duckbill Shoes X Adidas', product_variant:'38', product_sku:'DUC-3-32208', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_variant_parent_2_2= {product_name:'Duckbill Shoes X Adidas', product_variant:'39', product_sku:'DUC-3-23886', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_variant_parent_2_3= {product_name:'Duckbill Shoes X Adidas', product_variant:'40', product_sku:'DUC-4-17477', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_parent_1 = {product_name:'Duckbill Hoodie', product_variant:'-', product_sku:'DUC-Z-99634', product_price:'300000', quantity:'2', stock:'1000'};
    const product_parent_2 = {product_name:'Duckbill Shoes X Adidas', product_sku:'DUC-Z-73801', product_price:'range-price', min_product_price:'250000', max_product_price:'250000', quantity:'2', stock:'1000', variants:[product_variant_parent_2_1,product_variant_parent_2_2,product_variant_parent_2_3]};

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Validate product with SKU ID and Stock Displayed
    await melakaCatalogPromotionBuyerPage.validateCatalogProductList(product_parent_1, product_parent_2);
    await melakaCatalogPromotionBuyerPage.validateSKUIdIsNotDisplayedInProductList(product_parent_1.product_sku, product_parent_2.product_sku);
    await melakaCatalogPromotionBuyerPage.validateStockIsNotDisplayedInProductList(product_parent_1.stock);
    // Validate product variant with SKU ID and Stock Displayed
    await melakaCatalogPromotionBuyerPage.validateCatalogProductVariantList('Invisible', product_parent_2)
    // Validate variant product description
    await melakaCatalogPromotionBuyerPage.validateProductVariantDescription('Invisible', product_parent_2);
});

test('Validate buyer see catalog product non variant details and description with SKU & Stock hidden ( tags: @catalog-support-r1 @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5783-test-hidden-sku'
    const shop_info = {store_name:'DUCKBILL FASHION STORE',catalog_name:'Test Hidden SKU', total_sku:'4', total_product:'2'}
    const product_variant_parent_2_1 = {product_name:'Duckbill Shoes X Adidas', product_variant:'38', product_sku:'DUC-3-32208', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_variant_parent_2_2= {product_name:'Duckbill Shoes X Adidas', product_variant:'39', product_sku:'DUC-3-23886', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_variant_parent_2_3= {product_name:'Duckbill Shoes X Adidas', product_variant:'40', product_sku:'DUC-4-17477', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_parent_1 = {product_name:'Duckbill Hoodie', product_variant:'-', product_sku:'DUC-Z-99634', product_price:'300000', quantity:'2', stock:'1000', product_desc:'Duckbill Hoodie Exclusive dengan design yang anak muda banget ...!'};
    const product_parent_2 = {product_name:'Duckbill Shoes X Adidas', product_sku:'DUC-Z-73801', product_price:'range-price', min_product_price:'250000', max_product_price:'250000', quantity:'2', stock:'1000', variants:[product_variant_parent_2_1,product_variant_parent_2_2,product_variant_parent_2_3]};

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Validate product with SKU ID and Stock Displayed
    await melakaCatalogPromotionBuyerPage.validateCatalogProductList(product_parent_1, product_parent_2);
    await melakaCatalogPromotionBuyerPage.validateSKUIdIsNotDisplayedInProductList(product_parent_1.product_sku, product_parent_2.product_sku);
    await melakaCatalogPromotionBuyerPage.validateStockIsNotDisplayedInProductList(product_parent_1.stock);
    // Validate variant product description
    await melakaCatalogPromotionBuyerPage.validateProductDescription('Invisible', product_parent_1);
});

test('Validate add item button catalog product variant and non variant ( tags: @catalog-support-r1 )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5779-duckbill-fashion-test'
    const shop_info = {store_name:'DUCKBILL FASHION STORE',catalog_name:'Duckbill Fashion Test', total_sku:'4', total_product:'2'}
    const product_variant_parent_2_1 = {product_name:'Duckbill Shoes X Adidas', product_variant:'38', product_sku:'DUC-3-32208', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_variant_parent_2_2= {product_name:'Duckbill Shoes X Adidas', product_variant:'39', product_sku:'DUC-3-23886', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_variant_parent_2_3= {product_name:'Duckbill Shoes X Adidas', product_variant:'40', product_sku:'DUC-4-17477', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_parent_1 = {product_name:'Duckbill Hoodie', product_variant:'-', product_sku:'DUC-Z-99634', product_price:'300000', quantity:'2', stock:'1000', product_desc:'Duckbill Hoodie Exclusive dengan design yang anak muda banget ...!'};
    const product_parent_2 = {product_name:'Duckbill Shoes X Adidas', product_sku:'DUC-Z-73801', product_price:'range-price', min_product_price:'250000', max_product_price:'250000', quantity:'2', stock:'1000', variants:[product_variant_parent_2_1,product_variant_parent_2_2,product_variant_parent_2_3]};
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithNoVariant(product_parent_1);
    // Input Quantity
    await melakaCatalogPromotionBuyerPage.InputQuantityProductWithNoVariant(product_parent_1);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_variant_parent_2_1, product_variant_parent_2_2, product_variant_parent_2_3);
    // Input Quantity
    await melakaCatalogPromotionBuyerPage.InputQuantityProductWithVariant(product_variant_parent_2_1, product_variant_parent_2_2, product_variant_parent_2_3);
});

test('Validate access proctected catalog with valid access code ( tags: @catalog-support-r1 @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5796-protected-catalog'
    const shop_info = {store_name:'DUCKBILL FASHION STORE',catalog_name:'Protected Catalog', total_sku:'4', total_product:'2'}
    const product_variant_parent_2_1 = {product_name:'Duckbill Shoes X Adidas', product_variant:'38', product_sku:'DUC-3-32208', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_variant_parent_2_2= {product_name:'Duckbill Shoes X Adidas', product_variant:'39', product_sku:'DUC-3-23886', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_variant_parent_2_3= {product_name:'Duckbill Shoes X Adidas', product_variant:'40', product_sku:'DUC-4-17477', product_price:'250000', quantity:'2', stock:'1000', product_desc:'Collaboration with Adidas edition'};
    const product_parent_1 = {product_name:'Duckbill Hoodie', product_variant:'-', product_sku:'DUC-Z-99634', product_price:'300000', quantity:'2', stock:'1000', product_desc:'Duckbill Hoodie Exclusive dengan design yang anak muda banget ...!'};
    const product_parent_2 = {product_name:'Duckbill Shoes X Adidas', product_sku:'DUC-Z-73801', product_price:'range-price', min_product_price:'250000', max_product_price:'250000', quantity:'2', stock:'1000', variants:[product_variant_parent_2_1,product_variant_parent_2_2,product_variant_parent_2_3]};
    const access_code = 'CatalogTesting123!'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_url);
    // Validate access code
    await melakaCatalogPromotionBuyerPage.validateExclusiveCatalog();
    await melakaCatalogPromotionBuyerPage.openExclusiveCatalogWithAccessCode(access_code);
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    // Validate product with SKU ID and Stock Displayed
    await melakaCatalogPromotionBuyerPage.validateCatalogProductList(product_parent_1, product_parent_2);
    await melakaCatalogPromotionBuyerPage.validateSKUIdIsDisplayedInProductList(product_parent_1.product_sku, product_parent_2.product_sku);
    await melakaCatalogPromotionBuyerPage.validateStockIsDisplayedInProductList(product_parent_1.stock);
    // Validate product variant with SKU ID and Stock Displayed
    await melakaCatalogPromotionBuyerPage.validateCatalogProductVariantList(product_parent_2)
});

test('Validate access proctected catalog with invalid access code ( tags: @catalog-support-r1 @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5796-protected-catalog'
    const access_code = 'Catalog123!'
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url);
    // Validate access code
    await melakaCatalogPromotionBuyerPage.validateExclusiveCatalog();
    await melakaCatalogPromotionBuyerPage.openExclusiveCatalogWithAccessCode(access_code);
    await melakaCatalogPromotionBuyerPage.validateFailedToAccessCatalog();
});

test('Salesperson that not belong to their parent account, login into the catalog buyer page (tags: @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-single @melaka-catalog-brand-single-nigtly)', async({page})=>{
    const catalog_url = 'https://c.market.staging.melaka.io/3306-auto-catalog-discount-pecentage'
    const anotherSales = {email:'salesperson_shop1@sdet.com', password: 'Testingdev123!'}
    /// Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('general')
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(anotherSales.email, anotherSales.password, catalog_url);
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('hidden')
})

test('Salesperson that belong to their parent account, login into the catalog buyer page (tags: @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly)', async({page})=>{
    const catalog_url = 'https://c.market.staging.melaka.io/6149-piutang-catalog'
    const sales = {email:'new_email@sdet.com', password: 'Testingdev123!'}
    const update_email = {email:'old_email@sdet.com'}

    test.slow()
    /// Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('general')
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url);
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('show')
    // Goto Login Page -> Change Email -> Login with new email -> logout
    await loginPage.goToLoginPage();
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.newSuccessUpdateEmail(update_email);
    await accountActivationPage.validateAccountActivationPage(update_email.email);
    await homePage.clickKeluarMenu();
    await mailtrapPage.verifyEmail(update_email.email);
    await loginPage.goToLoginPage();
    await loginPage.loginSaasDashboardUsingOldEmailAndOldPassword(sales);
    /// Open catalog buyer page -> Login with salesperson that belong their parent account (after change email)
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginSaasDashboardUsingOldEmailAndOldPassword(sales);
    await loginPage.loginViaCatalogBuyerPage(update_email.email, sales.password, catalog_url);
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('show')
    // reset password
    await loginPage.goToLoginPage();
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.newSuccessUpdateEmail(sales);
    await accountActivationPage.validateAccountActivationPage(sales.email);
    await homePage.clickKeluarMenu();
    await mailtrapPage.verifyEmailWithoutLogin(sales.email);
})

test('Parent Account login into the catalog buyer page (tags: @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-single @melaka-catalog-brand-single-nigtly)', async({page})=>{
    const catalog_url = 'https://c.market.staging.melaka.io/3306-auto-catalog-discount-pecentage'
    const parentAccount = {email:process.env[env+'_SHOPMONITORING_3_EMAIL'], password:process.env[env+'_SHOPMONITORING_3_PASSWORD'], name: 'Shop Monitoring Dummy 2'}
    const anotherParentAccount = {email:process.env[env+'_SHOPMONITORING_1_EMAIL'], password:process.env[env+'_SHOPMONITORING_1_PASSWORD'], name: 'Shop Monitoring Dummy 1'}
    /// Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('general')
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(anotherParentAccount.email, anotherParentAccount.password, catalog_url);
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('hidden')
    await loginPage.goToLoginPage();
    await homePage.clickKeluarMenu();
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('general')
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(parentAccount.email, parentAccount.password, catalog_url);
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('hidden')
})

test('Seller can edit existing catalog on melaka catalog page ( tags: @e2e-catalog-promotion-create-dekstop-staging-serial @catalog-support-r3-passed)', async ({page})=>
{

    const account = {email:process.env[env+'_SHOPMONITORING_3_EMAIL'], password:process.env[env+'_SHOPMONITORING_3_PASSWORD']}
    const catalog = {name: 'Catalog Active Section (Automation)'}
    const catalog_prefill = {name: catalog.name}
    const catalog2 = {name: 'Catalog Inactive Section (Automation)'}
    const catalog2_prefill = {name: catalog2.name}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMelakaCatalogMenu()
    // katalog aktif section
    await melakaCatalogPromotionPage.clickFilter('Katalog Aktif');
    await melakaCatalogPromotionPage.clickSpesificMoreButton(catalog.name);
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // await melakaCatalogPromotionCreatePage.validateEditCatalogPage(); // Defect (Breadcrumb not shown [Defect SANS-576] )
    await melakaCatalogPromotionCreatePage.validateSimpanButtonIs('Disabled');
    await melakaCatalogPromotionCreatePage.validateKembaliEnabled();
    await melakaCatalogPromotionCreatePage.validateDataPrefill(catalog_prefill, 'Disabled');
    await melakaCatalogPromotionCreatePage.validateAllToggleDisabled();
    await melakaCatalogPromotionCreatePage.clickBackButtonFromCreateCatalogPage();
    await melakaCatalogPromotionPage.validateOnMelakaCatalogPromotionPage();
    // katalog tidak aktif section
    await melakaCatalogPromotionPage.clickFilter('Katalog Tidak Aktif');
    await melakaCatalogPromotionPage.clickSpesificMoreButton(catalog2.name);
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    await melakaCatalogPromotionCreatePage.validateSimpanButtonIs('Disabled');
    await melakaCatalogPromotionCreatePage.validateKembaliEnabled();
    await melakaCatalogPromotionCreatePage.validateDataPrefill(catalog2_prefill, 'Disabled');
    await melakaCatalogPromotionCreatePage.validateAllToggleDisabled();
    await melakaCatalogPromotionCreatePage.clickBackButtonFromCreateCatalogPage(); // Change into below steps if already fixed the defect
    // await melakaCatalogPromotionPage.goToMelakaPromotionPageByBreadcrumb(); // Defect (Breadcrumb not shown [Defect SANS-576] )
    await melakaCatalogPromotionPage.validateOnMelakaCatalogPromotionPage();
});

test('Seller can duplicate existing catalog on melaka catalog page ( tags: @e2e-catalog-promotion-create-dekstop-staging-serial @catalog-support-r3-passed)', async ({page})=>
{
    // unfinish develop on duplicate feature
    test.slow()
    const account = {email:process.env[env+'_SHOPMONITORING_3_EMAIL'], password:process.env[env+'_SHOPMONITORING_3_PASSWORD']}
    const catalog = {name: 'Catalog Name 40 Char Active (Automation)'}
    const random_max_name = await randomizer.RandomCatalogName()
    const catalog_prefill = {name: catalog.name, name_max: `${random_max_name} automation exceed name testing`, name_max_expected:`${random_max_name} automation exceed name te`}
    const catalog_duplicate_active = {name: 'Duplikat dari Catalog Name 40 Char Activ'}
    const catalog2 = {name: 'Catalog Name is 40 Inactive (Automation)'}
    const catalog2_prefill = {name: catalog2.name, new_name: await randomizer.RandomCatalogName()}
    const catalog_duplicate_inactive = {name: 'Duplikat dari Catalog Name is 40 Inactiv'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMelakaCatalogMenu()
    // katalog aktif section -> duplicate -> cancel duplicate in duplicate pop up
    await melakaCatalogPromotionPage.clickFilter('Katalog Aktif');
    await melakaCatalogPromotionPage.clickSpesificMoreButton(catalog.name);
    await melakaCatalogPromotionPage.clickDuplicateCatalogButton();
    await melakaCatalogPromotionPage.validateDuplicateConfirmationPopup();
    await melakaCatalogPromotionPage.clickCancelDuplicateConfirmationPopup();
    // katalog aktif section -> duplicate -> OK for duplicate in duplicate pop up
    await melakaCatalogPromotionPage.clickFilter('Katalog Aktif');
    await melakaCatalogPromotionPage.clickSpesificMoreButton(catalog.name);
    await melakaCatalogPromotionPage.clickDuplicateCatalogButton();
    await melakaCatalogPromotionPage.validateDuplicateConfirmationPopup();
    await melakaCatalogPromotionPage.clickConfirmDuplicateConfirmationPopup();
    await melakaCatalogPromotionCreatePage.validateSimpanButtonIs('Enabled');
    await melakaCatalogPromotionCreatePage.validateKembaliEnabled();
    // data prefill -> input max name -> name auto fit (50 char) -> save catalogue -> validate catalogue exist -> delete
    await melakaCatalogPromotionCreatePage.validateDataPrefill(catalog_duplicate_active, 'Enabled');
    await melakaCatalogPromotionCreatePage.validateMinAndMaxCatalogNameChar(catalog_prefill.name_max, catalog_prefill.name_max_expected);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogExist(catalog_prefill.name_max_expected);
    await melakaCatalogPromotionPage.clickSpesificMoreButton(catalog_prefill.name_max_expected);
    await melakaCatalogPromotionPage.clickDeleteCatalogButton();
    // katalog tidak aktif section -> input duplicate name -> input unique name -> save & validate catalogue exist -> delete
    await melakaCatalogPromotionPage.clickFilter('Katalog Tidak Aktif');
    await melakaCatalogPromotionPage.clickSpesificMoreButton(catalog2.name);
    await melakaCatalogPromotionPage.clickDuplicateCatalogButton();
    await melakaCatalogPromotionPage.validateDuplicateConfirmationPopup();
    await melakaCatalogPromotionPage.clickConfirmDuplicateConfirmationPopup();
    await melakaCatalogPromotionCreatePage.validateSimpanButtonIs('Enabled');
    await melakaCatalogPromotionCreatePage.validateKembaliEnabled();
    await melakaCatalogPromotionCreatePage.validateDataPrefill(catalog_duplicate_inactive, 'Enabled');
    await melakaCatalogPromotionCreatePage.inputCatalogName(catalog2_prefill.name);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionCreatePage.validateErrorNameExist();
    await melakaCatalogPromotionCreatePage.inputCatalogName(catalog2_prefill.new_name);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogExist(catalog2_prefill.new_name);
    await melakaCatalogPromotionPage.clickSpesificMoreButton(catalog2_prefill.new_name);
    await melakaCatalogPromotionPage.clickDeleteCatalogButton();
});

test('seller create new catalog with the same name with an existing catalog on Catalog Creation Page ( tags: @catalog-support-r3-passed )', async ({page})=>
{
    const account = {email:process.env[env+'_SHOPMONITORING_3_EMAIL'], password:process.env[env+'_SHOPMONITORING_3_PASSWORD']}
    const catalog_data = {catalog_name: 'Automation Catalog Manual Payment', total_sku:'2' ,url:''}

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMelakaCatalogMenu()
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom')
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.clickChooseAllProduct();
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionCreatePage.validateErrorNameExist();
});

test('Seller edit existing catalog to add product on catalog creation page ( tags: @catalog-support-r3-passed )', async ({page})=>
{
    const account = {email:process.env[env+'_SHOPMONITORING_3_EMAIL'], password:process.env[env+'_SHOPMONITORING_3_PASSWORD']}
    const catalog = {name: 'Catalog Khusus Edit (Automation)', total_sku: '3', new_total_sku: '5',}
    const product_A = {kode_sku: 'BAJ-Z-81066', product_name: 'Baju Single (Automation)'}
    const product_B = {kode_sku: 'PLA-Z-12350', product_name: 'Placeholder Mainan (Automation)'}
    const product_C = {kode_sku: 'STI-Z-47230', product_name: 'Sticker Warna'}
    const product_D = {kode_sku: 'STI-Z-16835', product_name: 'Sticker Warna 2'}
    const product_E = {kode_sku: 'STI-Z-53170', product_name: 'Sticker Warna 3'}
    const product_F = {kode_sku: 'TES-Z-15898', product_name: 'Testing Automation 1'}
    // product_A.product_name = product_A.product_name + ' - ' + product_A.product_name
    // product_B.product_name = product_B.product_name + ' - ' + product_B.product_name
    // product_C.product_name = product_C.product_name + ' - ' + product_C.product_name
    // product_D.product_name = product_D.product_name + ' - ' + product_D.product_name
    // product_E.product_name = product_E.product_name + ' - ' + product_E.product_name
    // product_F.product_name = product_F.product_name + ' - ' + product_F.product_name

    test.slow()
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMelakaCatalogMenu()
    await melakaCatalogPromotionPage.clickFilter('Katalog Aktif');
    await melakaCatalogPromotionPage.clickSpesificMoreButton(catalog.name);
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    await melakaCatalogPromotionCreatePage.assertSkuSelected(catalog.total_sku);
    await melakaCatalogPromotionCreatePage.deleteProductList(product_A.kode_sku);
    await melakaCatalogPromotionCreatePage.validateProductIsDeleted(product_A.kode_sku);
    await melakaCatalogPromotionCreatePage.addProductbySKU(product_D);
    await melakaCatalogPromotionCreatePage.validateProductOnList(product_D.kode_sku);
    await melakaCatalogPromotionCreatePage.undoChooseAllProduct();
    await melakaCatalogPromotionCreatePage.addProductbySKU(product_E);
    await melakaCatalogPromotionCreatePage.validateProductOnList(product_E.kode_sku);
    await melakaCatalogPromotionCreatePage.deleteProductList(product_E.kode_sku);
    await melakaCatalogPromotionCreatePage.validateProductIsDeleted(product_E.kode_sku);
    await melakaCatalogPromotionCreatePage.addProductbySKU(product_F, product_A);
    await melakaCatalogPromotionCreatePage.validateProductOnList(product_F.kode_sku);
    await melakaCatalogPromotionCreatePage.validateProductOnList(product_A.kode_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    // await melakaCatalogPromotionCreatePage.validateSaveConfirmationPopup(); // Defect (Still not create save confirmation popup SANS-656)
    // await melakaCatalogPromotionCreatePage.cancelSaveProduct(); // Defect (Still not create save confirmation popup SANS-656)
    // await melakaCatalogPromotionCreatePage.clickSaveCatalogButton(); // Defect (Still not create save confirmation popup SANS-656)
    // await melakaCatalogPromotionCreatePage.confirmSaveProduct(); // Defect (Still not create save confirmation popup SANS-656)
    // green snackbar
    await melakaCatalogPromotionPage.validateTotalSKUAdjust(catalog.name,catalog.new_total_sku);
    // balikin lagi ke awal
    await melakaCatalogPromotionPage.clickSpesificMoreButton(catalog.name);
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    await melakaCatalogPromotionCreatePage.deleteProductList(product_F.kode_sku);
    await melakaCatalogPromotionCreatePage.validateProductIsDeleted(product_F.kode_sku);
    await melakaCatalogPromotionCreatePage.deleteProductList(product_D.kode_sku);
    await melakaCatalogPromotionCreatePage.validateProductIsDeleted(product_D.kode_sku);
    await melakaCatalogPromotionCreatePage.validateProductOnList(product_A.kode_sku);
    await melakaCatalogPromotionCreatePage.validateProductOnList(product_B.kode_sku);
    await melakaCatalogPromotionCreatePage.validateProductOnList(product_C.kode_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    // await melakaCatalogPromotionCreatePage.confirmSaveProduct(); // Defect (Still not create save confirmation popup SANS-656)
    await melakaCatalogPromotionPage.validateTotalSKUAdjust(catalog.name,catalog.total_sku);
});

test('[Defect SANS-658] Seller edit existing catalog by multiple action on catalog creation pag ( tags: @catalog-support-r3-defect )', async ({page})=>
{
    const account = {email:process.env[env+'_SHOPMONITORING_3_EMAIL'], password:process.env[env+'_SHOPMONITORING_3_PASSWORD']}
    const catalog = {name: 'Catalog Multiaction (Automation)', total_sku: '3', first_sku: '1',}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMelakaCatalogMenu()
    await melakaCatalogPromotionPage.clickFilter('Katalog Aktif');
    await melakaCatalogPromotionPage.clickSpesificMoreButton(catalog.name);
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    await melakaCatalogPromotionCreatePage.assertSkuSelected(catalog.total_sku);
    await melakaCatalogPromotionCreatePage.clickCheckboxEditOrDuplicate();
    await melakaCatalogPromotionCreatePage.validateMultiaction();
    await melakaCatalogPromotionCreatePage.validateChosenProduct(catalog.first_sku,catalog.total_sku);
    await melakaCatalogPromotionCreatePage.clickPilihSemuaMultiaction();
    await melakaCatalogPromotionCreatePage.validateChosenProduct(catalog.total_sku,catalog.total_sku);
    await melakaCatalogPromotionCreatePage.clickResetMultiaction();
    await melakaCatalogPromotionCreatePage.validateMultiactionHidden();
    await melakaCatalogPromotionCreatePage.clickCheckboxEditOrDuplicate();
    await melakaCatalogPromotionCreatePage.clickPilihSemuaMultiaction();
    await melakaCatalogPromotionCreatePage.validateChosenProduct(catalog.total_sku,catalog.total_sku);
    await melakaCatalogPromotionCreatePage.clickDeleteMultiaction();
    await melakaCatalogPromotionCreatePage.validateProductSKUEmpty(); // Defect  (Simpan button still enabled)
    await melakaCatalogPromotionCreatePage.clickBackButtonFromCreateCatalogPage();
});