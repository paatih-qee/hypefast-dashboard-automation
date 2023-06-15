const { expect } = require("@playwright/test");

class LandingPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_LANDINGPAGE_URL'];
    // Locators
    // Header
    this.hamburger_menu = '[data-testid="landing__icon__hamburger-menu"]';
    this.home_txt_link = '[data-testid="landing__menu__home"]:visible';
    this.edukasi_drop_list = '[data-testid="landing__menu__education"]:visible';
    this.selling_ideas_btn = '[data-testid="landing__menu__selling-ideas"]:visible';
    this.masuk_btn = '[data-testid="landing__button__login"]:visible';
    this.daftar_sekarang_btn = '[data-testid="landing-header__button__sign-up"]:visible';
    this.akunku_menu = '[data-testid="home__menu__my-account"]:visible'
    // Dropdown menu list edukasi
    this.daftar_webinar_from_edukasi_drop_list = '[data-testid="landing__dropdown-menu__register-for-webinar"]:visible';
    this.seller_academy_from_edukasi_drop_list = '[data-testid="landing__dropdown-menu__learning-centre"]:visible';
    this.help_center_from_edukasi_drop_list = '[data-testid="landing__dropdown-menu__help-center"]';
    // Body - Banner
    this.daftar_sekarang_banner_btn = '[data-testid="landing-banner__button__sign-up"]';
    this.banner_slide_first_dot = '[data-testid="landing__dot__banner_0"]';
    this.banner_slide_second_dot = '[data-testid="landing__dot__banner_1"]';
    this.banner_slide_third_dot = '[data-testid="landing__dot__banner_2"]';
    // -- Banner Selling Idea Tools
    this.search_selling_idea_banner_title = '[data-testid="landing-banner__text__selling-ideas__title"]:visible';
    this.search_selling_idea_banner_content = '[data-testid="landing-banner__text__selling-ideas__content"]:visible';
    this.search_selling_idea_banner_image = '[data-testid="landing-banner__image__selling-ideas"]:visible';
    this.search_selling_idea_banner_btn = '[data-testid="landing-banner__button__selling-ideas"]:visible';
    // Body - Feature list
    this.pelajari_lebih_lanjut_btn = '[data-testid="landing_section-banner__button__learn-more"]';
    this.manajemen_promosi_txt_link = '[data-testid="landing__text-link__management-promotion"]';
    this.hubungkan_toko_online_txt_link = '[data-testid="landing__text-link__online-store"]';
    this.manajemen_stok_txt_link = '[data-testid="landing__text-link__management-stock"]';
    this.evaluasi_kinerja_txt_link = '[data-testid="landing__text-link__perfomance-evaluation"]';
    this.manajemen_pesanan_txt_link = '[data-testid="landing__text-link__order-management"]';
    this.interaksi_pelanggan_txt_link = '[data-testid="landing__text-link__customer-interaction"]';
    // Body - Testimonials
    this.mulai_ceritamu_btn = '[data-testid="landing__text-link__start-your-story"]';
    this.testimonials_section_card = '[data-testid="landing__section-card__testimonial_0"]';
    //footer
    this.hubungi_kami_btn = '[data-testid="landing__text-link__contact-us"]';
    this.daftar_webinar_txt_link = '[data-testid="landing-footer__text-link__register-for-webinar"]';
    this.seller_academy_txt_link = '[data-testid="landing-footer__text-link__learning-centre"]';
    this.pusat_bantuan_txt_link = '[data-testid="landing-footer__text-link__help-centre"]';
    this.privasi_dan_keamanan_data_txt_link = '[data-testid="landing__text-link__privacy"]';
    this.syarat_dan_ketentuan_txt_link = '[data-testid="landing__text-link__term-and-condition"]';
    this.privasi_dan_keamanan_data_title = '.prose';
    this.syarat_dan_ketentuan_txt_title = '.prose';
    this.melaka_help_center_title_page = '//div[@spellcheck= "true" and (text()= "Melaka Help Center")]';
    this.kembali_ke_dashboard_button = 'text="Kembali Ke Dashboard"';
    this.kembali_ke_dashboard_mobile_button = 'text="Ke Dashboard"';
    this.melaka_market_txt_link = '[data-testid="landing-footer__text-link__reseller-platform"]';
    this.solusi_section_txt = 'text="Solusi"';
    this.schedule_demo_button = '[data-testid="landing__button__schedule-demo"]:visible';
    this.contact_us_via_whatsapp_button = '[data-testid="landing__button__contact-us-via-whatsapp"]';
    // improvement landing page dropdown solusi kami
    this.solusi_kami_menu = '[data-testid="landing__menu__our_solutions"]';
    this.integrasi_marketplace_submenu = '[data-testid="landing__dropdown-menu__marketplace-integration"]';
    this.management_inventory_submenu = '[data-testid="landing__dropdown-menu__inventory-management"]';
    this.management_order_submenu = '[data-testid="landing__dropdown-menu__order-management"]';
    this.financial_report_submenu = '[data-testid="landing__dropdown-menu__accounting"]';
    this.customer_analytics_submenu = '[data-testid="landing__dropdown-menu__customer-analytics"]';
    this.marketplace_promotion_submenu = '[data-testid="landing__dropdown-menu__marketplace-promotion"]';
    this.melaka_market_submenu = '[data-testid="landing__dropdown-menu__melaka_market"]';
    // improvement hero banner
    this.hero_banner_content = '[data-testid="landing-hero__text__title"]';
    this.hero_banner_subcontent = '[data-testid="landing-hero__text__features"]';
    this.hero_banner_start_now_btn = '[data-testid="landing-hero__button__sign-up"]';
    this.hero_banner_request_demo = '[data-testid="landing-hero__button__schedule-demo"]';
    this.hero_banner_image = '[data-testid="landing-hero__image__melaka-screenshot"]';
    // melaka logo
    this.melaka_logo = '[data-testid="landing__logo__melaka"]';
}

