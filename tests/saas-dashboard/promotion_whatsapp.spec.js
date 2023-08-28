const {test, expect} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
let env = process.env.ENV;
let saaSDashboard, landingPage, homePage, registerPage, loginPage, editProfilePage, journalPage, mailtrapPage, whatsappPage, whatsappPromotionPage,
whatsappRecipientProductPage,whatsappHistoryPage,whatsappBroadcastSettingPage,mpConnectionPage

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
    whatsappBroadcastSettingPage = saaSDashboard.getPromotionWhatsappBroadcastSettingPage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
});

test('Unverified account access promotion whatsapp ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1)', async ({page})=>
{
    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
});

test('Verified account validate Disclaimer Promosi Whatsapp ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1)', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp('visible');
});

test('Verified account do marketplace connection ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1)', async ({page})=>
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

test('Validate Promosi Whatsapp on Empty State ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1)', async ({page})=>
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

test('Validate Promosi Whatsapp on Non Empty State ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1 )', async ({page})=>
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
    await whatsappHistoryPage.validatePromotionHistoryCollapsed();
    await whatsappHistoryPage.clickDetailBroadcastHistory();
    await whatsappHistoryPage.validatePromotionHistoryExpanded();
});

test('Verified account can add new recipient with different label, different name and different phone then remove added recipient until removed ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const recipient = {label:randomizer.RandomChar(), name:randomizer.RandomName(), phone:'+628817572162'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validatePromosiWhatsappPage();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappRecipientProductPage.addRecipientViaForm(await recipient.label, await recipient.name, recipient.phone);
    await whatsappRecipientProductPage.validateSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.validateAddRecipientNotif(true);
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(false);
    let amount_recipient = await whatsappPromotionPage.amountRecipient(await recipient.label);
    await whatsappPromotionPage.lihatCertainLabel(await recipient.label);
    await whatsappPromotionPage.validateRecipientListPage(await recipient.label, amount_recipient, await recipient.name, recipient.phone);
    await whatsappPromotionPage.clickDeleteOnDaftarPenerima();
    await whatsappPromotionPage.validateDeleteRecipientPopup();
    await whatsappPromotionPage.deleteNowAllRecipient();
    await whatsappPromotionPage.validateSuccessDeleteRecipientNotif(await recipient.label);
    await whatsappPromotionPage.validateRecipientLabelNotExist();
});

test('Verified account can add new recipient with different label, same name and different phone then remove added recipient but cancelled then removed ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const recipient = {label:randomizer.RandomChar(), name:'Andi Budi', phone:randomizer.RandomRecipientPhone()}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappRecipientProductPage.addRecipientViaForm(await recipient.label, recipient.name, await recipient.phone);
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.validateAddRecipientNotif(true);
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(false);
    let amount_recipient = await whatsappPromotionPage.amountRecipient(await recipient.label);
    await whatsappPromotionPage.lihatCertainLabel(await recipient.label);
    await whatsappPromotionPage.validateRecipientListPage(await recipient.label, amount_recipient, recipient.name, await recipient.phone);
    await whatsappPromotionPage.clickDeleteOnDaftarPenerima();
    await whatsappPromotionPage.validateDeleteRecipientPopup();
    await whatsappPromotionPage.deleteButCancelAllRecipient();
    await whatsappPromotionPage.validateRecipientListPage(await recipient.label, amount_recipient, recipient.name, await recipient.phone);
    await whatsappPromotionPage.clickDeleteOnDaftarPenerima();
    await whatsappPromotionPage.deleteNowAllRecipient();
    await whatsappPromotionPage.validateSuccessDeleteRecipientNotif(await recipient.label);
});

test('Verified account can not add new recipient with different label, different name and same phone ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const recipient = {label:randomizer.RandomChar(), name:randomizer.RandomName()}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappRecipientProductPage.addRecipientViaForm(await recipient.label, await recipient.name, '0866123456');
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.validateAddRecipientNotif(false);
});

