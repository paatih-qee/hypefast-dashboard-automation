const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    SaasDashboard = new SaaSDashboard(page);
    env = process.env.ENV;
    landingPage = SaasDashboard.getLandingPage();
    loginPage = SaasDashboard.getLoginPage();
    homePage = SaasDashboard.getHomePage();
    editProfilePage = SaasDashboard.getEditProfilePage();
    await landingPage.goToLandingpage();
    mpConnectionPage = SaasDashboard.getMarketplaceConnectionPage();
    managementInventoryProductListPage = SaasDashboard.getManagementInventoryProductListPage();
    myOrderPage = SaasDashboard.getMyOrderPage();
    journalPage = SaasDashboard.getAccountingJournalPage();
    customerDemographyPage = SaasDashboard.getCustomerAnalysis_DemographyPage();
    eventListPage = SaasDashboard.getEventListPage();
});

test('Landingpage - Verify click home text link on header ( tags: @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    await landingPage.goToHomePage();
});

test('Landingpage - Verify click join our event text link from edukasi dropdown list on header ( tags: @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    await landingPage.goToEventPageFromEdukasiDroplist();
    // wait join our event page file for assert already move to event page after click join our event text link from dropdown list edukasi
});

test('Landingpage - Verify click learning centre text link from edukasi dropdown list on header ( tags: @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    await landingPage.goToSellerAcademyPageFromEdukasiDroplist();
    // wait learning centre page file for assert already move to event page after click learning central text link from dropdown list edukasi
});

test('Landingpage - Verify click masuk button on header ( tags: @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    await landingPage.goToLoginPage();
    // wait login page file for assert already move to login page after click masuk button
});

test('Landingpage - Verify click daftar sekarang button on header ( tags: @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    await landingPage.goToRegisterPage();
    // wait register page file for assert already move to login page after click masuk button
});

test('Landingpage - Verify click "MULAI GUNAKAN, GRATIS!" link from banner ( tags: @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    await landingPage.goToRegisterPageFromBanner();
    // wait register page file for assert already move to login page after click masuk button
});

test('Landingpage - Verify click pelajari lebih lanjut button from body ( tags:@new-landing @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    await landingPage.goToPelajariLebihLanjutPage();
});

test('Landingpage - Verify testimonials section card should be displayed on body ( tags: @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    await landingPage.verifyTestimonialsSectionCard();
});

// test is deprecated due to change to new landing page
/*test('Landingpage - Verify click mulai ceritamu button on body ( tags: )', async ({page})=>
{
    await landingPage.goToMulaiCeritamuPage();
    // wait register page file for assert already move to login page after click masuk button
});*/

// test is deprecated due to change to new landing page
test('Landingpage - Verify click manajemen promosi text link on body ( tags: )', async ({page})=>
{
    await landingPage.goToManajemenPromosiPage();
    // wait learning centre page file for assert already move to learning centre page after click manajemen promosi text link from dropdown list edukasi
});

// test is deprecated due to change to new landing page
test('Landingpage - Verify click hubungkan toko online text link on body ( tags:)', async ({page})=>
{
    await landingPage.goToHubungkanTokoOnlinePage();
    // wait learning centre page file for assert already move to learning centre page after click hubungkan toko online text link from dropdown list edukasi
});

// test is deprecated due to change to new landing page
test('Landingpage - Verify click manajemen stok text link on body ( tags: )', async ({page})=>
{
    await landingPage.goToManajemenStokPage();
    // wait learning centre page file for assert already move to learning centre page after click manajemen stok text link from dropdown list edukasi
});

// test is deprecated due to change to new landing page
test('Landingpage - Verify click evaluasi kinerja text link on body ( tags: )', async ({page})=>
{
    await landingPage.goToEvaluasiKinerjaPage();
    // wait learning centre page file for assert already move to learning centre page after click evaluasi kinerja text link from dropdown list edukasi
});

// test is deprecated due to change to new landing page
test('Landingpage - Verify click manajemen pesanan text link on body ( tags: )', async ({page})=>
{
    await landingPage.goToManajemenPesananPage();
    // wait learning centre page file for assert already move to learning centre page after click manajemen pesanan text link from dropdown list edukasi
});

