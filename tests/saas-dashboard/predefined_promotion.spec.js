const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas')

let saaSDashboard, loginPage, homePage, env, predefinedPromotionListPage, predefinedPromotionCreatePage

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    predefinedPromotionListPage = saaSDashboard.getPredefinedPromotionListPage();
    predefinedPromotionCreatePage = saaSDashboard.getPredefinedPromotionCreatePage();
    env = process.env.ENV;
});

test('Validate minumum and maximum character for promotion name ( tags: @predefined-promo  @smoke-predefined-promo-parallel-1 @nightly-predefined-promo-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomCatalogName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {type:'Percentage', percentage:'10', max_discount_amount:'1000', minimum_purchase:'100'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Validate minumum and maximum character for promotion name
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.validateMinimumAndMaximumCharacterForPromotionName(promotion_data, discount_method, promo_location);
});

test('Validate simpan button on create form will disable when the promotion location dropdown field is empty ( tags: @predefined-promo  @smoke-predefined-promo-parallel-1 @nightly-predefined-promo-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomCatalogName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {type:'Percentage', percentage:'10', max_discount_amount:'1000', minimum_purchase:'100'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Validate simpan button will disable when the promotion location dropdown field is empty
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.validateSaveButtonIsDisableWhenPromoLocationIsEmpty(promotion_data, discount_method, promo_location);
});

test('Validate simpan button on create form will disable when the promotion rule dropdown field is empty ( tags: @predefined-promo  @smoke-predefined-promo-parallel-1 @nightly-predefined-promo-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomCatalogName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Melaka Kasir'
    // const discount_method = {type:'Percentage', percentage:'10', max_discount_amount:'1000', minimum_purchase:'100'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Validate simpan button will disable when the promotion rule dropdown field is empty
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.validateSaveButtonIsDisableWhenPromotionRuleIsEmpty(promotion_data, promo_location);
});

test('Validate simpan button on create form will disable when the one of all field on discount scheme is empty when the promotion rule is minimum order quantity ( tags: @predefined-promo  @smoke-predefined-promo-parallel-1 @nightly-predefined-promo-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomCatalogName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method_1 = {type:'Percentage', percentage:'10', max_discount_amount:'1000', minimum_purchase:'100'}
    const discount_method_2 = {type:'Fixed Amount', fixed_amount:'1000', minimum_purchase:'100'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Validate simpan button on create form will disable when the one of all field on discount scheme is empty
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.validateSaveButtonIsDisableWhenOneOfFieldOnDiscountSchemeIsEmptyMinimumOrderQuantity(promotion_data, discount_method_1, discount_method_2, promo_location);
});

test('Validate maximum tier ( tags: @predefined-promo  @smoke-predefined-promo-parallel-1 @nightly-predefined-promo-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomCatalogName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Melaka Kasir'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Validate simpan button on create form will disable when the one of all field on discount scheme is empty
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.validateMaximumDiscountTier(promotion_data, promo_location);
});

test('Create a new promotion minimum order value with fixed amount discount single tier for cashier only ( tags: @predefined-promo  @smoke-predefined-promo-parallel-1 @nightly-predefined-promo-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomCatalogName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {type:'Fixed Amount', fixed_amount:'1000', minimum_purchase:'100'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order value with fixed amount discount single tier for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.createPromotioMinimumOrderValueWithFixedAmountSingleTierForCashierOnly(promotion_data, discount_method, promo_location);
});
