const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saaSDashboard, loginPage, homePage, env, predefinedPromotionListPage, predefinedPromotionCreatePage

test.describe.configure({ mode: 'parallel' });
//bisa berjalan palarel semua
// user ada di chat dock yang adi kasih
//dekstop semua
//@e2e-predefined-promotion-staging-dekstop-serial
//tag production : @production-predefined-promotion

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

test('Validate minumum and maximum character for promotion name ( tags: @predefined-promo  @smoke-predefined-promo-parallel @nightly-predefined-promo-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_100_EMAIL'], password:process.env[env+'_PP_100_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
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

test('Validate simpan button on create form will disable when the promotion location dropdown field is empty ( tags: @predefined-promo  @smoke-predefined-promo-parallel @nightly-predefined-promo-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_100_EMAIL'], password:process.env[env+'_PP_100_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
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

test('Validate simpan button on create form will disable when the promotion rule dropdown field is empty ( tags: @predefined-promo  @smoke-predefined-promo-parallel @nightly-predefined-promo-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_100_EMAIL'], password:process.env[env+'_PP_100_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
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

test('Validate simpan button on create form will disable when the one of all field on discount scheme is empty when the promotion rule is minimum order quantity ( tags: @predefined-promo  @smoke-predefined-promo-parallel @nightly-predefined-promo-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_100_EMAIL'], password:process.env[env+'_PP_100_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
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

test('Validate maximum tier ( tags: @predefined-promo  @smoke-predefined-promo-parallel @nightly-predefined-promo-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_100_EMAIL'], password:process.env[env+'_PP_100_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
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

test('Validate error message will shown when user input minimum pembelian for new tier with lower value than one of existing tiers when user choose fixed amount discount type ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-parallel @nightly-predefined-promo-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_100_EMAIL'], password:process.env[env+'_PP_100_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method_1 = {type:'Fixed Amount', fixed_amount:'1000', minimum_purchase:'100'}
    const discount_method_2 = {type:'Fixed Amount', fixed_amount:'500', minimum_purchase:'50'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Validate error message will shown when user input minimum pembelian for new tier with lower value than one of existing tiers when user choose fixed amount discount type
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.validateErrorMessageShownWhenUserInputValueSecondTierLessThanFirstTierFixedAmount()
});

test('Validate error message will shown when user input minimum pembelian for new tier with lower value than one of existing tiers when user choose percentage discount type ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-parallel @nightly-predefined-promo-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_100_EMAIL'], password:process.env[env+'_PP_100_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method_1 = {type:'Percentage', percentage:'10', minimum_purchase:'100', max_discount_amount:'1000'}
    const discount_method_2 = {type:'Percentage', percentage:'5', minimum_purchase:'50', max_discount_amount:'500'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Validate error message will shown when user input minimum pembelian for new tier with lower value than one of existing tiers when user choose percentage discount type
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.validateErrorMessageShownWhenUserInputValueSecondTierLessThanFirstTierPercentage()
});

/* [Create discount promotion minimum order value] */
test('Create a new promotion minimum order value with fixed amount discount single tier for cashier only ( tags: @predefined-promo  @smoke-predefined-promo-serial-mov @nightly-predefined-promo-serial-mov )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_1_EMAIL'], password:process.env[env+'_PP_1_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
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
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate mov promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion minimum order value with fixed amount discount multiple tier for cashier only ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-serial-mov @nightly-predefined-promo-serial-mov )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_1_EMAIL'], password:process.env[env+'_PP_1_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Catalog Promo'
    const discount_method_1 = {type:'Fixed Amount', fixed_amount:'1000', minimum_purchase:'100'}
    const discount_method_2 = {type:'Fixed Amount', fixed_amount:'2000', minimum_purchase:'200'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order value with fixed amount discount single tier for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate mov promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1);
});

test('Create a new promotion minimum order value with fixed amount discount single tier for catalog only ( tags: @predefined-promo  @smoke-predefined-promo-serial-mov @nightly-predefined-promo-serial-mov )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_1_EMAIL'], password:process.env[env+'_PP_1_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Catalog Promo'
    const discount_method = {type:'Fixed Amount', fixed_amount:'1000', minimum_purchase:'100'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order value with fixed amount discount single tier for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate mov promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion minimum order value with fixed amount discount multiple tier for single catalog only ( tags: @predefined-promo  @smoke-predefined-promo-serial-mov @nightly-predefined-promo-serial-mov )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_1_EMAIL'], password:process.env[env+'_PP_1_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Catalog Promo'
    const discount_method_1 = {type:'Fixed Amount', fixed_amount:'1000', minimum_purchase:'100'}
    const discount_method_2 = {type:'Fixed Amount', fixed_amount:'2000', minimum_purchase:'200'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order value with fixed amount discount single tier for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate mov promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1);
});

test('Create a new promotion minimum order value with percentage discount single tier for melaka catalog only and without maximum discount amount ( tags: @predefined-promo  @smoke-predefined-promo-serial-mov @nightly-predefined-promo-serial-mov )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_1_EMAIL'], password:process.env[env+'_PP_1_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Catalog Promo'
    const discount_method = {type:'Percentage', percentage:'10', minimum_purchase:'100', max_discount_amount:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order value with percentage discount single tier for melaka catalog only and without maximum discount amount
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate mov promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion minimum order value with percentage discount single tier for melaka catalog only and with maximum discount amount ( tags: @predefined-promo  @smoke-predefined-promo-serial-mov @nightly-predefined-promo-serial-mov )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_1_EMAIL'], password:process.env[env+'_PP_1_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Catalog Promo'
    const discount_method = {type:'Percentage', percentage:'10', minimum_purchase:'100', max_discount_amount:'10000'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion Minimum Order Value with percentage discount single tier for melaka catalog only and with maximum discount amount
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate mov promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion minimum order value with fixed amount discount multiple tier for multi catalog ( tags: @predefined-promo  @smoke-predefined-promo-serial-mov @nightly-predefined-promo-serial-mov )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_1_EMAIL'], password:process.env[env+'_PP_1_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location_1 = 'Catalog Promo'
    const promo_location_2 = 'Weekend Sale'
    const discount_method_1 = {type:'Percentage', percentage:'10', minimum_purchase:'100', max_discount_amount:'10000'}
    const discount_method_2 = {type:'Percentage', percentage:'20', minimum_purchase:'200', max_discount_amount:'20000'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion Minimum Order Value with fixed amount discount multiple tier for multi catalog
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location_1, promo_location_2);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location_1, promo_location_2);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate mov promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1, discount_method_2);
});

test('Create a new promotion minimum order value with fixed amount discount multiple tier for cashier and catalog ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-serial-mov @nightly-predefined-promo-serial-mov )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_1_EMAIL'], password:process.env[env+'_PP_1_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location_1 = 'Melaka Kasir'
    const promo_location_2 = 'Catalog Promo'
    const discount_method_1 = {type:'Fixed Amount', fixed_amount:'1000', minimum_purchase:'100'}
    const discount_method_2 = {type:'Fixed Amount', fixed_amount:'2000', minimum_purchase:'200'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order value with fixed amount discount multiple tier for cashier and catalog
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location_1, promo_location_2);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location_1, promo_location_2);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate mov promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1, discount_method_2);
});