// test is deprecated due to change to new landing page
test('Landingpage - Verify click interaksi pelanggan text link on body ( tags: )', async ({page})=>
{
    await landingPage.goToInteraksiPelangganPage();
    // wait learning centre page file for assert already move to learning centre page after click interaksi pelanggan text link from dropdown list edukasi
});

// test is deprecated due to change to new landing page
test('Landingpage - Verify click hubungi kami button on footer ( tags: )', async ({page})=>
{
    await landingPage.goToHubungiKamiPage();
    // wait hubungi kami page / chat box file for assert already move to login page after click hubungi kami button
});

test('Landingpage - Verify click join our event text link on footer ( tags: @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    await landingPage.goToEventPage();
    // wait join our event page file for assert already move to event page after click join our event text link from footer
});

test('Landingpage - Verify click learning centre text link on footer ( tags: @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    await landingPage.goToSellerAcademyPage();
    // wait learning centre page file for assert already move to event page after click learning central text link from footer
});

test('Landingpage - Verify click privasi dan keamanan data text link on footer ( tags: @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    await landingPage.goToPrivasiPage();
    // wait privasi dan keamanan data page file for assert already move to event page after click privasi dan keamanan data text link from footer
});

test('Landingpage - Verify click syarat dan ketentuan text link on footer ( tags: @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    await landingPage.goToSyaratDanKetentuanPage();
    // wait syarat dan ketentuan page file for assert already move to event page after click syarat dan ketentuan text link from footer
});

test('Landingpage - User will be redirected to main dashboard if have login session ( tags:@new-landing @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // Go to landingpage
    await landingPage.goToLandingpage();
    // Verify redirect to landingpage
    await landingPage.verifyOnTheLandingPage();
    // Go to login page from landingpage
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Verify user condition is already login
    await homePage.verifyAvatar(process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_NAME']);
    // Go to landingpage
    await landingPage.goToLandingpage();
    // Verify redirect not on landingpage
    await landingPage.verifyNotOnTheLandingPage();
});

test('Landingpage - Verify click help center text link on footer ( tags: @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    await landingPage.goToHelpCenterPage();
});

test('Landingpage - Open landingpage from dashboard using verified account  ( tags:@new-landing @melaka-landing-page @melaka-landing-parallel )', async ({page})=>
{
    const verified_account_data = {name:process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_NAME'], phone:'+6281281337720', email:process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_EMAIL']};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit go to landingpage from akunku menu (avatar)
    await homePage.clickGoToLandingPage();
    // Validate redirect to landingpage
    await landingPage.validateRedirectToLandingpageWIthLoginSession();
    // Go to dashboard page
    await landingPage.goToDashboardPage();
    // Validate redirect to Dashboard page
    await homePage.HomePageCheck();
});

test('Landingpage - Open landingpage from dashboard using unverified account  ( tags:@new-landing @melaka-landing-page @melaka-landing-parallel )', async ({page})=>
{
    const unverified_account_data = {name:process.env[env+'_SAAS_DASHBOARD_UNVERIFIED_USER_NAME'], phone:'+6281281337728', email:process.env[env+'_SAAS_DASHBOARD_UNVERIFIED_USER_EMAIL']};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    // Click edit go to landingpage from akunku menu (avatar)
    await homePage.clickGoToLandingPage();
    // Validate redirect to landingpage
    await landingPage.validateRedirectToLandingpageWIthLoginSession();
    // Go to dashboard page
    await landingPage.goToDashboardPage();
    // Validate redirect to Dashboard page
    await homePage.HomePageCheck();
});

test('Landingpage - Open Melaka Market from Melaka Landing Page ( tags:@landing-flaky @melaka-landing-page @melaka-landing-parallel)', async ({page})=>
{
    await landingPage.goToMelakaMarket();
});