async goToLandingpage() {
    await this.page.goto(this.url);
    await this.page.waitForTimeout(2000);
}

async goToDashboardPage() {
    await this.page.waitForTimeout(1000);
    const mobileview = await this.page.locator(this.hamburger_menu).isVisible();
    if (mobileview) {
        await this.page.click(this.hamburger_menu);
        await this.page.waitForSelector(this.kembali_ke_dashboard_mobile_button);
        await this.page.click(this.kembali_ke_dashboard_mobile_button);
        await this.page.waitForTimeout(2000);
    } else {
        await this.page.waitForSelector(this.kembali_ke_dashboard_button);
        await this.page.click(this.kembali_ke_dashboard_button);
        await this.page.waitForTimeout(2000);
    }
}

async verifyOnTheLandingPage() {
    await expect(this.page.locator(this.masuk_btn+">> nth=0")).toBeVisible();
    await expect(this.page.locator(this.daftar_sekarang_btn+">> nth=0")).toBeVisible();
}

async verifyNotOnTheLandingPage() {
    await expect(this.page.locator(this.masuk_btn+">> nth=0")).not.toBeVisible();
    await expect(this.page.locator(this.daftar_sekarang_btn+">> nth=0")).not.toBeVisible();
}

async goToHomePage(login='') {
    
    var flag = process.env[this.env+'_NEW_LANDING_FLAG'];

    if (flag === 'TRUE'){
        await this.page.click(this.melaka_logo);
        await this.page.waitForTimeout(1000);
        await expect(this.page).toHaveURL(process.env[this.env+'_SAAS_LANDINGPAGE_URL']+login);
    } else {
        await this.checkMobileView();
        await this.page.click(this.home_txt_link);
        await this.page.waitForTimeout(1000);
        await expect(this.page).toHaveURL(process.env[this.env+'_SAAS_LANDINGPAGE_URL']+login);
    }
}