test('Validate checkbox all and per card recipient are inactive due to empty whatsapp quota ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1 )', async ({page})=>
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

test('Verified user able to download recipient list import ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1 )', async ({page})=>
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

test('Verified user upload recipient file then get error fail notif due to same phone number ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1 )', async ({page})=>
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

test('Verified user upload recipient file then get error warning notif due to wrong format ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1 )', async ({page})=>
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

test('Validate unable sending broadcast after select some recipients and less than 3 products ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(3);
    await whatsappPromotionPage.validateSelectedLabelRecipient('3');
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('shopee');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    await whatsappRecipientProductPage.validateMarketplaceProduct(10, 'shopee');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(2);
    await whatsappRecipientProductPage.validateBroadcastNowState(false);
});

test('Validate able sending broadcast after select all recipients on 3 products then cancel broadcasting ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.validateSelectedLabelRecipient('1');
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('tokopedia');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    await whatsappRecipientProductPage.validateMarketplaceProduct(10, 'tokopedia');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(3);
    await whatsappRecipientProductPage.validateBroadcastNowState(true);
    await whatsappRecipientProductPage.clickBroadcastNowButton(false);
    await whatsappPromotionPage.validatePromosiWhatsappPage()
});

test('Validate warning remaining quota if user send broadcast with remaining quota below recipient numbers ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    let remaining_quota = await whatsappPromotionPage.remainingQuota();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(3);
    await whatsappPromotionPage.validateSelectedLabelRecipient('3');
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('tokopedia');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    await whatsappRecipientProductPage.validateMarketplaceProduct(10, 'tokopedia');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(3);
    await whatsappRecipientProductPage.validateBroadcastNowState(true);
    await whatsappRecipientProductPage.clickBroadcastNowButton(true);
    await whatsappRecipientProductPage.validateRemainingQuotaOnBroadcastNowPage(remaining_quota);
    await whatsappRecipientProductPage.validateSendBroadcastNowPage();
    await whatsappRecipientProductPage.validateSureSendNowButtonState(true);
    // These steps below do real sending Whatsapp and reduce Whatsapp Melaka quota
    // await whatsappRecipientProductPage.clickSureSendNowButton(true);
    // await whatsappPromotionPage.validatePromosiWhatsappPage();
    // await whatsappPromotionPage.validateSendBroadcastToRecipient(true);
});

test('Validate able sending broadcast after select all recipients and on 3 products from Tokopedia then continue broadcasting ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.validateSelectedLabelRecipient('1');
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

test('Validate able sending broadcast after select all recipients and on 3 products from Shopee then continue broadcasting ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    let expect_reduced_quota = await whatsappPromotionPage.expectReducedWhatsappQuota();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.validateSelectedLabelRecipient('1');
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
    await whatsappRecipientProductPage.clickSureSendNowButton(true);
    await whatsappPromotionPage.validatePromosiWhatsappPage();
    await whatsappPromotionPage.validateSendBroadcastToRecipient(true);
    await homePage.clickKeluarMenu();
    await loginPage.verifySucessLogout();

    // Validate reduced Whatsapp quota
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateReducedWhatsappQuota(expect_reduced_quota);
});

test('Validate unable sending broadcast due to Whatsapp quota is 0 ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r1 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_RESELLER_A_EMAIL'];
    const password = process.env[env+'_SAAS_RESELLER_A_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validateSelectAllRecipientCheckbox(false);
    await whatsappPromotionPage.validatePerCardRecipientCheckbox(false, 3);
});

test('Validate empty state Riwayat Broadcast and Insight ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env+'_AJ_EMPTY_DATA_USERNAME'];
    const password = process.env[env+'_AJ_EMPTY_DATA_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickPromotionTab();
    await whatsappHistoryPage.validateRiwayatBroadcastEmptyOrNot(false);
    await whatsappHistoryPage.validateInsightEmptyOrNot(false);
});

test('Validate non empty state Riwayat Broadcast and Insight ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickPromotionTab();
    await whatsappHistoryPage.validateRiwayatBroadcastEmptyOrNot(true);
    await whatsappHistoryPage.validateInsightEmptyOrNot(true);
});


test('Validate recipient list elements ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env + '_CBMC_HIGH_SINGLE_EMAIL'];
    const password = process.env[env + '_CBMC_HIGH_SINGLE_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validateTabPenerimaNonEmptyState();
    let namaLabel = await whatsappPromotionPage.getNamaLabel(1);
    let numberDaftarPenerima = await whatsappPromotionPage.getNumberDaftarPenerima(1);
    await whatsappPromotionPage.clickLihatLabel(1);
    await whatsappPromotionPage.validateRecipientListElements(namaLabel, numberDaftarPenerima);
});