test('Create a new promotion minimum order value with percentage discount single tier for cashier only and with maximum discount amount ( tags: @predefined-promo  @smoke-predefined-promo-serial-mov @nightly-predefined-promo-serial-mov )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_1_EMAIL'], password:process.env[env+'_PP_1_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {type:'Percentage', percentage:'10', minimum_purchase:'100', max_discount_amount:'1000'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order value with percentage discount single tier for cashier only and with maximum discount amount
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate mov promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion minimum order value with percentage discount single tier for cashier only and without minimum nominal discount ( tags: @predefined-promo  @smoke-predefined-promo-serial-mov @nightly-predefined-promo-serial-mov )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_1_EMAIL'], password:process.env[env+'_PP_1_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {type:'Percentage', percentage:'10', minimum_purchase:'100', max_discount_amount:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order value with percentage discount single tier for cashier only and without minimum nominal discount
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate mov promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion minimum order value with percentage discount multi tier for cashier only and without maximum discount amount ( tags: @predefined-promo  @smoke-predefined-promo-serial-mov @nightly-predefined-promo-serial-mov )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_1_EMAIL'], password:process.env[env+'_PP_1_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method_1 = {type:'Percentage', percentage:'10', minimum_purchase:'100', max_discount_amount:''}
    const discount_method_2 = {type:'Percentage', percentage:'20', minimum_purchase:'200', max_discount_amount:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order value with percentage discount multi tier for cashier only and without maximum discount amount
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate mov promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1, discount_method_2);
});

