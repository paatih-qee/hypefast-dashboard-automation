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

test('Validate default create melaka catalog promotion page ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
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

test('Validate melaka catalog promotion page when phone number and bank account and sales revenue is not empty ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const bank_account = {bank_name:'Bank BRI', name:'Ad* ****wo',number:'******4455'};
    const phone_number = '+628******6754';
    const sales_revenue = 'Rp 855.000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Validate melaka promotion catalog page when phone number and bank account and sales revenue is not empty
    await melakaCatalogPromotionPage.validateDefaultCatalogPage(bank_account.bank_name, bank_account.name, bank_account.number, phone_number, sales_revenue);
});

test('Validate empty state when phone number and bank account and sales revenue is empty ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG3'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG3']}
    const bank_account = {bank_name:'Belum tersedia', name:'-',number:'-'};
    const phone_number = 'Belum tersedia';
    const gross_income = 'Rp -';
    const net_income = 'Rp -';

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Validate melaka promotion catalog page when phone number and bank account and sales revenue is empty
    await melakaCatalogPromotionPage.validateDefaultCatalogPage(bank_account.bank_name, bank_account.name, bank_account.number, phone_number, gross_income, net_income);
});

test('Validate empty state when bank account is empty and phone number is not empty ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG4'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG4']}
    const bank_account = {bank_name:'Belum tersedia', name:'-',number:'-'};
    const phone_number = '+628******7226';

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Validate melaka promotion catalog page when phone number is not empty and bank account is empty
    await melakaCatalogPromotionPage.validateBankAccount(bank_account.bank_name, bank_account.name, bank_account.number);
    await melakaCatalogPromotionPage.validatePhoneNumber(phone_number);
});

test('Validate empty state when phone number is empty and account number is not empty ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG5'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG5']}
    const bank_account = {bank_name:'Bank BCA', name:'An** ****na',number:'****2666'};
    const phone_number = 'Belum tersedia';

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Validate melaka promotion catalog page when bank account is not empty and phone number is empty
    await melakaCatalogPromotionPage.validateBankAccount(bank_account.bank_name, bank_account.name, bank_account.number);
    await melakaCatalogPromotionPage.validatePhoneNumber(phone_number);
});

test('Validate when bank acount name and bank account number less than 5 character ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const old_bank_account_data = {bank_name:'Bank BCA', name:'Joana Surya',number:'081660987'};
    const old_bank_account_view = {bank_name:'Bank BCA', name:'Jo*** ***ya',number:'******0987'};
    const new_bank_account_data = {bank_name:'Bank BCA', name:'Andi',number:'1234'};
    const new_bank_account_view = {bank_name:'Bank BCA', name:'****',number:'****'};
    const phone_number = '081281337228';

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Update bank account with 4 character for bank account holder name & bank account number
    await melakaCatalogPromotionPage.updateBankAccountAndPhoneNumber(new_bank_account_data.bank_name, new_bank_account_data.name, new_bank_account_data.number, phone_number);
    // Validate when bank acount name and bank account number less than 5 character
    await melakaCatalogPromotionPage.validateBankAccount(new_bank_account_view.bank_name, new_bank_account_view.name, new_bank_account_view.number);
    // Update bank account holder name & bank account number using old data
    await melakaCatalogPromotionPage.updateBankAccountAndPhoneNumber(old_bank_account_data.bank_name, old_bank_account_data.name, old_bank_account_data.number, phone_number);
    // Validate phone number and bank account using old data
    await melakaCatalogPromotionPage.validateBankAccount(old_bank_account_data.bank_name, old_bank_account_data.name, old_bank_account_data.number);
});

test('Validate empty state on catalog list ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG3'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG3']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Validate empty state catalog list
    await melakaCatalogPromotionPage.validateEmptyStateOnCatalogList();
});

test('Validate salin link will be disable after user update phone number become empty ( tags: @melaka-catalog )', async ({page})=>
// This test not longer valid due to improvment, currently user can not fill empty phone number
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const phone_number = {old_phone_number:'+6281281337228', new_phone_number:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Validate salin link are enable
    await melakaCatalogPromotionPage.assertAllSalinkLinkIsEnableOrDisable('Enable');
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Update phone number
    await editProfilePage.updatePhoneNumber(phone_number.new_phone_number);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogPromotionMenu();
    // Validate salin link are disable
    await melakaCatalogPromotionPage.assertAllSalinkLinkIsEnableOrDisable('Disable');
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Update phone number
    await editProfilePage.updatePhoneNumber(phone_number.old_phone_number);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogPromotionMenu();
    // Validate salin link are enable
    await melakaCatalogPromotionPage.assertAllSalinkLinkIsEnableOrDisable('Enable');
});