async validateRedirectToLandingpageWIthLoginSession() {
    await expect(this.page).toHaveURL(process.env[this.env+'_SAAS_LANDINGPAGE_URL']+'?view');
    await expect(this.page.locator(this.kembali_ke_dashboard_button)).toBeVisible();
    await expect(this.page.locator(this.akunku_menu)).toBeVisible();
}

async goToEventPageFromEdukasiDroplist() {
    await this.checkMobileView();
    await this.page.click(this.edukasi_drop_list);
    await this.page.click(this.daftar_webinar_from_edukasi_drop_list);
    await expect(this.page).toHaveURL(/.*\/events/);
}

async goToSellerAcademyPageFromEdukasiDroplist() {
    await this.checkMobileView();
    await this.page.click(this.edukasi_drop_list);
    await this.page.click(this.seller_academy_from_edukasi_drop_list);
    await expect(this.page).toHaveURL(/.*\/academy.melaka.app/);
}

async goToLoginPage() {
    await this.checkMobileView();
    await this.page.click(this.masuk_btn);
    await expect(this.page).toHaveURL(/.*\/login/);
}

async goToRegisterPage() {
    await this.checkMobileView();
    await this.page.click(this.daftar_sekarang_btn);
    await expect(this.page).toHaveURL(/.*\/register/);
}

async goToRegisterPageFromBanner() {
    var flag = process.env[this.env+'_NEW_LANDING_FLAG'];

    if (flag === 'TRUE'){
        await this.page.click(this.hero_banner_start_now_btn);
        await this.page.waitForTimeout(2000);
        await expect(this.page).toHaveURL(/.*\/register/);
    } else {
        await this.page.waitForSelector(this.banner_slide_second_dot);
        await this.page.click(this.banner_slide_second_dot);
        await this.page.click(this.daftar_sekarang_banner_btn+">> nth=1");
        await this.page.waitForTimeout(5000);
        await expect(this.page).toHaveURL(/.*\/register/);
    }
}

async goToPelajariLebihLanjutPage() {
    await this.page.click(this.pelajari_lebih_lanjut_btn);
    await expect(this.page).toHaveURL(/.*\/help.melaka.app/);
    await this.page.locator(this.melaka_help_center_title_page).isVisible();
    await this.page.locator(this.melaka_help_center_title_page).first().waitFor();
    await expect(this.page.locator(this.melaka_help_center_title_page)).toHaveText("Melaka Help Center");
}

async verifyTestimonialsSectionCard() {
    await this.page.locator(this.testimonials_section_card).isVisible();
}

async goToMulaiCeritamuPage() {
    await this.page.click(this.mulai_ceritamu_btn);
    await expect(this.page).toHaveURL(/.*\/register/);
}