test('Create a new promotion minimum order value with percentage discount multi tier for melaka catalog only and with minimum nominal discount ( tags: @predefined-promo  @smoke-predefined-promo-serial-mov @nightly-predefined-promo-serial-mov )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_1_EMAIL'], password:process.env[env+'_PP_1_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Catalog Promo'
    const discount_method_1 = {type:'Percentage', percentage:'10', minimum_purchase:'100', max_discount_amount:'2000'}
    const discount_method_2 = {type:'Percentage', percentage:'20', minimum_purchase:'200', max_discount_amount:'3000'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order value with percentage discount multi tier for melaka catalog only and with minimum nominal discount
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate mov promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1, discount_method_2);
});

test('Create a new promotion minimum order value with percentage discount multi tier for melaka catalog only and without maximum discount amount ( tags: @predefined-promo  @smoke-predefined-promo-serial-mov @nightly-predefined-promo-serial-mov )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_1_EMAIL'], password:process.env[env+'_PP_1_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Catalog Promo'
    const discount_method_1 = {type:'Percentage', percentage:'10', minimum_purchase:'100', max_discount_amount:''}
    const discount_method_2 = {type:'Percentage', percentage:'20', minimum_purchase:'200', max_discount_amount:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order value with percentage discount multi tier for melaka catalog only and without maximum discount amount
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate mov promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1, discount_method_2);
});

test('Create a new promotion minimum order value with percentage discount multiple tier for cashier and catalog ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-serial-mov @nightly-predefined-promo-serial-mov )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_1_EMAIL'], password:process.env[env+'_PP_1_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location_1 = 'Melaka Kasir'
    const promo_location_2 = 'Catalog Promo'
    const discount_method_1 = {type:'Percentage', percentage:'10', minimum_purchase:'100', max_discount_amount:'1000'}
    const discount_method_2 = {type:'Percentage', percentage:'20', minimum_purchase:'200', max_discount_amount:'2000'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order value with percentage discount multiple tier for cashier and catalog
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location_1, promo_location_2);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location_1, promo_location_2);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate mov promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1, discount_method_2);
});

test('Validate error message will shown when user create a new promotion with a promo name which has been used before ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-parallel @nightly-predefined-promo-parallel )', async ({page})=>
{
    //promotion name yang udah di pake ga bisa di bikin lagi pake yang sama
    const account = {email:process.env[env+'_PP_100_EMAIL'], password:process.env[env+'_PP_100_PASSWORD']}
    const promotion_data = {promotion_name: 'Promo Hypefast', promotion_rule:'Nominal Pembelian Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {type:'Percentage', percentage:'10', minimum_purchase:'100', max_discount_amount:'1000'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Fill all mandatory data promotion
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    // Validate error message will shown when user create a new promotion with a promo name which has been used before
    await predefinedPromotionCreatePage.validateFailedCreatePromotionSnackbarShown();
});

/* [Create discount promotion minimum order quantity] */
test('Create a new promotion minimum order quantity with fixed amount discount single tier for cashier only ( tags: @predefined-promo  @smoke-predefined-promo-serial-moq @nightly-predefined-promo-serial-moq )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_2_EMAIL'], password:process.env[env+'_PP_2_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Jumlah Pembelian Barang Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {type:'Fixed Amount', fixed_amount:'1000', minimum_quantity:'10'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order quantity with fixed amount discount single tier for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate moq promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion minimum order quantity with fixed amount discount multiple tier for cashier only ( tags: @predefined-promo  @smoke-predefined-promo-serial-moq @nightly-predefined-promo-serial-moq )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_2_EMAIL'], password:process.env[env+'_PP_2_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Jumlah Pembelian Barang Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method_1 = {type:'Fixed Amount', fixed_amount:'1000', minimum_quantity:'10'}
    const discount_method_2 = {type:'Fixed Amount', fixed_amount:'2000', minimum_quantity:'20'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order quantity with fixed amount discount multiple tier for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate moq promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1, discount_method_2);
});

test('Create a new promotion minimum order quantity with fixed amount discount single tier for single catalog only ( tags: @predefined-promo  @smoke-predefined-promo-serial-moq @nightly-predefined-promo-serial-moq )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_2_EMAIL'], password:process.env[env+'_PP_2_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Jumlah Pembelian Barang Minimum'}
    const promo_location = 'Catalog PP2'
    const discount_method = {type:'Fixed Amount', fixed_amount:'1000', minimum_quantity:'10'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order quantity with fixed amount discount single tier for single catalog only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate moq promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion minimum order quantity with fixed amount discount multiple tier for single catalog only ( tags: @predefined-promo  @smoke-predefined-promo-serial-moq @nightly-predefined-promo-serial-moq )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_2_EMAIL'], password:process.env[env+'_PP_2_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Jumlah Pembelian Barang Minimum'}
    const promo_location = 'Catalog PP2'
    const discount_method_1 = {type:'Fixed Amount', fixed_amount:'1000', minimum_quantity:'10'}
    const discount_method_2 = {type:'Fixed Amount', fixed_amount:'2000', minimum_quantity:'20'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order quantity with fixed amount discount multiple tier for single catalog only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate moq promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1, discount_method_2);
});

