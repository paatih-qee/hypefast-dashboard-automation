const {test, expect} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    registerPage = saaSDashboard.getRegisterPage();
    homePage = saaSDashboard.getHomePage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    loginPage = saaSDashboard.getLoginPage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    journalPage = saaSDashboard.getAccountingJournalPage();
    whatsappPage = saaSDashboard.getPromotionWhatsappPage();
    whatsappPromotionPage = saaSDashboard.getPromotionWhatsappPage();
    whatsappRecipientProductPage = saaSDashboard.getPromotionWhatsappRecipientProductPage();
    whatsappHistoryPage = saaSDashboard.getPromotionWhatsappPromotionPage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    env = process.env.ENV;
});

test('Unverified account access promotion whatsapp ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial )', async ({page})=>
{
    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
});

test('Verified account validate Disclaimer Promosi Whatsapp ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp('visible');
});

test('Verified account do marketplace connection ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial )', async ({page})=>
{
    const email = process.env[env+'_EMAIL_NO_CONNECTION'];
    const password = process.env[env+'_PASSWORD_NO_CONNECTION'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validateMarketplaceConnection();
    await whatsappPromotionPage.clickMarketplaceConnectionButton();
    await mpConnectionPage.verifyNoMarketplaceConnected();
});

test('Validate Promosi Whatsapp on Empty State ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial )', async ({page})=>
{
    const email = process.env[env+'_AJ_EMPTY_DATA_USERNAME'];
    const password = process.env[env+'_AJ_EMPTY_DATA_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validatePromosiWhatsappPage()
    await whatsappPromotionPage.validateTabPenerimaEmptyState();
    await whatsappPromotionPage.clickPromotionTab();
    await whatsappHistoryPage.validatePromotionHistoryEmptyState();
});

test('Validate Promosi Whatsapp on Non Empty State ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validatePromosiWhatsappPage()
    await whatsappPromotionPage.validateTabPenerimaNonEmptyState();
    await whatsappPromotionPage.clickPromotionTab();
    // await whatsappHistoryPage.validatePromotionInsight(); for release 2
    await whatsappHistoryPage.validatePromotionHistoryCollapsed();
    await whatsappHistoryPage.clickDetailBroadcastHistory();
    await whatsappHistoryPage.validatePromotionHistoryExpanded();
});

test('Verified account can add new recipient with different label, different name and different phone ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const recipient = {label:randomizer.RandomChar(), name:randomizer.RandomName(), phone:randomizer.RandomPhoneNumber()}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappRecipientProductPage.addRecipientViaForm(await recipient.label, await recipient.name, await recipient.phone);
    await whatsappRecipientProductPage.validateSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.validateAddRecipientNotif(true)
});

test('Verified account can add new recipient with different label, same name and different phone ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const recipient = {label:randomizer.RandomChar(), name:randomizer.RandomName(), phone:randomizer.RandomPhoneNumber()}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappRecipientProductPage.addRecipientViaForm(await recipient.label, 'Andi Budi', await recipient.phone);
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.validateAddRecipientNotif(true);
});

test('Verified account can not add new recipient with different label, different name and same phone ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const recipient = {label:randomizer.RandomChar(), name:randomizer.RandomName(), phone:randomizer.RandomPhoneNumber()}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappRecipientProductPage.addRecipientViaForm(await recipient.label, await recipient.name, '08123456789');
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.validateAddRecipientNotif(false);
});

test('Validate checkbox all and per card recipient are inactive due to empty whatsapp quota ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_RESELLER_A_EMAIL'];
    const password = process.env[env+'_SAAS_RESELLER_A_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validateTabPenerimaNonEmptyState();
    await whatsappPromotionPage.validateWhatsappQuotaState(false);
    await whatsappPromotionPage.validateSelectAllRecipientCheckbox(false);
    await whatsappPromotionPage.validatePerCardRecipientCheckbox(false, 3);
});

test('Verified user able to download recipient list import ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial)', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappRecipientProductPage.downloadTemplateButton();
    await whatsappRecipientProductPage.validateSuccessNotifDownloadTemplate();
});