async goToManajemenPromosiPage() {
    await this.page.click(this.manajemen_promosi_txt_link);
    await expect(this.page).toHaveURL(/.*\/#/);
}

async goToHubungkanTokoOnlinePage() {
    await this.page.click(this.hubungkan_toko_online_txt_link);
    await expect(this.page).toHaveURL(/.*\/#/);
}

async goToManajemenStokPage() {
    await this.page.click(this.manajemen_stok_txt_link);
    await expect(this.page).toHaveURL(/.*\/#/);
}

async goToEvaluasiKinerjaPage() {
    await this.page.click(this.evaluasi_kinerja_txt_link);
    await expect(this.page).toHaveURL(/.*\/#/);
}

async goToManajemenPesananPage() {
    await this.page.click(this.manajemen_pesanan_txt_link);
    await expect(this.page).toHaveURL(/.*\/#/);
}

async goToInteraksiPelangganPage() {
    await this.page.click(this.interaksi_pelanggan_txt_link);
    await expect(this.page).toHaveURL(/.*\/#/);
}

async goToHubungiKamiPage() {
    const [page1] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.hubungi_kami_btn)
      ]);
    await expect(page1).toHaveURL(/.*\/docs.google.com\/forms/);
}

async goToEventPage() {
    await this.page.click(this.daftar_webinar_txt_link);
    await expect(this.page).toHaveURL(/.*\/events/);
}

async goToSellerAcademyPage() {
    await this.page.click(this.seller_academy_txt_link);
    await expect(this.page).toHaveURL(/.*\/academy.melaka.app/);
}

async goToPrivasiPage() {
    await this.page.click(this.privasi_dan_keamanan_data_txt_link);
    await expect(this.page).toHaveURL(/.*\/privacy-policy/);
    await this.page.locator(this.privasi_dan_keamanan_data_title).isVisible();
    await expect(this.page.locator(this.privasi_dan_keamanan_data_title)).toContainText("Kebijakan Privasi");
}

async goToSyaratDanKetentuanPage() {
    await this.page.click(this.syarat_dan_ketentuan_txt_link);
    await expect(this.page).toHaveURL(/.*\/term-condition/);
    await this.page.locator(this.syarat_dan_ketentuan_txt_title).isVisible();
    await expect(this.page.locator(this.syarat_dan_ketentuan_txt_title)).toContainText("Syarat dan Ketentuan");
}

async goToHelpCenterPage() {
    await this.page.click(this.pusat_bantuan_txt_link);
    await expect(this.page).toHaveURL(/.*\/help.melaka.app/);
    await this.page.locator(this.melaka_help_center_title_page).isVisible();
    await this.page.locator(this.melaka_help_center_title_page).first().waitFor();
    await expect(this.page.locator(this.melaka_help_center_title_page)).toHaveText("Melaka Help Center");
}

async checkMobileView() {
    await this.page.waitForTimeout(1000);
    const mobileview = await this.page.locator(this.hamburger_menu).isVisible();
    if (mobileview) {
        await this.page.click(this.hamburger_menu);
    }
}

async validateHeaderAsGuest() {
    const mobileview = await this.page.locator(this.hamburger_menu).isVisible();
    if (mobileview) {
        await this.page.locator(this.hamburger_menu).isVisible();
    } else {
        var flag = process.env[this.env+'_NEW_LANDING_FLAG'];

        if (flag === 'TRUE'){
            await expect(this.page.locator(this.melaka_logo).nth(0)).toBeVisible();
            await expect(this.page.locator(this.solusi_kami_menu).nth(0)).toBeVisible();
            await expect(this.page.locator(this.edukasi_drop_list).nth(0)).toBeVisible();
            await expect(this.page.locator(this.selling_ideas_btn).nth(0)).toBeVisible();
            await expect(this.page.locator(this.masuk_btn).nth(0)).toBeVisible();
            await expect(this.page.locator(this.daftar_sekarang_btn).nth(0)).toBeVisible();
        } else {
            await expect(this.page.locator(this.home_txt_link).nth(0)).toBeVisible();
            await expect(this.page.locator(this.edukasi_drop_list).nth(0)).toBeVisible();
            await expect(this.page.locator(this.masuk_btn).nth(0)).toBeVisible();
            await expect(this.page.locator(this.daftar_sekarang_btn).nth(0)).toBeVisible();
        } 
    }
}

async validateHeaderAsLogin(){
    const mobileview = await this.page.locator(this.hamburger_menu).isVisible();
    if (mobileview) {
        await this.page.locator(this.hamburger_menu).isVisible();
    } else {
        await expect(this.page.locator(this.home_txt_link).nth(0)).toBeVisible();
        await expect(this.page.locator(this.edukasi_drop_list).nth(0)).toBeVisible();
        await expect(this.page.locator(this.masuk_btn).nth(0)).not.toBeVisible();
        await expect(this.page.locator(this.daftar_sekarang_btn).nth(0)).not.toBeVisible();
        await expect(this.page.locator(this.kembali_ke_dashboard_button)).toBeVisible();
        await expect(this.page.locator(this.akunku_menu)).toBeVisible();
    }
}

async goToSellingIdeasPageFromHeader() {
    await this.checkMobileView();
    await this.page.click(this.selling_ideas_btn);
    await expect(this.page).toHaveURL(/.*\/selling-ideas/);
}

async goToSellingIdeasPageFromBanner() {
    const title = 'Temukan Ide Jualan Baru Dalam Hitungan Detik!';
    const content = 'Temukan ide jualan baru dan segar dengan fitur pencarian caption, teknik fotografi, teknik video, dan riset produk - semua dalam satu tempat!';

    await this.page.waitForSelector(this.banner_slide_first_dot);
    await this.page.click(this.banner_slide_first_dot)
    await this.page.waitForSelector(this.search_selling_idea_banner_title);
    await expect(this.page.locator(this.search_selling_idea_banner_title).nth(1)).toHaveText(title);
    await expect(this.page.locator(this.search_selling_idea_banner_content).nth(1)).toHaveText(content);
    await expect(this.page.locator(this.search_selling_idea_banner_image).nth(1)).toBeVisible();
    await expect(this.page.locator(this.search_selling_idea_banner_btn).nth(1)).toBeEnabled();
    await this.page.click(this.search_selling_idea_banner_btn + ">> nth=1");
    await this.page.waitForTimeout(1000);
}

async goToMelakaMarket() {
    await this.page.waitForSelector(this.solusi_section_txt);
    await expect(this.page.locator(this.solusi_section_txt)).toHaveText('Solusi');
    await expect(this.page.locator(this.melaka_market_txt_link)).toHaveText('Melaka Market'); // Defect SAAS-5056
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.melaka_market_txt_link)
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/.*\/market.melaka.app/);
}

async validateScheduleDemoButton() {
    await this.page.waitForSelector(this.schedule_demo_button);
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.schedule_demo_button)
      ]);
    await expect(page2).toHaveURL('https://api.whatsapp.com/send/?phone=6287777760336&text=Hi+Admin%2C+saya+mau+dijadwalkan+untuk+demo&type=phone_number&app_absent=0');
    await page2.close();
}