test('Create a new promotion minimum order quantity with fixed amount discount multiple tier for multi catalog ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-serial-moq @nightly-predefined-promo-serial-moq )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_2_EMAIL'], password:process.env[env+'_PP_2_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Jumlah Pembelian Barang Minimum'}
    const promo_location_1 = 'Catalog PP2'
    const promo_location_2 = 'PP2 Catalog'
    const discount_method_1 = {type:'Fixed Amount', fixed_amount:'1000', minimum_quantity:'10'}
    const discount_method_2 = {type:'Fixed Amount', fixed_amount:'2000', minimum_quantity:'20'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order quantity with fixed amount discount multiple tier for multi catalog
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location_1, promo_location_2);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location_1, promo_location_2);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate moq promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1, discount_method_2);
});

test('Create a new promotion minimum order quantity with fixed amount discount multiple tier for cashier and catalog ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-serial-moq @nightly-predefined-promo-serial-moq )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_2_EMAIL'], password:process.env[env+'_PP_2_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Jumlah Pembelian Barang Minimum'}
    const promo_location_1 = 'Melaka Kasir'
    const promo_location_2 = 'Catalog PP2'
    const discount_method_1 = {type:'Fixed Amount', fixed_amount:'1000', minimum_quantity:'10'}
    const discount_method_2 = {type:'Fixed Amount', fixed_amount:'2000', minimum_quantity:'20'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order quantity with fixed amount discount multiple tier for cashier and catalog
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location_1, promo_location_2);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location_1, promo_location_2);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate moq promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1, discount_method_2);
});

test('Create a new promotion minimum order quantity with percentage discount single tier for cashier only and with maximum nominal discount ( tags: @predefined-promo  @smoke-predefined-promo-serial-moq @nightly-predefined-promo-serial-moq )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_2_EMAIL'], password:process.env[env+'_PP_2_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Jumlah Pembelian Barang Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {type:'Percentage', percentage:'10', minimum_quantity:'5', max_discount_amount:'2000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order quantity with percentage discount single tier for cashier only and with maximum nominal discount
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate moq promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion minimum order quantity with percentage discount single tier for cashier only and without maximum nominal discount ( tags: @predefined-promo  @smoke-predefined-promo-serial-moq @nightly-predefined-promo-serial-moq )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_2_EMAIL'], password:process.env[env+'_PP_2_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Jumlah Pembelian Barang Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {type:'Percentage', percentage:'10', minimum_quantity:'5', max_discount_amount:''}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order quantity with percentage discount single tier for cashier only and without maximum nominal discount
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate moq promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion minimum order quantity with percentage discount multi tier for cashier only and with maximum nominal discount ( tags: @predefined-promo  @smoke-predefined-promo-serial-moq @nightly-predefined-promo-serial-moq )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_2_EMAIL'], password:process.env[env+'_PP_2_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Jumlah Pembelian Barang Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {type:'Percentage', percentage:'10', minimum_quantity:'5', max_discount_amount:'1000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order quantity with percentage discount multi tier for cashier only and with maximum nominal discount
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate moq promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion minimum order quantity with percentage discount multi tier for cashier only and without maximum nominal discount ( tags: @predefined-promo  @smoke-predefined-promo-serial-moq @nightly-predefined-promo-serial-moq )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_2_EMAIL'], password:process.env[env+'_PP_2_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Jumlah Pembelian Barang Minimum'}
    const promo_location = 'Melaka Kasir'
    const discount_method_1 = {type:'Percentage', percentage:'10', minimum_quantity:'5', max_discount_amount:''}
    const discount_method_2 = {type:'Percentage', percentage:'20', minimum_quantity:'10', max_discount_amount:''}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order quantity with percentage discount multi tier for cashier only and without maximum nominal discount
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate moq promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1, discount_method_2);
});