test('Validate recipient page less than 10 recipients ( tags: @melaka-pw @melaka-regression-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validateTabPenerimaNonEmptyState();
    await whatsappPromotionPage.clickLihatLabel(1);
    await whatsappPromotionPage.validateListRecipientCurrentPage('1');
    await whatsappPromotionPage.validateListRecipientArrowState('left', 'disabled');
    await whatsappPromotionPage.validateListRecipientArrowState('right', 'disabled');
});

test('Validate recipient page more than 10 recipients ( tags: @melaka-pw @melaka-regression-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.lihatCertainLabel('Label Recipient More Than 10');
    await whatsappPromotionPage.validateListRecipientCurrentPage('1');
    await whatsappPromotionPage.validateListRecipientArrowState('left', 'disabled');
    await whatsappPromotionPage.validateListRecipientArrowState('right', 'enabled');
    await whatsappPromotionPage.listRecipientClickArrow('right');
    await whatsappPromotionPage.validateListRecipientCurrentPage('2');
    await whatsappPromotionPage.validateListRecipientArrowState('left', 'enabled');
    await whatsappPromotionPage.validateListRecipientArrowState('right', 'disabled');
    await whatsappPromotionPage.listRecipientClickArrow('left');
    await whatsappPromotionPage.validateListRecipientCurrentPage('1');
    await whatsappPromotionPage.validateListRecipientArrowState('left', 'disabled');
    await whatsappPromotionPage.validateListRecipientArrowState('right', 'enabled');
});

