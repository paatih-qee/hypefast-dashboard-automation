const {test, expect} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {RandomChar, RandomName, RandomPhoneNumber} = require("../../helper/randomizer_user_saas");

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

test.skip('Unverified account access promotion whatsapp ( tags: @melaka-pw )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_UNVERIFIED_USER_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_UNVERIFIED_USER_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
});

test.skip('Verified account validate Dislaimer Promosi Whatsapp ( tags: @melaka-pw )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_UNCONNECTED_USER_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_UNCONNECTED_USER_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
});

test.skip('Verified account do marketplace connection ( tags: @melaka-pw )', async ({page})=>
{
    const email = process.env[env+'_EMAIL_NO_CONNECTION'];
    const password = process.env[env+'_PASSWORD_NO_CONNECTION'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validateMarketplaceConnection();
    await whatsappPromotionPage.clickMarketplaceConnectionButton();
    await mpConnectionPage.verifyNoMarketplaceConnected();
});

test.skip('Validate Promosi Whatsapp on Empty State ( tags: @melaka-pw )', async ({page})=>
{
    const email = process.env[env+''];
    const password = process.env[env+''];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validatePromosiWhatsappPage();
    await whatsappPromotionPage.validateTabPenerimaEmptyState();
    await whatsappPromotionPage.clickPromotionTab();
    await whatsappHistoryPage.validatePromotionHistoryEmptyState();
});

test.skip('Validate Promosi Whatsapp on Non Empty State ( tags: @melaka-pw )', async ({page})=>
{
    const email = process.env[env+''];
    const password = process.env[env+''];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validatePromosiWhatsappPage();
    await whatsappPromotionPage.validateTabPenerimaEmptyState();
    await whatsappPromotionPage.clickPromotionTab();
    await whatsappHistoryPage.validatePromotionInsight();
    await whatsappHistoryPage.validatePromotionHistoryCollapsed();
    await whatsappHistoryPage.clickDetailBroadcastHistory();
    await whatsappHistoryPage.validatePromotionHistoryExpanded();
});

test.skip('Verified account can add new recipient with different label, different name and different phone ( tags: @melaka-pw )', async ({page})=>
{
    const email = process.env[env+''];
    const password = process.env[env+''];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validatePromosiWhatsappPage();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappRecipientProductPage.addRecipientViaForm(RandomChar, RandomName, RandomPhoneNumber);
    await whatsappRecipientProductPage.validateSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.validateAddRecipientPage();
    await whatsappRecipientProductPage.validateAddRecipientNotif(true)
});

test.skip('Verified account can add new recipient with different label, same name and different phone ( tags: @melaka-pw )', async ({page})=>
{
    const email = process.env[env+''];
    const password = process.env[env+''];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validatePromosiWhatsappPage();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappRecipientProductPage.addRecipientViaForm(RandomChar, 'Andi Budi', RandomPhoneNumber);
    await whatsappRecipientProductPage.validateAddRecipientPage();
    await whatsappRecipientProductPage.validateSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.validateAddRecipientPage();
    await whatsappRecipientProductPage.validateAddRecipientNotif(true);
});

test.skip('Verified account can not add new recipient with different label, different name and same phone ( tags: @melaka-pw )', async ({page})=>
{
    const email = process.env[env+''];
    const password = process.env[env+''];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validatePromosiWhatsappPage();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappRecipientProductPage.addRecipientViaForm(RandomChar, RandomName, '08123456789');
    await whatsappRecipientProductPage.validateAddRecipientPage();
    await whatsappRecipientProductPage.validateSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.validateAddRecipientPage();
    await whatsappRecipientProductPage.validateAddRecipientNotif(false);
});

test.skip('Validate checkbox all and per card recipient are inactive due to empty whatsapp quota ( tags: @melaka-pw )', async ({page})=>
{
    const email = process.env[env+''];
    const password = process.env[env+''];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validatePromosiWhatsappPage();
    await whatsappPromotionPage.validateTabPenerimaNonEmptyState();
    await whatsappPromotionPage.validateWhatsappQuotaState(false);
    await whatsappPromotionPage.validateSelectAllRecipientCheckbox(false);
    await whatsappPromotionPage.validatePerCardRecipientCheckbox(false, 10);
});

test.skip('Verified user able to download recipient list import ( tags: @melaka-pw)', async ({page})=>
{
    const email = process.env[env+''];
    const password = process.env[env+''];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validatePromosiWhatsappPage();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappPromotionPage.downloadTemplateButton();
    await whatsappPromotionPage.validateSuccessNotifDownloadTemplate();
    await whatsappPromotionPage.validateInfoAlreadyDownloadTemplate();
});

test.skip('Verified user upload recipient file then get error fail notif due to same phone number ( tags: @melaka-pw)', async ({page})=>
{
    const email = process.env[env+''];
    const password = process.env[env+''];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validatePromosiWhatsappPage();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappPromotionPage.uploadRecipientCSV('./utils/source-files/PromotionWhatsapp.csv')
    await whatsappPromotionPage.validateUploadRecipientNotif(false);
});

test.skip('Verified user upload recipient file then get error warning notif due to wrong format ( tags: @melaka-pw)', async ({page})=>
{
    const email = process.env[env+''];
    const password = process.env[env+''];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validatePromosiWhatsappPage();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappPromotionPage.uploadRecipientCSV('./utils/source-files/PromotionWhatsapp.txt')
    await whatsappPromotionPage.validateUploadRecipientWarning('wrong format');
});

test.skip('Validate unable sending broadcast after select some recipients and less than 3 products ( tags: @melaka-pw )', async ({page})=>
{
    const email = process.env[env+''];
    const password = process.env[env+''];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalRecipientToBroadcast(3);
    await whatsappPromotionPage.validateSelectedLabelAndRecipientTotal(3, 3);
    await whatsappRecipientProductPage.validateMarketplaceProduct(10, 'shopee');
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('shopee');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(2);
    await whatsappRecipientProductPage.validateBroadcastNowState(false);
});

test.skip('Validate able sending broadcast after select all recipients and same or more than 3 products then cancel broadcasting ( tags: @melaka-pw )', async ({page})=>
{
    const email = process.env[env+''];
    const password = process.env[env+''];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validateWhatsappQuotaState(true);
    await whatsappPromotionPage.selectAllRecipient();
    await whatsappPromotionPage.validateSelectedLabelAndRecipientTotal(10, 10);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('tokopedia');
    await whatsappRecipientProductPage.validateMarketplaceProduct(10, 'tokopedia');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(3)
    await whatsappRecipientProductPage.validateBroadcastNowState(true);
    await whatsappRecipientProductPage.clickBroadcastNowButton(false);
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
});

test.skip('Validate able sending broadcast after select all recipients and same or more than 3 products from Tokopedia then continue broadcasting ( tags: @melaka-pw )', async ({page})=>
{
    const email = process.env[env+''];
    const password = process.env[env+''];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validateWhatsappQuotaState(true);
    await whatsappPromotionPage.selectTotalRecipientToBroadcast(3);
    await whatsappPromotionPage.validateSelectedLabelAndRecipientTotal(3, 3);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('tokopedia');
    await whatsappRecipientProductPage.validateMarketplaceProduct(10, 'tokopedia');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(4)
    await whatsappRecipientProductPage.validateBroadcastNowState(true);
    await whatsappRecipientProductPage.clickBroadcastNowButton(true);
    await whatsappRecipientProductPage.validateSendBroadcastNowPage();
    await whatsappRecipientProductPage.validateSureSendNowButtonState(true);
    // These steps below do real sending Whatsapp and reduce Whatsapp Melaka quota
    // await whatsappRecipientProductPage.clickSureSendNowButton(true);
    // await whatsappPromotionPage.validatePromosiWhatsappPage();
    // await whatsappPromotionPage.validateSendBroadcastToRecipient(true);
});

test.skip('Validate able sending broadcast after select all recipients and same or more than 3 products from Shopee then continue broadcasting ( tags: @melaka-pw )', async ({page})=>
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
    await whatsappPromotionPage.validateSelectedLabelAndRecipientTotal(3, 3);
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('shopee');
    await whatsappRecipientProductPage.validateMarketplaceProduct(10, 'shopee');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(4)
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
    // These steps below to test failed Whatsapp sending due to Whatsapp quota is 0
    await whatsappRecipientProductPage.clickSureSendNowButton(true);
    await whatsappPromotionPage.validatePromosiWhatsappPage();
    await whatsappPromotionPage.validateSendBroadcastToRecipient(false);
});