test('Validate salin link will be disable after user turn off toggle catalog ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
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
});

test('Validate default all mandatory data field is already filled when there is data that has been stored before ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG6'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG6']}
    const bank_account_data = {bank_name:'Bank BCA', bank_account_holder_name:'Andi Sujana', bank_account_number:'1234567890'}
    const phone_number = '+6281281337228'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click icon setting phone number and bank account from catalog promotion page
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    // Validate default all mandatory data field is already filled when there is data that has been stored before
    await melakaCatalogPromotionPage.validateDataPhoneNumberAndBankAccount(await bank_account_data.bank_name, await bank_account_data.bank_account_holder_name, await bank_account_data.bank_account_number, phone_number);
});

test('Validate save button on setting phone number and bank account popup is disable when one of or all mandatory data not filled yet ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG6'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG6']}
    const bank_account_data = {bank_name:'Bank BCA', bank_account_holder_name:'Andi Sujana', bank_account_number:'1234567890'}
    const phone_number = '+6281281337228'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click icon setting phone number and bank account from catalog promotion page
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    // Validate default all mandatory data field is already filled when there is data that has been stored before
    await melakaCatalogPromotionPage.validateDataPhoneNumberAndBankAccount(await bank_account_data.bank_name, await bank_account_data.bank_account_holder_name, await bank_account_data.bank_account_number, phone_number);
    // Validate save button is disable when bank account holder name is empty
    await melakaCatalogPromotionPage.validateSavebuttonIsDisableWhenBankAccountHolderNameIsEmpty(await bank_account_data.bank_account_holder_name);
    // Validate save button is disable when bank account number is empty
    await melakaCatalogPromotionPage.validateSavebuttonIsDisableWhenAccountBankNumberIsEmpty(await bank_account_data.bank_account_number);
    // Validate save button is disable when bank account number is empty
    await melakaCatalogPromotionPage.validateSavebuttonIsDisableWhenPhoneNumberIsEmpty(phone_number);
});

test('Validate minimum length account bank number is 5 ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG6'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG6']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click icon setting phone number and bank account from catalog promotion page
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    // Validate minimum character for account bank number is 5
    await melakaCatalogPromotionPage.validateMinCharAccountBankNumber();
});

test('Validate minimum length phone number is 10 ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG6'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG6']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click icon setting phone number and bank account from catalog promotion page
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    // Validate minimum character for account bank number is 10
    await melakaCatalogPromotionPage.validateMinCharPhoneNumber();
});

test('Validate new user can add bank account and phone number from empty to success added and validate on catalog list ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    // Test data
    var new_user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:'+6281281765480', password:randomizer.RandomPassword()}
    const bank_account_data = {bank_name:'Bank BCA', bank_account_holder_name:'Andi Sujana', bank_account_number:'1234567890', revenue:'Rp -'}
    const bank_account_data_expected = {bank_name:'Bank BCA', bank_account_holder_name:'An** ****na', bank_account_number:'******7890', phone_number:'+628******5480', gross_income:'Rp -', net_income:'Rp -'}

    test.slow();
    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user);
    // Verify email on mailtrap
    await mailtrapPage.verifyEmail(await new_user.email);
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click icon setting phone number and bank account from catalog promotion page
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    // Validate new user can add bank account and phone number from empty to success added
    await melakaCatalogPromotionPage.inputAllMandatoryDataBankAccountAndPhoneNumber(await bank_account_data.bank_name, await bank_account_data.bank_account_holder_name, await bank_account_data.bank_account_number, await new_user.phone);
    // validate on catalog list
    await melakaCatalogPromotionPage.validateDefaultCatalogPage(await bank_account_data_expected.bank_name, await bank_account_data_expected.bank_account_holder_name, await bank_account_data_expected.bank_account_number, await bank_account_data_expected.phone_number, await bank_account_data_expected.gross_income, await bank_account_data_expected.net_income);
});