test('Validate insight of masih bisa diimprove ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r2 )', async ({page})=> {
    const email = process.env[env + '_CBMC_LOW_SINGLE_EMAIL'];
    const password = process.env[env + '_CBMC_LOW_SINGLE_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickPromotionTab();
    await whatsappHistoryPage.validatePromotionHistoryCollapsed();
    await whatsappHistoryPage.clickDetailBroadcastHistory();
    await whatsappHistoryPage.validatePromotionHistoryExpanded();
    await whatsappHistoryPage.checkJumlahPenerimaNumber('1000 nomor');
    await whatsappHistoryPage.checkJumlahPesanTerkirim('80%');
    await whatsappHistoryPage.checkJumlahPesanDiterima('63%');
    await whatsappHistoryPage.checkJumlahLinkDibuka('0%');
    await whatsappHistoryPage.checkInsightDescriptionText('0.3% penerima pesan mengakses produk kamu setelah terkirim ke 80% dari 1000 penerima pesan.');
    await whatsappHistoryPage.checkInsightDescriptionStatus('Masih bisa diimprove');
});

test('Validate insight of cukup baik tingkatkan ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r2 )', async ({page})=> {
    const email = process.env[env + '_CBMC_MEDIUM_SINGLE_EMAIL'];
    const password = process.env[env + '_CBMC_MEDIUM_SINGLE_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickPromotionTab();
    await whatsappHistoryPage.validatePromotionHistoryCollapsed();
    await whatsappHistoryPage.clickDetailBroadcastHistory();
    await whatsappHistoryPage.validatePromotionHistoryExpanded();
    await whatsappHistoryPage.checkJumlahPenerimaNumber('1000 nomor');
    await whatsappHistoryPage.checkJumlahPesanTerkirim('80%');
    await whatsappHistoryPage.checkJumlahPesanDiterima('63%');
    await whatsappHistoryPage.checkJumlahLinkDibuka('2%');
    await whatsappHistoryPage.checkInsightDescriptionText('1.3% penerima pesan mengakses produk kamu setelah terkirim ke 80% dari 1000 penerima pesan.');
    await whatsappHistoryPage.checkInsightDescriptionStatus('Cukup baik tingkatkan');
});

test('Validate insight of performa campaign bagus ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r2 )', async ({page})=> {
    const email = process.env[env + '_CBMC_HIGH_SINGLE_EMAIL'];
    const password = process.env[env + '_CBMC_HIGH_SINGLE_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickPromotionTab();
    await whatsappHistoryPage.validatePromotionHistoryCollapsed();
    await whatsappHistoryPage.clickDetailBroadcastHistory();
    await whatsappHistoryPage.validatePromotionHistoryExpanded();
    await whatsappHistoryPage.checkJumlahPenerimaNumber('1001 nomor');
    await whatsappHistoryPage.checkJumlahPesanTerkirim('80%');
    await whatsappHistoryPage.checkJumlahPesanDiterima('62%');
    await whatsappHistoryPage.checkJumlahLinkDibuka('20%');
    await whatsappHistoryPage.checkInsightDescriptionText('12.5% penerima pesan mengakses produk kamu setelah terkirim ke 80% dari 1001 penerima pesan.');
    await whatsappHistoryPage.checkInsightDescriptionStatus('Performa campaign bagus');
});

test('Update pengaturan broadcast then do batal ( tags: @melaka-pw @melaka-regression-pw-parallel @r2 )', async ({page})=> {
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validatePromosiWhatsappPage()
    await whatsappPromotionPage.validateTabPenerimaNonEmptyState();
    await whatsappPromotionPage.clickPromotionTab();
    await whatsappHistoryPage.validatePromotionInsight();
    await whatsappHistoryPage.clickPengaturanBroadcast();
    await whatsappBroadcastSettingPage.validatePengaturanBroadcastPage();
    // await whatsappBroadcastSettingPage.validateBroadcastNumberEmpty(); release 3
    await whatsappBroadcastSettingPage.validateSelectedPengaturanBrodcastTemplate('Nona ID');
    await whatsappBroadcastSettingPage.validatePengaturanBroadcastSimpanBatalState();
    // await whatsappBroadcastSettingPage.inputNomorBroadcast('081234567890'); release 3
    await whatsappBroadcastSettingPage.selectPengaturanBroadcastTemplate('NonaRara Batik');
    await whatsappBroadcastSettingPage.selectPengaturanBroadcastBatal();
    await whatsappHistoryPage.validatePromotionInsight();
    await whatsappHistoryPage.clickPengaturanBroadcast();
    await whatsappBroadcastSettingPage.validatePengaturanBroadcastPage();
    // await whatsappBroadcastSettingPage.validateBroadcastNumberEmpty(); release 3
    await whatsappBroadcastSettingPage.validateSelectedPengaturanBrodcastTemplate('Nona ID');
    await whatsappBroadcastSettingPage.validatePengaturanBroadcastSimpanBatalState();
});

test('Not input phone number on pengaturan broadcast then do simpan ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r2 )', async ({page})=> {
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validatePromosiWhatsappPage()
    await whatsappPromotionPage.validateTabPenerimaNonEmptyState();
    await whatsappPromotionPage.clickPromotionTab();
    await whatsappHistoryPage.validatePromotionInsight();
    await whatsappHistoryPage.clickPengaturanBroadcast();
    await whatsappBroadcastSettingPage.validatePengaturanBroadcastPage();
    // await whatsappBroadcastSettingPage.validateBroadcastNumberEmpty(); release 3
    await whatsappBroadcastSettingPage.validateSelectedPengaturanBrodcastTemplate('Nona ID');
    await whatsappBroadcastSettingPage.validatePengaturanBroadcastSimpanBatalState();
    await whatsappBroadcastSettingPage.selectPengaturanBroadcastTemplate('NonaRara Batik');
    await whatsappBroadcastSettingPage.selectPengaturanBroadcastSimpan();
    await whatsappPromotionPage.validateSaveBroadcastSetting(true);
    await whatsappHistoryPage.validatePromotionInsight();
    await whatsappHistoryPage.clickPengaturanBroadcast();
    await whatsappBroadcastSettingPage.validatePengaturanBroadcastPage();
    // await whatsappBroadcastSettingPage.validateBroadcastNumberEmpty(); release 3
    await whatsappBroadcastSettingPage.validateSelectedPengaturanBrodcastTemplate('NonaRara Batik');
    await whatsappBroadcastSettingPage.validatePengaturanBroadcastSimpanBatalState();
    await whatsappBroadcastSettingPage.selectPengaturanBroadcastTemplate('Nona ID');
    await whatsappBroadcastSettingPage.selectPengaturanBroadcastSimpan();
    await whatsappPromotionPage.validateSaveBroadcastSetting(true);
});

// Should be for release 3
test.skip('Validate recipients are shared with other Melaka accounts ( tags: @melaka-pw @r2 )', async ({page})=>
{
    const email_recipient_1 = process.env[env+'_CBMC_MEDIUM_SINGLE_EMAIL'];
    const password_recipient_1 = process.env[env+'_CBMC_MEDIUM_SINGLE_PASSWORD'];
    const email_recipient_2 = process.env[env + '_CBMC_HIGH_SINGLE_EMAIL'];
    const password_recipient_2 = process.env[env + '_CBMC_HIGH_SINGLE_PASSWORD'];
    const recipient_label = {label:randomizer.RandomChar()};
    const recipient_name_1 = {name:randomizer.RandomName()};
    const recipient_name_2 = {name:randomizer.RandomName()};
    const recipient_phone = {phone:randomizer.RandomRecipientPhone()}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email_recipient_1, password_recipient_1);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappRecipientProductPage.addRecipientViaForm(await recipient_label.label, await recipient_name_1.name, await recipient_phone.phone);
    await whatsappRecipientProductPage.validateSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.validateAddRecipientNotif(true);
    await homePage.clickKeluarMenu();
    await loginPage.verifySucessLogout();

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email_recipient_2, password_recipient_2);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickTambahPenerimaButton();
    await whatsappRecipientProductPage.addRecipientViaForm(await recipient_label.label, await recipient_name_2.name, await recipient_phone.phone);
    await whatsappRecipientProductPage.validateSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(true);
    await whatsappRecipientProductPage.validateAddRecipientNotif(true);
    await whatsappRecipientProductPage.clickSaveAndAddNewButton(false);
    await whatsappPromotionPage.validateTabPenerimaNonEmptyState();
    await whatsappPromotionPage.lihatCertainLabel(await recipient_label.label);
    await whatsappPromotionPage.validateRecipientSharedWithOtherState(true, await recipient_phone.phone);
});

// Should be for release 3
test.skip('Validate recipients are not shared with other Melaka accounts ( tags: @melaka-pw @r3 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.validateTabPenerimaNonEmptyState();
    await whatsappPromotionPage.clickLihatLabel(1);
    await whatsappPromotionPage.validateRecipientSharedWithOtherState(false);
});