test('Create a new promotion minimum order quantity with percentage discount single tier for melaka catalog only and with maximum nominal discount ( tags: @predefined-promo  @smoke-predefined-promo-serial-moq @nightly-predefined-promo-serial-moq )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_2_EMAIL'], password:process.env[env+'_PP_2_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Jumlah Pembelian Barang Minimum'}
    const promo_location = 'Catalog PP2'
    const discount_method_1 = {type:'Percentage', percentage:'10', minimum_quantity:'5', max_discount_amount:'1000'}
    const discount_method_2 = {type:'Percentage', percentage:'20', minimum_quantity:'10', max_discount_amount:'2000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order quantity with percentage discount single tier for melaka catalog only and with maximum nominal discount
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate moq promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1, discount_method_2);
});

test('Create a new promotion minimum order quantity with percentage discount single tier for melaka catalog only and without maximum nominal discount ( tags: @predefined-promo  @smoke-predefined-promo-serial-moq @nightly-predefined-promo-serial-moq )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_2_EMAIL'], password:process.env[env+'_PP_2_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Jumlah Pembelian Barang Minimum'}
    const promo_location = 'Catalog PP2'
    const discount_method = {type:'Percentage', percentage:'10', minimum_quantity:'5', max_discount_amount:''}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order quantity with percentage discount single tier for melaka catalog only and without maximum nominal discount
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate moq promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion minimum order quantity with percentage discount multi tier for melaka catalog only and with maximum nominal discount ( tags: @predefined-promo  @smoke-predefined-promo-serial-moq @nightly-predefined-promo-serial-moq )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_2_EMAIL'], password:process.env[env+'_PP_2_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Jumlah Pembelian Barang Minimum'}
    const promo_location = 'Catalog PP2'
    const discount_method_1 = {type:'Percentage', percentage:'10', minimum_quantity:'10', max_discount_amount:'1000'}
    const discount_method_2 = {type:'Percentage', percentage:'20', minimum_quantity:'20', max_discount_amount:'2000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order quantity with percentage discount multi tier for melaka catalog only and with maximum nominal discount
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate moq promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1, discount_method_2);
});

test('Create a new promotion minimum order quantity with percentage discount multi tier for melaka catalog only and without maximum nominal discount ( tags: @predefined-promo  @smoke-predefined-promo-serial-moq @nightly-predefined-promo-serial-moq )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_2_EMAIL'], password:process.env[env+'_PP_2_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Jumlah Pembelian Barang Minimum'}
    const promo_location = 'Catalog PP2'
    const discount_method_1 = {type:'Percentage', percentage:'10', minimum_quantity:'10', max_discount_amount:''}
    const discount_method_2 = {type:'Percentage', percentage:'20', minimum_quantity:'20', max_discount_amount:''}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order quantity with percentage discount multi tier for melaka catalog only and without maximum nominal discount
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate moq promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1, discount_method_2);
});

test('Create a new promotion minimum order quantity with percentage discount multiple tier for cashier and catalog ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-serial-moq @nightly-predefined-promo-serial-moq )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_2_EMAIL'], password:process.env[env+'_PP_2_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Jumlah Pembelian Barang Minimum'}
    const promo_location_1 = 'Melaka Kasir'
    const promo_location_2 = 'Catalog PP2'
    const discount_method_1 = {type:'Percentage', percentage:'10', minimum_quantity:'10', max_discount_amount:''}
    const discount_method_2 = {type:'Percentage', percentage:'20', minimum_quantity:'20', max_discount_amount:''}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion minimum order quantity with percentage discount multiple tier for cashier and catalog
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location_1, promo_location_2);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.inputDiscountMethod(promotion_data, discount_method_1, discount_method_2);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location_1, promo_location_2);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate moq promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionRuleOnPromotionList(promotion_data, discount_method_1, discount_method_2);
});

/* [Create discount purchase product percentage] */
test('Validate minimum and maximum percentage value on custom percentage field for purchase product percentage promotion ( tags: @predefined-promo  @smoke-predefined-promo-serial-ppp @nightly-predefined-promo-serial-ppp )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_3_EMAIL'], password:process.env[env+'_PP_3_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Pembelian Produk Khusus'}
    const promo_location = 'Melaka Kasir'
    const product = {product_name:'Bubblewrap', product_price:''};
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion purchase products custom percentage for cashier only and purchase single quantity
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.chooseProductAndValidateProductDiscountSelected(product.product_name);
    // Validate minimum and maximum percentage value on custom percentage field for purchase product percentage promotion
    await predefinedPromotionCreatePage.validateMinimumAndMaximumPercentageValue();
});

