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
    whatsappBroadcastSettingPage = saaSDashboard.getPromotionWhatsappBroadcastSettingPage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    env = process.env.ENV;
});

test('Unverified account access promotion whatsapp ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1)', async ({page})=>
{
    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
});

test('Verified account validate Disclaimer Promosi Whatsapp ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1)', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.validateDisclaimerPromosiWhatsapp('visible');
});

test('Verified account do marketplace connection ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1)', async ({page})=>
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

test('Validate Promosi Whatsapp on Empty State ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1)', async ({page})=>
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

test('Validate Promosi Whatsapp on Non Empty State ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1 )', async ({page})=>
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

test('Verified account can add new recipient with different label, different name and different phone ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1 )', async ({page})=>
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

test('Verified account can add new recipient with different label, same name and different phone ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1 )', async ({page})=>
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

test('Verified account can not add new recipient with different label, different name and same phone ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1 )', async ({page})=>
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

test('Validate checkbox all and per card recipient are inactive due to empty whatsapp quota ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1 )', async ({page})=>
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

test('Verified user able to download recipient list import ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1 )', async ({page})=>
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

test('Verified user upload recipient file then get error fail notif due to same phone number ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1 )', async ({page})=>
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

test('Verified user upload recipient file then get error warning notif due to wrong format ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1 )', async ({page})=>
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

test('Validate unable sending broadcast after select some recipients and less than 3 products ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1 )', async ({page})=>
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

test('Validate able sending broadcast after select all recipients on 3 products then cancel broadcasting ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(5);
    await whatsappPromotionPage.validateSelectedLabelRecipient('5');
    await whatsappPromotionPage.clickSelectRecipientForBroadcast();
    await whatsappRecipientProductPage.selectMarketplaceToBroadcastProduct('tokopedia');
    await whatsappRecipientProductPage.validateAddProductBroadcastPage();
    await whatsappRecipientProductPage.validateMarketplaceProduct(10, 'tokopedia');
    await whatsappRecipientProductPage.selectTotalProductToBroadcast(3);
    await whatsappRecipientProductPage.validateBroadcastNowState(true);
    await whatsappRecipientProductPage.clickBroadcastNowButton(false);
    await whatsappPromotionPage.validatePromosiWhatsappPage()
});

test('Validate able sending broadcast after select all recipients and on 3 products from Tokopedia then continue broadcasting ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    await whatsappPromotionPage.selectTotalLabelRecipientToBroadcast(5);
    await whatsappPromotionPage.validateSelectedLabelRecipient('5');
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

test('Validate able sending broadcast after select all recipients and on 3 products from Shopee then continue broadcasting ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionWhatsappMenu();
    await whatsappPromotionPage.clickAgreeDisclaimerPromosiWhatsapp();
    let expect_reduced_quota = await whatsappPromotionPage.expectReducedWhatsappQuota(1);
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
    await whatsappPromotionPage.validateReducedWhatsappQuota(expect_reduced_quota);
});

test('Validate unable sending broadcast due to Whatsapp quota is 0 ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r1 )', async ({page})=>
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

test('Defect SAAS-6990 - Validate empty state Riwayat Broadcast and Insight ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r2 )', async ({page})=>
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
    await whatsappHistoryPage.validateInsightEmptyOrNot(false); // Defect SAAS-6990
});

test('Validate non empty state Riwayat Broadcast and Insight ( tags: @melaka-pw @melaka-regression-pw-serial @melaka-smoke-test-pw-serial @r2 )', async ({page})=>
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


test.skip('Validate recipient list elements ( tags: @melaka-pw @r2 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD'];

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

test.skip('Validate recipient page less than 10 recipients ( tags: @melaka-pw @r2 )', async ({page})=>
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

test.skip('Validate recipient page more than 10 recipients ( tags: @melaka-pw @r2 )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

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
    await whatsappPromotionPage.validateListRecipientArrowState('right', 'enabled');
    await whatsappPromotionPage.listRecipientClickArrow('right');
    await whatsappPromotionPage.validateListRecipientCurrentPage('2');
    await whatsappPromotionPage.validateListRecipientArrowState('left', 'enabled');
    await whatsappPromotionPage.validateListRecipientArrowState('right', 'enabled');
    await whatsappPromotionPage.listRecipientClickArrow('left');
    await whatsappPromotionPage.validateListRecipientCurrentPage('1');
    await whatsappPromotionPage.validateListRecipientArrowState('left', 'disabled');
    await whatsappPromotionPage.validateListRecipientArrowState('right', 'enabled');
});

test.skip('Validate insight of masih bisa diimprove ( tags: @melaka-pw @r2 )', async ({page})=> {
    const email = process.env[env + '_SAAS_DASHBOARD_CBMC_LOW_EMAIL'];
    const password = process.env[env + '_SAAS_DASHBOARD_CBMC_LOW_PASSWORD'];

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
    await whatsappHistoryPage.checkJumlahPenerimaNumber('1000');
    await whatsappHistoryPage.checkJumlahPesanTerkirim('100%');
    await whatsappHistoryPage.checkJumlahPesanDiterima('100%');
    await whatsappHistoryPage.checkJumlahLinkDibuka('0.4%');
    await whatsappHistoryPage.checkInsightDescriptionText('0.4% penerima pesan mengakses produk kamu setelah terkirim ke 100% dari 1000 penerima pesan.');
    await whatsappHistoryPage.checkInsightDescriptionStatus('Masih bisa diimprove');
});

test.skip('Validate insight of cukup baik tingkatkan ( tags: @melaka-pw @r2 )', async ({page})=> {
    const email = process.env[env + '_SAAS_DASHBOARD_CBMC_MIDDLE_EMAIL'];
    const password = process.env[env + '_SAAS_DASHBOARD_CBMC_MIDDLE_PASSWORD'];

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
    await whatsappHistoryPage.checkJumlahPenerimaNumber('100');
    await whatsappHistoryPage.checkJumlahPesanTerkirim('100%');
    await whatsappHistoryPage.checkJumlahPesanDiterima('100%');
    await whatsappHistoryPage.checkJumlahLinkDibuka('1%');
    await whatsappHistoryPage.checkInsightDescriptionText('1% penerima pesan mengakses produk kamu setelah terkirim ke 100% dari 100 penerima pesan.');
    await whatsappHistoryPage.checkInsightDescriptionStatus('Cukup baik tingkatkan');
});

test.skip('Validate insight of performa campaign bagus ( tags: @melaka-pw @r2 )', async ({page})=> {
    const email = process.env[env + '_SAAS_DASHBOARD_CBMC_HIGH_EMAIL'];
    const password = process.env[env + '_SAAS_DASHBOARD_CBMC_HIGH_PASSWORD'];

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
    await whatsappHistoryPage.checkJumlahPenerimaNumber('50');
    await whatsappHistoryPage.checkJumlahPesanTerkirim('80%');
    await whatsappHistoryPage.checkJumlahPesanDiterima('100%');
    await whatsappHistoryPage.checkJumlahLinkDibuka('2.5%');
    await whatsappHistoryPage.checkInsightDescriptionText('2.5% penerima pesan mengakses produk kamu setelah terkirim ke 80% dari 50 penerima pesan.');
    await whatsappHistoryPage.checkInsightDescriptionStatus('Performa campaign bagus');
});

test.skip('Update pengaturan broadcast then do batal ( tags: @melaka-pw @r2 )', async ({page})=> {
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']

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
    await whatsappBroadcastSettingPage.validateBroadcastNumberEmpty();
    await whatsappBroadcastSettingPage.validateSelectedPengaturanBrodcastTemplate('Hi We Are wibu');
    await whatsappBroadcastSettingPage.validatePengaturanBroadcastSimpanBatalState();
    await whatsappBroadcastSettingPage.inputNomorBroadcast('081234567890');
    await whatsappBroadcastSettingPage.selectPengaturanBroadcastTemplate('Bersahabat');
    await whatsappBroadcastSettingPage.selectPengaturanBroadcastBatal();
    await whatsappHistoryPage.validatePromotionInsight();
    await whatsappHistoryPage.clickPengaturanBroadcast();
    await whatsappBroadcastSettingPage.validatePengaturanBroadcastPage();
    await whatsappBroadcastSettingPage.validateBroadcastNumberEmpty();
    await whatsappBroadcastSettingPage.validateSelectedPengaturanBrodcastTemplate('Hi We Are wibu');
    await whatsappBroadcastSettingPage.validatePengaturanBroadcastSimpanBatalState();
});

test.skip('Not input phone number on pengaturan broadcast then do simpan ( tags: @melaka-pw @r2 )', async ({page})=> {
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']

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
    await whatsappBroadcastSettingPage.validateBroadcastNumberEmpty();
    await whatsappBroadcastSettingPage.validateSelectedPengaturanBrodcastTemplate('Hi We Are wibu');
    await whatsappBroadcastSettingPage.validatePengaturanBroadcastSimpanBatalState();
    await whatsappBroadcastSettingPage.selectPengaturanBroadcastTemplate('Bersahabat');
    await whatsappBroadcastSettingPage.selectPengaturanBroadcastSimpan();
    await whatsappHistoryPage.validatePromotionInsight();
    await whatsappHistoryPage.clickPengaturanBroadcast();
    await whatsappBroadcastSettingPage.validatePengaturanBroadcastPage();
    await whatsappBroadcastSettingPage.validateBroadcastNumberEmpty();
    await whatsappBroadcastSettingPage.validateSelectedPengaturanBrodcastTemplate('Bersahabat');
    await whatsappBroadcastSettingPage.validatePengaturanBroadcastSimpanBatalState();
});