test('Landingpage - Validate schedule demo and contact us via whatsapp button ( tags:@new-landing @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // Validate schedule demo and contact us via whatsapp button on landing page non login
    await landingPage.validateScheduleDemoButton();
    await landingPage.validateContactUsViaWhatsappButton();
    // Go to login page from landing page
    await landingPage.goToLoginPage();
    // Validate schedule demo on login form
    await landingPage.validateScheduleDemoButton();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Validate schedule demo on Melaka dashboard home page
    await landingPage.validateScheduleDemoButton();
    // Click edit go to landingpage from akunku menu (avatar)
    await homePage.clickGoToLandingPage();
    // Validate redirect to landingpage
    await landingPage.validateRedirectToLandingpageWIthLoginSession();
    // Validate schedule demo and contact us via whatsapp button on landing page login
    await landingPage.validateScheduleDemoButton();
    await landingPage.validateContactUsViaWhatsappButton();
});

//improvement
test('Landingpage - Validate landing page header sub menu ( tags:@new-header-lp @improvement-landing-page  @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // checking header menu and sub menu
    await landingPage.validateLandingPageHeaderMenu();
    await landingPage.validateHeaderAsGuest();
});

test('Landingpage - Verified logged in user access integrasi marketplace from header ( tags: @new-header-lp @improvement-landing-page  @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access
    await landingPage.goToMarketplaceIntegrationFromHeader();
    // validate move
});

test('Landingpage - Verified logged in user access manajemen inventori from header ( tags: @new-header-lp @improvement-landing-page  @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access
    await landingPage.goToMngmntInventoryFromHeader();
    // validate move

});

test('Landingpage - Verified logged in user access manajemen order from header ( tags:@new-header-lp @improvement-landing-page  @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access
    await landingPage.goToMngmntOrderFromHeader();
    // validate move
});

test('Landingpage - Verified logged in user access catatan keuangan from header ( tags:@new-header-lp @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access
    await landingPage.goToFinanceReportFromHeader();
    // validate move

});

test('Landingpage - Verified logged in user access analisa pelanggan from header ( tags:@new-header-lp @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access
    await landingPage.goToCustAnalyticFromHeader();
    // validate move

});

test('Landingpage - Verified logged in user access promosi marketplace from header ( tags:@new-header-lp @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access
    await landingPage.goToMarketplacePromotionFromHeader();
    // validate move

});

test('Landingpage - Verified logged in user access melaka market from header ( tags:@new-header-lp @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access
    await landingPage.goToMelakaMarketFromHeader();
    // validate move [R2 new landing page scope]
});

test('Landingpage - Verified logged in user access "MULAI GUNAKAN, GRATIS!" from hero banner ( tags:@new-hero-banner @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    const user_type = "login";

    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access
    await landingPage.goToStartNowFromHeroBanner(user_type);
});

test('Landingpage - Guest user access "MULAI GUNAKAN, GRATIS!" from hero banner ( tags:@new-hero-banner @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    const user_type = "guest";

    // click access
    await landingPage.validateHeroBannerContent();
    await landingPage.goToStartNowFromHeroBanner(user_type);
});

test('Landingpage - Verified logged in user access "Jadwalkan Demo" from hero banner ( tags:@new-hero-banner @improvement-landing-page )', async ({page})=>
{
    // click access
    await landingPage.goToRequestDemoFromheroBanner();

});

// new landing page , feature section
test('Landingpage - Verified logged in user validate feature section "INTEGRASI ANTAR MARKETPLACE" ( tags:@new-landing @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access integrasi marketplace from feature section
    await landingPage.accessFeatureMPIntegration();
});

test('Landingpage - Guest user validate feature section "INTEGRASI ANTAR MARKETPLACE" ( tags:@new-landing @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // validate feature section integrasi marketplace
    await landingPage.validateFeatureMPIntegrationContent();
    // access integrasi marketplace from feature section
    await landingPage.accessFeatureMPIntegration();
});

test('Landingpage - Verified logged in user validate feature section "Manajemen Toko" ( tags:@new-landing @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access Manajemen Toko from feature section
    await landingPage.accessFeatureShopManajemen();
});