test('Create a new promotion purchase products custom percentage for cashier only ( tags: @predefined-promo  @smoke-predefined-promo-serial-ppp @nightly-predefined-promo-serial-ppp )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_3_EMAIL'], password:process.env[env+'_PP_3_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Pembelian Produk Khusus'}
    const promo_location = 'Melaka Kasir'
    const product = {product_name:'Bubblewrap', product_price:''};
    const discount_method = {type:'Persentase Khusus', percentage:'10'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion purchase products custom percentage for cashier only and purchase single quantity
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.chooseProductAndValidateProductDiscountSelected(product.product_name);
    await predefinedPromotionCreatePage.choosePurchaseProductDiscountMethod(discount_method, product);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate purchase product percentage promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionProductPurchaseRuleOnPromotionList(promotion_data, product, discount_method);
});

test('Validate user successfully create the promotion purchased product custom percentage after user change the product ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-serial-ppp @nightly-predefined-promo-serial-ppp )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_3_EMAIL'], password:process.env[env+'_PP_3_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Pembelian Produk Khusus'}
    const promo_location = 'Melaka Kasir'
    const product = {product_name:'Bubblewrap', new_product_name:'Nail Clipper'};
    const discount_method = {type:'Persentase Khusus', percentage:'10'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion purchase products custom percentage for cashier only and purchase single quantity
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.chooseProductAndValidateProductDiscountSelected(product.product_name);
    await predefinedPromotionCreatePage.choosePurchaseProductDiscountMethod(discount_method, product);
    // Click change product button
    await predefinedPromotionCreatePage.clickChangeProductButton();
    await predefinedPromotionCreatePage.chooseNewProductAndValidateProductDiscountSelected(product.new_product_name);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate purchase product percentage promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionProductAfterChangeProductPurchaseRuleOnPromotionList(promotion_data, product, discount_method);
});

/* [Create discount purchase product free bonus] */
test('Create a new promotion purchase products free bonus for cashier only ( tags: @predefined-promo  @smoke-predefined-promo-serial-pfb @nightly-predefined-promo-serial-pfb )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_4_EMAIL'], password:process.env[env+'_PP_4_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Pembelian Produk Khusus'}
    const promo_location = 'Melaka Kasir'
    const product = {product_name:'Gunting Kuku', product_price:''};
    const discount_method = {type:'Buy N Get 1', min_quantity:'10'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion purchase products free bonus for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.chooseProductAndValidateProductDiscountSelected(product.product_name);
    await predefinedPromotionCreatePage.choosePurchaseProductDiscountMethod(discount_method, product);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate purchase product free bonus promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionProductPurchaseRuleOnPromotionList(promotion_data, product, discount_method);
});

test('Create a new promotion purchase products free bonus for cashier and catalog ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-serial-pfb @nightly-predefined-promo-serial-pfb )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_4_EMAIL'], password:process.env[env+'_PP_4_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Pembelian Produk Khusus'}
    const promo_location_1 = 'Melaka Kasir'
    const promo_location_2 = 'Catalog PFB'
    const product = {product_name:'Gunting Kuku', product_price:''};
    const discount_method = {type:'Buy N Get 1', min_quantity:'10'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion purchase products free bonus for cashier and catalog
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location_1, promo_location_2);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.chooseProductAndValidateProductDiscountSelected(product.product_name);
    await predefinedPromotionCreatePage.choosePurchaseProductDiscountMethod(discount_method, product);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location_1, promo_location_2);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate purchase product free bonus promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionProductPurchaseRuleOnPromotionList(promotion_data, product, discount_method);
});

test('Validate minumum and maximum value for minimum order quantity for free bonus promotion rule ( tags: @predefined-promo  @smoke-predefined-promo-serial-pfb @nightly-predefined-promo-serial-pfb )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_4_EMAIL'], password:process.env[env+'_PP_4_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Pembelian Produk Khusus'}
    const promo_location = 'Melaka Kasir'
    const product = {product_name:'Gunting Kuku', product_price:''};
    const discount_method = {type:'Buy N Get 1', min_quantity:'10'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Fill all mandatory data
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.chooseProductAndValidateProductDiscountSelected(product.product_name);
    // Validate minumum and maximum value for minimum order quantity for free bonus promotion rule
    await predefinedPromotionCreatePage.validateMinimumAndMaximumValueForMinimumOrderQuantityFreeBonus(promotion_data, discount_method, promo_location);
});