test('Validate search exact name product broadcast from shopee ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('shopee');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    await whatsappRecipientProductPage.searchProductBroadcast('auto multi ended 03');
    await whatsappRecipientProductPage.validateProductBroadcastName(1, 'auto multi ended 03');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(1);
    await whatsappRecipientProductPage.validateProductBroadcastSelectedState(true, 1);
});

test('Validate search exact name product broadcast from tokopedia ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('tokopedia');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    await whatsappRecipientProductPage.searchProductBroadcast('tokped auto 231001');
    await whatsappRecipientProductPage.validateProductBroadcastName(1, 'tokped auto 231001');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(1);
    await whatsappRecipientProductPage.validateProductBroadcastSelectedState(true, 1);
});

test('Validate search similar name product broadcast from shopee ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('shopee');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    await whatsappRecipientProductPage.searchProductBroadcast('auto multi');
    await whatsappRecipientProductPage.validateProductBroadcastName(2, 'auto multi');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(2);
    await whatsappRecipientProductPage.validateProductBroadcastSelectedState(true, 2);
});

test('Validate search similar name product broadcast from tokopedia ( tags: @melaka-pw @melaka-regression-pw-parallel @melaka-smoke-test-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('tokopedia');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    await whatsappRecipientProductPage.searchProductBroadcast('tokped auto 22');
    await whatsappRecipientProductPage.validateProductBroadcastName(2, 'tokped auto 22');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(2);
    await whatsappRecipientProductPage.validateProductBroadcastSelectedState(true, 2);
});

test('Validate search some text word inside full text word product ( tags: @melaka-pw @melaka-regression-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('tokopedia');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    await whatsappRecipientProductPage.searchProductBroadcast('oped');
    await whatsappRecipientProductPage.validateProductBroadcastName(1, 'tempat sampah terpilah tokopedia');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(1);
    await whatsappRecipientProductPage.validateProductBroadcastSelectedState(true, 1);
});

test('Validate product broadcast name not found ( tags: @melaka-pw @melaka-regression-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('shopee');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    await whatsappRecipientProductPage.searchProductBroadcast('zenix mahal sekali');
    await whatsappRecipientProductPage.validateProductBroadcastNameNotFound();
});

