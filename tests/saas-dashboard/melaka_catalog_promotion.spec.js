const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas')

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
    env = process.env.ENV;
});

test.skip('Validate default create melaka catalog promotion page ( tags: @melaka-catalog-promotion )', async ({page})=>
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

test.skip('Validate melaka catalog promotion page when phone number and bank account and sales revenue is not empty ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const bank_account = {bank_name:'Bank BCA', name:'Jo*** ***ya',number:'******0987'};
    const phone_number = '0878***4499';
    const sales_revenue = 'Rp 100.000.000'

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

test.skip('Validate empty state when phone number and bank account and sales revenue is empty ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const bank_account = {bank_name:'Belum tersedia', name:'-',number:'-'};
    const phone_number = 'Belum tersedia';
    const sales_revenue = 'Rp -';

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Validate melaka promotion catalog page when phone number and bank account and sales revenue is empty
    await melakaCatalogPromotionPage.validateDefaultCatalogPage(bank_account.bank_name, bank_account.name, bank_account.number, phone_number, sales_revenue);
});

test.skip('Validate empty state when bank account is empty and phone number is not empty ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const bank_account = {bank_name:'Belum tersedia', name:'-',number:'-'};
    const phone_number = '0878***4499';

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

test.skip('Validate empty state when phone number is empty and account number is not empty ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const bank_account = {bank_name:'Bank BCA', name:'Jo*** ***ya',number:'******0987'};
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

test.skip('Validate when bank acount name and bank account number less than 5 character ( tags: @melaka-catalog-promotion )', async ({page})=>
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

test.skip('Validate empty state on catalog list ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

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

test.skip('Validate salin link will be disable after user update phone number become empty ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const phone_number = {old_phone_number:'+6285797686754', new_phone_number:''}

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
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Validate salin link are disable
    await melakaCatalogPromotionPage.assertAllSalinkLinkIsEnableOrDisable('Disable');
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Update phone number
    await editProfilePage.updatePhoneNumber(phone_number.old_phone_number);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Validate salin link are enable
    await melakaCatalogPromotionPage.assertAllSalinkLinkIsEnableOrDisable('Enable');
});

test.skip('Validate salin link will be disable after user turn off toggle catalog ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const catalog_name = await randomizer.RandomCatalogName();
    const product_1 = {product_name:'Auto multi ended 01', product_sku:'AME01'}
    const product_2 = {product_name:'Auto multi ended 02', product_sku:'AME02'}
    const total_sku = "2"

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
    await melakaCatalogPromotionCreatePage.inputCatalogName(catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_name, total_sku);
    // Turn off the toggle catalog
    await melakaCatalogPromotionPage.settingToggleCatalog('Off');
    // Assert copy link button after status catalog is inactive
    await melakaCatalogPromotionPage.assertCatalogCardWhenTheStatusCatalogIsActiveOrInactive('Inactive');
    // Turn on the toggle catalog
    await melakaCatalogPromotionPage.settingToggleCatalog('On');
    // Assert copy link button after status catalog is inactive
    await melakaCatalogPromotionPage.assertCatalogCardWhenTheStatusCatalogIsActiveOrInactive('Active');
});