/* [Create discount purchase product free product bundling] */
test('Create a new promotion purchase products free product bundling for cashier only ( tags: @predefined-promo  @smoke-predefined-promo-serial-ppb @nightly-predefined-promo-serial-ppb )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_5_EMAIL'], password:process.env[env+'_PP_5_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Pembelian Produk Khusus'}
    const promo_location = 'Melaka Kasir'
    const product = {product_name:'Jam Tangan', product_bundling_name: 'Pulpen', product_price:''};
    const discount_method = {type:'Free Bundling', min_quantity:'10'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion purchase products free product bundling for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.chooseProductAndValidateProductDiscountSelected(product.product_name);
    await predefinedPromotionCreatePage.choosePurchaseProductDiscountMethod(discount_method, product.product_bundling_name);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate purchase product free bundling
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionProductPurchaseRuleOnPromotionList(promotion_data, product, discount_method);
});

test('Create a new promotion purchase products free product bundling for cashier and catalog ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-serial-ppb @nightly-predefined-promo-serial-ppb )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_5_EMAIL'], password:process.env[env+'_PP_5_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Pembelian Produk Khusus'}
    const promo_location_1 = 'Melaka Kasir'
    const promo_location_2 = 'Catalog Product Bundling'
    const product = {product_name:'Jam Tangan', product_bundling_name: 'Pulpen', product_price:''};
    const discount_method = {type:'Free Bundling', min_quantity:'10'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion purchase products free product bundling for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location_1, promo_location_2);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.chooseProductAndValidateProductDiscountSelected(product.product_name);
    await predefinedPromotionCreatePage.choosePurchaseProductDiscountMethod(discount_method, product.product_bundling_name);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location_1, promo_location_2);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate purchase product free bundling
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionProductPurchaseRuleOnPromotionList(promotion_data, product, discount_method);
});