test('Validate user can add phone number from catalog list page and validate on edit profile ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    // Test data
    var new_user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:'', password:randomizer.RandomPassword()}
    const bank_account_data = {bank_name:'Bank BCA', bank_account_holder_name:'Andi Sujana', bank_account_number:'1234567890', phone_number:'+6281281765480', gross_income:'Rp -', net_income:'Rp -'}
    const bank_account_data_expected = {bank_name:'Bank BCA', bank_account_holder_name:'An** ****na', bank_account_number:'******7890', phone_number:'+628******5480', gross_income:'Rp -', net_income:'Rp -'}

    test.slow();
    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user);
    // Verify email on mailtrap
    await mailtrapPage.verifyEmail(await new_user.email);
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click icon setting phone number and bank account from catalog promotion page
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    // Validate new user can add bank account and phone number from empty to success added
    await melakaCatalogPromotionPage.inputAllMandatoryDataBankAccountAndPhoneNumber(await bank_account_data.bank_name, await bank_account_data.bank_account_holder_name, await bank_account_data.bank_account_number, await bank_account_data.phone_number);
    // validate on catalog list
    await melakaCatalogPromotionPage.validateDefaultCatalogPage(await bank_account_data_expected.bank_name, await bank_account_data_expected.bank_account_holder_name, await bank_account_data_expected.bank_account_number, await bank_account_data_expected.phone_number, await bank_account_data_expected.gross_income, await bank_account_data_expected.net_income);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Validate phone number on edit profile that already add from catalog page
    await editProfilePage.verifyPhoneNumber(await bank_account_data.phone_number);
});

test('Validate user can update all mandatory data ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG7'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG7']}
    const old_bank_account_data = {bank_name:'Bank BCA', bank_account_holder_name:'Irwan Julana', bank_account_number:'1234567890', phone_number :'+6281281337220'}
    const old_bank_account_data_expected = {bank_name:'Bank BCA', bank_account_holder_name:'Ir*** ****na', bank_account_number:'******7890', phone_number :'+628******7220', gross_income:'Rp -', net_income:'Rp -'}
    const new_bank_account_data = {bank_name:'Bank BRI', bank_account_holder_name:'Ihsan Amanah', bank_account_number:'2234567891', phone_number :'+6281281337228'}
    const new_bank_account_data_expected = {bank_name:'Bank BRI', bank_account_holder_name:'Ih*** ****ah', bank_account_number:'******7891', phone_number :'+628******7228', gross_income:'Rp -', net_income:'Rp -'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click icon setting phone number and bank account from catalog promotion page
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    // Validate new user can update all mandatory with new data
    await melakaCatalogPromotionPage.inputAllMandatoryDataBankAccountAndPhoneNumber(await new_bank_account_data.bank_name, await new_bank_account_data.bank_account_holder_name, await new_bank_account_data.bank_account_number, await new_bank_account_data.phone_number);
    // validate new data on catalog list
    await melakaCatalogPromotionPage.validateDefaultCatalogPage(await new_bank_account_data_expected.bank_name, await new_bank_account_data_expected.bank_account_holder_name, await new_bank_account_data_expected.bank_account_number, await new_bank_account_data_expected.phone_number, await new_bank_account_data_expected.gross_income, await new_bank_account_data_expected.net_income);
    // Click icon setting phone number and bank account from catalog promotion page
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    // Validate new user can update all mandatory with old data
    await melakaCatalogPromotionPage.inputAllMandatoryDataBankAccountAndPhoneNumber(await old_bank_account_data.bank_name, await old_bank_account_data.bank_account_holder_name, await old_bank_account_data.bank_account_number, await old_bank_account_data.phone_number);
    // validate old data on catalog list
    await melakaCatalogPromotionPage.validateDefaultCatalogPage(await old_bank_account_data_expected.bank_name, await old_bank_account_data_expected.bank_account_holder_name, await old_bank_account_data_expected.bank_account_number, await old_bank_account_data_expected.phone_number, await new_bank_account_data_expected.gross_income, await new_bank_account_data_expected.net_income);
});

test('Create catalog product no variant without discount ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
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

test('User open the melaka catalog page with unverified user ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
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
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    await melakaCatalogPromotionPage.validatePopupDisclaimerAndDismissThePopup();
    // Validate melaka catalog promotion create opage
    await melakaCatalogPromotionCreatePage.validateDefaultCatalogCreatePage();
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
    // Unverified user hit direct catalog melaka page url
    await homePage.hitCatalogMelakaPageUrl();
    await homePage.seeUnverifiedPopupNotification();
    // Unverified user hit direct create catalog melaka page url
    await homePage.hitCreateCatalogMelakaPageUrl();
    await homePage.seeUnverifiedPopupNotification();
});

// New Test Cases