async validateContactUsViaWhatsappButton() {
    const [page3] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.contact_us_via_whatsapp_button)
      ]);
    await expect(page3).toHaveURL('https://api.whatsapp.com/send/?phone=6287777760336&text=Hi+Admin%2C+saya+butuh+bantuan+terkait+Melaka&type=phone_number&app_absent=0');
    await page3.close();
}

async validateLandingPageHeaderMenu(){
    await this.page.waitForSelector(this.solusi_kami_menu,{timeout:10000});
    await this.page.click(this.solusi_kami_menu);
    await this.page.waitForSelector(this.integrasi_marketplace_submenu);
    await expect(this.page.locator(this.integrasi_marketplace_submenu)).toHaveText("Integrasi Marketplace");
    await expect(this.page.locator(this.management_inventory_submenu)).toHaveText("Manajemen Inventori");
    await expect(this.page.locator(this.management_order_submenu)).toHaveText("Manajemen Order");
    await expect(this.page.locator(this.financial_report_submenu)).toHaveText("Catatan Keuangan");
    await expect(this.page.locator(this.customer_analytics_submenu)).toHaveText("Analisa Pelanggan");
    await expect(this.page.locator(this.marketplace_promotion_submenu)).toHaveText("Promosi Marketplace");
    await expect(this.page.locator(this.melaka_market_submenu)).toHaveText("Melaka Market");
    await this.page.click(this.solusi_kami_menu);
    await this.page.click(this.edukasi_drop_list);
    await this.page.waitForSelector(this.daftar_webinar_from_edukasi_drop_list);
    await expect(this.page.locator(this.daftar_webinar_from_edukasi_drop_list)).toHaveText("Daftar Webinar");
    await expect(this.page.locator(this.seller_academy_from_edukasi_drop_list)).toHaveText("Seller Academy");
    await expect(this.page.locator(this.help_center_from_edukasi_drop_list)).toHaveText("Pusat Bantuan");
    await this.page.click(this.edukasi_drop_list);
}