/* [Create discount purchase product selected payment] */
test('Create a new promotion selected payment method with cash payment method and fixed amount discount type for cashier only ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {payment_method: 'Tunai', type:'Fixed Amount', fixed_amount:'2000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with cash payment method and fixed amount discount type for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion selected payment method with bank transfer payment method and fixed amount discount type for cashier only ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {payment_method: 'Bank Transfer', type:'Fixed Amount', fixed_amount:'2000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with bank transfer payment method and fixed amount discount type for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion selected payment method with invoice payment method and fixed amount discount type for cashier only ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {payment_method: 'Tempo', type:'Fixed Amount', fixed_amount:'2000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with invoice payment method and fixed amount discount type for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion selected payment method with cash payment method and percentage discount type without maximum discount amount for cashier only for cashier only ( tags: @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {payment_method: 'Tempo', type:'Percentage', percentage:'10', max_discount_amount:''}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with cash payment method and percentage discount type without maximum discount amount for cashier only for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion Selected payment method with bank transfer payment method and percentage discount type with maximum discount amount for cashier only ( tags: @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {payment_method: 'Bank Transfer', type:'Percentage', percentage:'10', max_discount_amount:'5000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion Selected payment method with bank transfer payment method and percentage discount type with maximum discount amount for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion selected payment method with invoice payment method and percentage discount type without maximum discount amount for cashier only ( tags: @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {payment_method: 'Tempo', type:'Percentage', percentage:'10', max_discount_amount:''}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with invoice payment method and percentage discount type without maximum discount amount for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion selected payment method with multi payment method and percentage discount type with maximum discount amount for cashier only ( tags: @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location = 'Melaka Kasir'
    const discount_method = {payment_method: 'All', type:'Percentage', percentage:'10', max_discount_amount:'2000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with multi payment method and percentage discount type with maximum discount amount for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion selected payment method with cash payment method and fixed amount discount type for catalog only ( tags: @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location = 'Catalog Selected Payment'
    const discount_method = {payment_method: 'Tunai', type:'Fixed Amount', fixed_amount:'2000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with cash payment method and fixed amount discount type for catalog only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion selected payment method with bank transfer payment method and fixed amount discount type for catalog only ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location = 'Catalog Selected Payment'
    const discount_method = {payment_method: 'Bank Transfer', type:'Fixed Amount', fixed_amount:'2000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with bank transfer payment method and fixed amount discount type for catalog only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion selected payment method with invoice payment method and fixed amount discount type for catalog only ( tags: @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location = 'Catalog Selected Payment'
    const discount_method = {payment_method: 'Tempo', type:'Fixed Amount', fixed_amount:'2000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with invoice payment method and fixed amount discount type for catalog only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion selected payment method with cash payment method and percentage discount type for cashier only ( tags: @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location = 'Catalog Selected Payment'
    const discount_method = {payment_method: 'Tunai', type:'Percentage', percentage:'10', max_discount_amount:''}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with cash payment method and percentage discount type for cashier only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion selected payment method with bank transfer payment method and percentage discount type with maximum discount amount for catalog only ( tags: @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location = 'Catalog Selected Payment'
    const discount_method = {payment_method: 'Bank Transfer', type:'Percentage', percentage:'10', max_discount_amount:'1000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with bank transfer payment method and percentage discount type with maximum discount amount for catalog only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion selected payment method with invoice payment method and percentage discount type without maximum discount amount for catalog only ( tags: @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location = 'Catalog Selected Payment'
    const discount_method = {payment_method: 'Tempo', type:'Percentage', percentage:'10', max_discount_amount:''}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with invoice payment method and percentage discount type without maximum discount amount for catalog only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion selected payment method with multi payment method and percentage discount type with maximum discount amount for catalog only ( tags: @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location = 'Catalog Selected Payment'
    const discount_method = {payment_method: 'All', type:'Percentage', percentage:'10', max_discount_amount:'5000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with multi payment method and percentage discount type with maximum discount amount for catalog only
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion selected payment method with multi payment method and fixed amount discount type for cashier and catalog ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location_1 = 'Melaka Kasir'
    const promo_location_2 = 'Catalog Selected Payment'
    const discount_method = {payment_method: 'All', type:'Fixed Amount', fixed_amount:'2000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with multi payment method and fixed amount discount type for cashier and catalog
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location_1, promo_location_2);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location_1, promo_location_2);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion selected payment method with multi method and percentage discount type without maximum discount amount for cashier and catalog ( tags: @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location_1 = 'Melaka Kasir'
    const promo_location_2 = 'Catalog Selected Payment'
    const discount_method = {payment_method: 'All', type:'Percentage', percentage:'10', max_discount_amount:''}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with multi method and percentage discount type without maximum discount amount for cashier and catalog
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location_1, promo_location_2);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location_1, promo_location_2);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Create a new promotion selected payment method with multi payment method and percentage discount type with maximum discount amount for cashier and catalog ( tags: @predefined-promo  @smoke-predefined-promo-serial-ppay @nightly-predefined-promo-serial-ppay )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_6_EMAIL'], password:process.env[env+'_PP_6_PASSWORD']}
    const promotion_data = {promotion_name: await randomizer.RandomPromotionName(), promotion_rule:'Promo Pembayaran'}
    const promo_location_1 = 'Melaka Kasir'
    const promo_location_2 = 'Catalog Selected Payment'
    const discount_method = {payment_method: 'All', type:'Percentage', percentage:'10', max_discount_amount:'5000'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Create a new promotion selected payment method with multi payment method and percentage discount type with maximum discount amount for cashier and catalog
    await predefinedPromotionListPage.clickAddNewPromotion();
    await predefinedPromotionCreatePage.inputMelakaPromotionName(promotion_data);
    await predefinedPromotionCreatePage.inputMelakaPromoLocation(promo_location_1, promo_location_2);
    await predefinedPromotionCreatePage.chooseMelakaPromotionRule(promotion_data);
    await predefinedPromotionCreatePage.choosePaymentMethod(discount_method);
    await predefinedPromotionCreatePage.clickSaveButton();
    await predefinedPromotionCreatePage.validateSuccessCreatePromotionSnackbarShown();
    /* Validate all promotion data on promotion list */
    // Validate promotion name on promotion list
    await predefinedPromotionListPage.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await predefinedPromotionListPage.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await predefinedPromotionListPage.validatePromotionLocationOnPromotionList(promo_location_1, promo_location_2);
    // Validate promotion order count on promotion list
    await predefinedPromotionListPage.validateOrderCountOnPromotionList(promotion_data);
    // Validate selected payment method
    // promotion rule and discount type on promotion list
    await predefinedPromotionListPage.validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, discount_method);
});

test('Validate user can change the status promotion ( tags: @e2e-predefined-promotion-staging-dekstop-serial @predefined-promo  @smoke-predefined-promo-parallel @nightly-predefined-promo-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_PP_7_EMAIL'], password:process.env[env+'_PP_7_PASSWORD']}
    const promotion_data = {promotion_name: 'Promo Melaka Gajian'}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to melaka promotion page
    await homePage.goToMelakaPromotionSubMenu();
    // Validate user can change the status promotion from Inactive to Active
    await predefinedPromotionListPage.setToggle('Aktif', promotion_data.promotion_name);
    // Validate user can change the status promotion from Inactive to Active
    await predefinedPromotionListPage.setToggle('Non Aktif', promotion_data.promotion_name);
});