test('Validate user submit general settings with valid format (  tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const address = {province:'',city:'',zipcode:'',address_details:''}
    const phone_number = '87641990000';
    const shipping_method = ['JNE','JNT','SAP','SiCepat']
    const settings = {}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validateBankAccountIsExist();
    await melakaCatalogGeneralSettingPage.validateStoreNameIsExist();
    await melakaCatalogGeneralSettingPage.inputValidPhoneNumber(phone_number);
    await melakaCatalogGeneralSettingPage.inputValidAddress(address);
    await melakaCatalogGeneralSettingPage.inputValidSelectMultipleShippingMethod(shipping_method);
    await melakaCatalogGeneralSettingPage.clickSimpanPengaturanButton();
    await melakaCatalogGeneralSettingPage.validateSuccessSubmitSetting();
    await melakaCatalogPromotionPage.validateGeneralSettings(settings)
});

test('Validate user submit edit general settings with valid format (  tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const address = {province:'',city:'',zipcode:'',address_details:''}
    const phone_number = '87641990000';
    const shipping_method = ['JNE','JNT','SAP','SiCepat']
    const settings = {}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validateBankAccountIsExist();
    await melakaCatalogGeneralSettingPage.validateStoreNameIsExist();
    await melakaCatalogGeneralSettingPage.inputValidPhoneNumber(phone_number);
    await melakaCatalogGeneralSettingPage.inputValidAddress(address);
    await melakaCatalogGeneralSettingPage.inputValidSelectMultipleShippingMethod(shipping_method);
    await melakaCatalogGeneralSettingPage.clickSimpanPengaturanButton();
    await melakaCatalogGeneralSettingPage.validateSuccessSubmitSetting();
    await melakaCatalogPromotionPage.validateGeneralSettings(settings)
});

test('Validate user submit general settings with invalid zipcode (  tags:  )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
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
    await melakaCatalogGeneralSettingPage.validateBankAccountIsExist();
    await melakaCatalogGeneralSettingPage.validateStoreNameIsExist();
    await melakaCatalogGeneralSettingPage.inputValidPhoneNumber(phone_number);
    await melakaCatalogGeneralSettingPage.inputInvalidAddressZipcode();
    await melakaCatalogGeneralSettingPage.inputValidSelectMultipleShippingMethod(shipping_method);
    await melakaCatalogGeneralSettingPage.clickSimpanPengaturanButton();
    await melakaCatalogGeneralSettingPage.validateFailedToSubmitSetting();
});

test('Validate user add bank account catalog ( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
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
    await melakaCatalogGeneralSettingPage.validateBankAccountIsNotExist();
    await melakaCatalogGeneralSettingPage.clickAddBankAccount();
    await myBalancePage.validateNoBankAccount();
});

test('Validate user edit bank account catalog( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const bank_account = {}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.validateBankAccountIsExist();
    await melakaCatalogGeneralSettingPage.clickEditBankAccount();
    await myBalancePage.validateConfirmedBankAccount(bank_account)
});

test('Validate general settings prefilled (shop name, phone number, bank account) field ( tags: )', async ({page})=>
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

test('Validate general settings with NO phone number preffiled field ( tags: )', async ({page})=>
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

test('Validate general settings logos with invalid file size( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.uploadInvalidFilesizeLogo();
});

test('Validate general settings logos with invalid file format( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    //  open catalog general setting
    await melakaCatalogPromotionPage.clickIconSettingPhoneNumberAndBankAccount();
    await melakaCatalogGeneralSettingPage.uploadInvalidFileFormatLogo();
});

test('Validate filter catalog based on active inactive and all catalog( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    await melakaCatalogPromotionPage.filterCatalog('Inactive');
    await melakaCatalogPromotionPage.validateListCatalogStatus('Inactive');
    await melakaCatalogPromotionPage.filterCatalog('All');
    await melakaCatalogPromotionPage.validateListCatalogStatus('All');
    await melakaCatalogPromotionPage.filterCatalog('Active');
    await melakaCatalogPromotionPage.validateListCatalogStatus('Active');
});

test('Validate filter catalog based on all catalog when no result( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    await melakaCatalogPromotionPage.validateNoCatalogCreated();
});

test('Validate filter catalog based on active catalog when no result ( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    await melakaCatalogPromotionPage.filterCatalog('Active');
    await melakaCatalogPromotionPage.validateNoCatalogResult();
});

test('Validate filter catalog based on inactive catalog when no result ( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    await melakaCatalogPromotionPage.filterCatalog('Inactive');
    await melakaCatalogPromotionPage.validateNoCatalogResult();
});