async goToMarketplaceIntegrationFromHeader(){
    await this.page.click(this.solusi_kami_menu);
    await this.page.waitForSelector(this.integrasi_marketplace_submenu);
    await this.page.click(this.integrasi_marketplace_submenu);
    // validate url integrasi marketplace page [R2 new landing page scope]
}

async goToMngmntInventoryFromHeader(){
    await this.page.click(this.solusi_kami_menu);
    await this.page.waitForSelector(this.management_inventory_submenu);
    await this.page.click(this.management_inventory_submenu);
    // validate url [R2 new landing page scope]
}

async goToMngmntOrderFromHeader(){
    await this.page.click(this.solusi_kami_menu);
    await this.page.waitForSelector(this.management_order_submenu);
    await this.page.click(this.management_order_submenu);
    // validate url [R2 new landing page scope]
}

async goToFinanceReportFromHeader(){
    await this.page.click(this.solusi_kami_menu);
    await this.page.waitForSelector(this.financial_report_submenu);
    await this.page.click(this.financial_report_submenu);
    // validate url [R2 new landing page scope]
}

async goToCustAnalyticFromHeader(){
    await this.page.click(this.solusi_kami_menu);
    await this.page.waitForSelector(this.customer_analytics_submenu);
    await this.page.click(this.customer_analytics_submenu);
    // validate url [R2 new landing page scope]
}

async goToMarketplacePromotionFromHeader(){
    await this.page.click(this.solusi_kami_menu);
    await this.page.waitForSelector(this.marketplace_promotion_submenu);
    await this.page.click(this.marketplace_promotion_submenu);
    // validate url [R2 new landing page scope]
}

async goToMelakaMarketFromHeader(){
    await this.page.click(this.solusi_kami_menu);
    await this.page.waitForSelector(this.melaka_market_submenu);
    await this.page.click(this.melaka_market_submenu);
    // validate url [R2 new landing page scope]
}

async goToStartNowFromHeroBanner(user_type){
    await this.page.click(this.hero_banner_start_now_btn);
    switch (user_type){
        case ('login'):
            await expect(this.page).toHaveURL(/.*\/dashboard/);
            break;
        case ('guest'):
            await expect(this.page).toHaveURL(/.*\/register/);
            break;
        default:
            throw Error('Please input : user type (login or guest)');
    }
}

async goToRequestDemoFromheroBanner(){
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.hero_banner_request_demo)
      ]);
    await expect(page2).toHaveURL('https://api.whatsapp.com/send/?phone=6287777760336&text=Hi+Admin%2C+saya+mau+dijadwalkan+untuk+demo&type=phone_number&app_absent=0');
    await page2.close();
}

async validateHeroBannerContent(){
    await this.page.waitForSelector(this.hero_banner_image);
    await expect(this.page.locator(this.hero_banner_content)).toHaveText("Jualan online dimana aja, kelola semuanya di Melaka!");
    await expect(this.page.locator(this.hero_banner_subcontent)).toContainText("Manajemen Inventori");
    await expect(this.page.locator(this.hero_banner_subcontent)).toContainText("Catatan Keuangan");
    await expect(this.page.locator(this.hero_banner_subcontent)).toContainText("Manajemen Order");
    await expect(this.page.locator(this.hero_banner_subcontent)).toContainText("Integrasi Marketplace");
    await expect(this.page.locator(this.hero_banner_subcontent)).toContainText("Webinar");
    await expect(this.page.locator(this.hero_banner_subcontent)).toContainText("Analisa Pelanggan");
    await expect(this.page.locator(this.hero_banner_subcontent)).toContainText("Promosi Marketplace");
    await expect(this.page.locator(this.hero_banner_subcontent)).toContainText("+ Fitur Lainnya");
}

}
module.exports = {LandingPage};