test.skip('Validate broadcast to valid and invalid recipient ( tags: @melaka-pw @r1 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectCertainLabel('Label Banten 1');
    await whatsappPromotionPage.selectCertainLabel('Label Failed');
    await whatsappPromotionPage.validateSelectedLabelRecipient('2');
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
    await whatsappRecipientProductPage.clickSureSendNowButton(true);
    await whatsappPromotionPage.validatePromosiWhatsappPage();
    await whatsappPromotionPage.validateSendBroadcastToRecipient(true);
    await homePage.clickKeluarMenu();
    await loginPage.verifySucessLogout();
    // Validate jumlah pesan terkirim should be 50% (for 1 valid recipient and 1 invalid recipient)
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickPromotionTab();
    await whatsappHistoryPage.validatePromotionHistoryCollapsed();
    await whatsappHistoryPage.clickDetailBroadcastHistory();
    await whatsappHistoryPage.validatePromotionHistoryExpanded();
    await whatsappHistoryPage.checkJumlahPenerimaNumber('2 nomor');
    await whatsappHistoryPage.checkJumlahPesanTerkirim('50%');
});

//Skeleton for multiple connection
test('Validate product shown for multiple shopee account if melaka dashboard only connect for shopee only ( tags: @melaka-multi-connection-cbmc )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('shopee');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    // Validate product from first shopee account shown
    await whatsappRecipientProductPage.searchProductBroadcast('Shopee product account 1');
    await whatsappRecipientProductPage.validateProductBroadcastName(1, 'Shopee product account 1');
    // Validate product from second shopee account shown
    await whatsappRecipientProductPage.searchProductBroadcast('Shopee product account 2');
    await whatsappRecipientProductPage.validateProductBroadcastName(1, 'Shopee product account 2');
    // Validate product from third shopee account shown
    await whatsappRecipientProductPage.searchProductBroadcast('Shopee product account 3');
    await whatsappRecipientProductPage.validateProductBroadcastName(1, 'Shopee product account 3');
    // Validate product from tokopedia account not shown
    await whatsappRecipientProductPage.searchProductBroadcast('Tokopedia product account 1');
    await whatsappRecipientProductPage.validateProductBroadcastNameNotFound();
    // Validate product from tiktok account not shown
    await whatsappRecipientProductPage.searchProductBroadcast('Tiktok product account 1');
    await whatsappRecipientProductPage.validateProductBroadcastNameNotFound();
});

test('Validate product shown for multiple tokopedia account if melaka dashboard only connect for tokopedia only ( tags: @melaka-multi-connection-cbmc )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('tokopedia');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    // Validate product from first tokopedia account shown
    await whatsappRecipientProductPage.searchProductBroadcast('Tokopedia product account 1');
    await whatsappRecipientProductPage.validateProductBroadcastName(1, 'Tokopedia product account 1');
    // Validate product from second tokopedia account shown
    await whatsappRecipientProductPage.searchProductBroadcast('Tokopedia product account 2');
    await whatsappRecipientProductPage.validateProductBroadcastName(1, 'Tokopedia product account 2');
    // Validate product from third tokopedia account shown
    await whatsappRecipientProductPage.searchProductBroadcast('Tokopedia product account 3');
    await whatsappRecipientProductPage.validateProductBroadcastName(1, 'Tokopedia product account 3');
    // Validate product from shopee account not shown
    await whatsappRecipientProductPage.searchProductBroadcast('Shopee product account 1');
    await whatsappRecipientProductPage.validateProductBroadcastNameNotFound();
    // Validate product from tiktok account not shown
    await whatsappRecipientProductPage.searchProductBroadcast('Tiktok product account 1');
    await whatsappRecipientProductPage.validateProductBroadcastNameNotFound();
});

test('Validate product shown for multiple tiktok account if melaka dashboard only connect for tiktok only ( tags: @melaka-multi-connection-cbmc )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('shopee');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    // Validate product from first shopee account shown
    await whatsappRecipientProductPage.searchProductBroadcast('Tiktok product account 1');
    await whatsappRecipientProductPage.validateProductBroadcastName(1, 'Tiktok product account 1');
    // Validate product from second shopee account shown
    await whatsappRecipientProductPage.searchProductBroadcast('Tiktok product account 2');
    await whatsappRecipientProductPage.validateProductBroadcastName(1, 'Tiktok product account 2');
    // Validate product from third shopee account shown
    await whatsappRecipientProductPage.searchProductBroadcast('Tiktok product account 3');
    await whatsappRecipientProductPage.validateProductBroadcastName(1, 'Tiktok product account 3');
    // Validate product from tokopedia account not shown
    await whatsappRecipientProductPage.searchProductBroadcast('Shopee product account 1');
    await whatsappRecipientProductPage.validateProductBroadcastNameNotFound();
    // Validate product from tiktok account not shown
    await whatsappRecipientProductPage.searchProductBroadcast('Tokopedia product account 1');
    await whatsappRecipientProductPage.validateProductBroadcastNameNotFound();
});