test('Verified user upload recipient file then get error fail notif due to same phone number ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial)', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappRecipientProductPage.validateUploadButtonVisible();
    await whatsappRecipientProductPage.uploadRecipientCSV('./utils/source-files/PromotionWhatsapp.csv');
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.validateUploadRecipientWarning('Kesalahan pada baris');
});

test('Verified user upload recipient file then get error warning notif due to wrong format ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial)', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappRecipientProductPage.validateUploadButtonVisible();
    await whatsappRecipientProductPage.uploadRecipientCSV('./utils/source-files/PromotionWhatsappWrongFormat.csv');
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.validateUploadRecipientNotif(false);
});

test('Validate unable sending broadcast after select some recipients and less than 3 products ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalRecipientToBroadcast(3);
    await whatsappPromotionPage.validateSelectedLabelAndRecipientTotal('3', '3');
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('shopee');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    await whatsappRecipientProductPage.validateMarketplaceProduct(10, 'shopee');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(2);
    await whatsappRecipientProductPage.validateBroadcastNowState(false);
});

test('Validate able sending broadcast after select all recipients on 3 products then cancel broadcasting ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalRecipientToBroadcast(5);
    await whatsappPromotionPage.validateSelectedLabelAndRecipientTotal('5', '5');
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('tokopedia');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    await whatsappRecipientProductPage.validateMarketplaceProduct(10, 'tokopedia');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(3);
    await whatsappRecipientProductPage.validateBroadcastNowState(true);
    await whatsappRecipientProductPage.clickBroadcastNowButton(false);
    await whatsappPromotionPage.validatePromosiWhatsappPage()
});

test('Validate able sending broadcast after select all recipients and on 3 products from Tokopedia then continue broadcasting ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial)', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalRecipientToBroadcast(5);
    await whatsappPromotionPage.validateSelectedLabelAndRecipientTotal('5', '5');
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('tokopedia');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    await whatsappRecipientProductPage.validateMarketplaceProduct(10, 'tokopedia');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(3);
    await whatsappRecipientProductPage.validateBroadcastNowState(true);
    await whatsappRecipientProductPage.clickBroadcastNowButton(true);
    await whatsappRecipientProductPage.validateSendBroadcastNowPage();
    await whatsappRecipientProductPage.validateSureSendNowButtonState(true);
    // These steps below do real sending Whatsapp and reduce Whatsapp Melaka quota
    // await whatsappRecipientProductPage.clickSureSendNowButton(true);
    // await whatsappPromotionPage.validatePromosiWhatsappPage();
    // await whatsappPromotionPage.validateSendBroadcastToRecipient(true);
});

test('Validate able sending broadcast after select all recipients and on 3 products from Shopee then continue broadcasting ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalRecipientToBroadcast(3);
    await whatsappPromotionPage.validateSelectedLabelAndRecipientTotal('3', '3');
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('shopee');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    await whatsappRecipientProductPage.validateMarketplaceProduct(10, 'shopee');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(3);
    await whatsappRecipientProductPage.validateBroadcastNowState(true);
    await whatsappRecipientProductPage.clickBroadcastNowButton(true);
    await whatsappRecipientProductPage.validateSendBroadcastNowPage();
    await whatsappRecipientProductPage.validateSureSendNowButtonState(true);
    // These steps below do real sending Whatsapp and reduce Whatsapp Melaka quota
    // await whatsappRecipientProductPage.clickSureSendNowButton(true);
    // await whatsappPromotionPage.validatePromosiWhatsappPage();
    // await whatsappPromotionPage.validateSendBroadcastToRecipient(true);
});

test.skip('Validate unable sending broadcast due to Whatsapp quota is 0 ( tags: @melaka-pw )', async ({page})=>
{
    const email = process.env[env+''];
    const password = process.env[env+''];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalRecipientToBroadcast(3);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast(3);
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('tokopedia');
    await whatsappRecipientProductPage.validateMarketplaceProduct(10, 'tokopedia');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(4)
    await whatsappRecipientProductPage.validateBroadcastNowState(true);
    await whatsappRecipientProductPage.clickBroadcastNowButton(true);
    await whatsappRecipientProductPage.validateSendBroadcastNowPage();
    await whatsappRecipientProductPage.validateSureSendNowButtonState(true);
    await whatsappRecipientProductPage.clickSureSendNowButton(true);
});