test('Landingpage - Guest user validate feature section "Manajemen Toko" ( tags:@new-landing @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // validate feature section Manajemen Toko
    await landingPage.validateFeatureShopManajemenContent();
    // access iManajemen Toko from feature section
    await landingPage.accessFeatureShopManajemen();
});

test('Landingpage - Verified logged in user validate feature section "Catatan Keuangan" ( tags:@new-landing @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access Catatan Keuangan from feature section
    await landingPage.accessFeatureAccountingJurnal();
});

test('Landingpage - Guest user validate feature section "Catatan Keuangan" ( tags:@new-landing @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // validate feature section Manajemen Toko
    await landingPage.validateFeatureAccountingJurnalContent();
    // access Catatan Keuangan from feature section
    await landingPage.accessFeatureAccountingJurnal();
});

test('Landingpage - Verified logged in user validate feature section "Analisa Pelanggan & Promosi" ( tags:@new-landing @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access Analisa Pelanggan & Promosi from feature section
    await landingPage.accessFeatureConsumerDemography();
});

test('Landingpage - Guest user validate feature section "Analisa Pelanggan & Promosi" ( tags:@new-landing @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // validate feature section Analisa Pelanggan & Promosi
    await landingPage.validateFeatureConsumerDemographyContent();
    // access Analisa Pelanggan & Promosi from feature section
    await landingPage.accessFeatureConsumerDemography();
});

test('Landingpage - Verified logged in user validate feature section "Cari Ide" ( tags:@new-landing @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access Cari Ide from feature section
    await landingPage.accessFeatureSellingIdea();
});

test('Landingpage - Guest user validate feature section "Cari Ide" ( tags: @new-landing @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // validate feature section Cari Ide
    await landingPage.validateFeatureSellingIdeaContent();
    // access Cari Ide from feature section
    await landingPage.accessFeatureSellingIdea();
});

test('Landingpage - Verified logged in user validate feature section "Melaka Academy" ( tags:@new-landing @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access Melaka acedemy from feature section
    await landingPage.accessFeatureMelakaAcademy();
    await eventListPage.validateEventListPageAsLoginUser();
});

test('Landingpage - Guest user validate feature section "Melaka Academy" ( tags:@new-landing @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // validate feature section Melaka Acedemy
    await landingPage.validateFeatureMelakaAcademyContent();
    // access Melaka academy from feature section
    await landingPage.accessFeatureMelakaAcademy();
    await eventListPage.validateEventListPageAsGuest();
});

//new landing page , testimonial section
test('Landingpage - Verified logged in user validate access to "MULAI GUNAKAN,GRATIS" from testimonial section ( tags:@testi-test @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    const user_type = "login";

    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access MULAI GUNAKAN GRATIS from testimonial section
    await landingPage.goToStartNowFromTestimonialSection(user_type);
});

test('Landingpage - Guest user validate access to "MULAI GUNAKAN,GRATIS" from testimonial section ( tags:@testi-test @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    const user_type = "guest";

    // validate testimonial section
    await landingPage.validateTestimonialContent();
    // click access MULAI GUNAKAN GRATIS from testimonial section
    await landingPage.goToStartNowFromTestimonialSection(user_type);
});

test('Landingpage - Verified logged in user access "Jadwalkan Demo" from testimonial section ( tags:@testi-test @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // click access
    await landingPage.goToRequestDemoFromTestimonial();
});

//new landing page , footer section 
test('Landingpage - Verified logged in user access "Integrasi Antar Marketplace" from footer ( tags:@landing-footer @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access integrasi marketplace from feature section
    await landingPage.clickFooterMPIntegration();
});

test('Landingpage - Guest user access "Integrasi Antar Marketplace" from footer( tags:@landing-footer @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // access integrasi marketplace from feature section
    await landingPage.clickFooterMPIntegration();
});

test('Landingpage - Verified logged in user access "Manajemen Inventori" from footer ( tags:@landing-footer  @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access integrasi marketplace from feature section
    await landingPage.clickFooterInventoriManajemen();
});