test('Validate product from all marketplace tokopedia shop connected will shown when user choose tokopedia marketplace ( tags: @melaka-pw @multi-connection @melaka-smoke-test-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('tokopedia');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    // Search product tokped from main account
    await whatsappRecipientProductPage.searchProductBroadcast('tokped auto 221001');
    await whatsappRecipientProductPage.validateProductBroadcastName(1, 'tokped auto 221001');
    // Search product tokped from second account (Comment due to tokopedia only connect to sandbox account)
    // await whatsappRecipientProductPage.searchProductBroadcast('auto kaos 862302');
    // await whatsappRecipientProductPage.validateProductBroadcastName(1, 'auto kaos 862302');
    // Search product tokped from third account
    // await whatsappRecipientProductPage.searchProductBroadcast('tokped auto 221001');
    // await whatsappRecipientProductPage.validateProductBroadcastName(1, 'tokped auto 221001');
});

test('Validate product from all marketplace shopee shop connected will shown when user choose shopee marketplace ( tags: @melaka-pw @multi-connection @melaka-smoke-test-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'];
    const password = process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('shopee');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    // Search product shopee from main account
    await whatsappRecipientProductPage.searchProductBroadcast('hype 19 - Jam mainan anak');
    await whatsappRecipientProductPage.validateProductBroadcastName(1, 'hype 19 - jam mainan anak');
    // Search product shopee from second account
    await whatsappRecipientProductPage.searchProductBroadcast('hype 11 - botol tumbler 23082301');
    await whatsappRecipientProductPage.validateProductBroadcastName(1, 'hype 11 - botol tumbler 23082301');
    // Search product shopee that not connect to this melaka account
    await whatsappRecipientProductPage.searchProductBroadcast('tong kuning');
    await whatsappRecipientProductPage.validateProductBroadcastNameNotFound();
});

test('[Defect SAAS-8916] Validate marketplace dropdown list shown and not duplicate when shopee multi shop connected ( tags: @melaka-pw @multi-connection @melaka-regression-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'];
    const password = process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    // Validate dropdownlist marketplace not duplicate for shopee
    await whatsappRecipientProductPage.validateDropdownlistOnlyForMarketplaceConnected('shopee');
    // Validate dropdownlist marketplace not duplicate for tiktok
    await whatsappRecipientProductPage.validateDropdownlistOnlyForMarketplaceConnected('tiktok');
    // Validate dropdownlist marketplace not shown for tokopedia
    await whatsappRecipientProductPage.validateDropdownlistOnlyForMarketplaceNotConnected('tokopedia');
});

test('Validate marketplace dropdown list shown and when only single shopee shop connected ( tags: @melaka-pw @multi-connection @melaka-smoke-test-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env+'_EMAIL_NO_MISSION'];
    const password = process.env[env+'_PASSWORD_NO_MISSION'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    // Validate dropdownlist marketplace not duplicate
    await whatsappRecipientProductPage.validateDropdownlistOnlyForMarketplaceConnected('shopee');
});

test('Validate marketplace dropdown list shown and when only single shopee tokopedia and tiktokshop connected ( tags: @melaka-pw @multi-connection @melaka-smoke-test-pw-parallel @r2 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(1);
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    // Validate dropdownlist marketplace for shopee shown
    await whatsappRecipientProductPage.validateDropdownlistOnlyForMarketplaceConnected('shopee');
    // Validate dropdownlist marketplace for tokopedia shown
    await whatsappRecipientProductPage.validateDropdownlistOnlyForMarketplaceConnected('tokopedia');
    // Validate dropdownlist marketplace for tiktok shown
    await whatsappRecipientProductPage.validateDropdownlistOnlyForMarketplaceConnected('tiktok');
});