test('Landingpage - Guest user access "Manajemen Inventori" from footer( tags:@landing-footer  @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // access integrasi marketplace from feature section
    await landingPage.clickFooterInventoriManajemen();
});

test('Landingpage - Verified logged in user access "Manajemen Order" from footer ( tags:@landing-footer @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access integrasi marketplace from feature section
    await landingPage.clickFooterOrderManajemen();
});

test('Landingpage - Guest user access "Manajemen Order" from footer( tags:@landing-footer @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // access integrasi marketplace from feature section
    await landingPage.clickFooterOrderManajemen();
});

test('Landingpage - Verified logged in user access "Catatan Keuangan" from footer ( tags:@landing-footer @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access integrasi marketplace from feature section
    await landingPage.clickFooterAccountingJurnal();
});

test('Landingpage - Guest user access "Catatan Keuangan" from footer( tags:@landing-footer @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // access integrasi marketplace from feature section
    await landingPage.clickFooterAccountingJurnal();
});

test('Landingpage - Verified logged in user access "Analisa Pelanggan" from footer ( tags:@landing-footer @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access integrasi marketplace from feature section
    await landingPage.clickFooterConsumerDemographic();
});

test('Landingpage - Guest user access "Analisa Pelanggan" from footer( tags:@landing-footer @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // access integrasi marketplace from feature section
    await landingPage.clickFooterConsumerDemographic();
});

test('Landingpage - Verified logged in user access "Ngide Jualan" from footer ( tags:@landing-footer @melaka-landing-page @improvement-landing-page )', async ({page})=>
{
    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access integrasi marketplace from feature section
    await landingPage.clickFooterSellingIdea();
});

test('Landingpage - Guest user access "Ngide Jualan" from footer( tags:@landing-footer @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // access integrasi marketplace from feature section
    await landingPage.clickFooterSellingIdea();
});

test('Landingpage - Guest user access "tiktok icon" from footer( tags:@landing-footer @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // access integrasi marketplace from feature section
    await landingPage.clickFooterTiktok();
});

test('Landingpage - Guest user access "instagram icon" from footer( tags:@landing-footer @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // access integrasi marketplace from feature section
    await landingPage.clickFooterInstagram();
});

test('Landingpage - Guest user access "youtube icon" from footer( tags:@landing-footer @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // access integrasi marketplace from feature section
    await landingPage.clickFooterYoutube();
});

test('Landingpage - Guest user access "facebook icon" from footer( tags:@landing-footer @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    // access integrasi marketplace from feature section
    await landingPage.clickFooterFacebook();
});

//new landing page , one section above footer
test('Landingpage - Verified logged in user validate access to "MULAI GUNAKAN,GRATIS" from above footer section ( tags:@landing-above-footer @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    const user_type = "login";

    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access MULAI GUNAKAN GRATIS from above footer section
    await landingPage.goToStartNowFromAboveFooterSection(user_type);
});

test('Landingpage - Guest user validate access to "MULAI GUNAKAN,GRATIS" from above footer section ( tags:@landing-above-footer @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    const user_type = "guest";

    // validate testimonial section
    await landingPage.validateAboveFooterContent();
    // click access MULAI GUNAKAN GRATIS from above footer section
    await landingPage.goToStartNowFromAboveFooterSection(user_type);
});

//new landing page , video section
test('Landingpage - Verified logged in user validate access to "MULAI GUNAKAN,GRATIS" from video section ( tags:@landing-video @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production)', async ({page})=>
{
    const user_type = "login";

    // go to login page
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // go to landing page
    await homePage.clickGoToLandingPage();
    // click access MULAI GUNAKAN GRATIS from above footer section
    await landingPage.goToStartNowFromVideoSection(user_type);
});

test('Landingpage - Guest user validate access to "MULAI GUNAKAN,GRATIS" from video section ( tags:@landing-video @improvement-landing-page @melaka-landing-page @melaka-landing-parallel @melaka-lp-production )', async ({page})=>
{
    const user_type = "guest";

    // click access MULAI GUNAKAN GRATIS from above footer section
    await landingPage.goToStartNowFromVideoSection(user_type);
});