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
    this.privasi_dan_keamanan_data_title = 'div.divblocktitle > h1';
    this.syarat_dan_ketentuan_txt_title = 'div.divblocktitle > h1';
    this.melaka_help_center_title_page = '//h1[@spellcheck= "true" and (text()= "Melaka Help Center")]';
    this.kembali_ke_dashboard_button = 'text="Kembali Ke Dashboard"';
    this.kembali_ke_dashboard_mobile_button = 'text="Ke Dashboard"';
    this.melaka_market_txt_link = '[data-testid="landing-footer__text-link__reseller-platform"]';
    this.solusi_section_txt = '//*[contains(text(),"Solusi Kami")]';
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
    // improvement feature section
    this.feature_title_marketplace_intergration = '[data-testid="landing-feature__text__marketplace-integration-title"]';
    this.feature_content_marketplace_integration = '[data-testid="landing-feature__text__marketplace-integration-content"]';
    this.feature_subcontent_marketplace_integration = '[data-testid="landing-feature__text__marketplace-integration-sub-content"]';
    this.feature_redirection_marketplace_integration = '[data-testid="landing-feature__text-link__marketplace-integration-more"]';
    this.feature_image_marketplace_integration = '[data-testid="landing-feature__image__marketplace-integration-image"]';
    this.feature_title_shop_management = '[data-testid="landing-feature__text__store-management-title"]';
    this.feature_content_shop_management = '[data-testid="landing-feature__text__store-management-content"]';
    this.feature_subcontent_shop_management = '[data-testid="landing-feature__text__store-management-sub-content"]';
    this.feature_redirection_shop_management = '[data-testid="landing-feature__text-link__store-management-more"]';
    this.feature_image_shop_management = '[data-testid="landing-feature__image__store-management-image"]';
    this.feature_title_acc_jurnal = '[data-testid="landing-feature__text__accounting-title"]';
    this.feature_content_acc_jurnal = '[data-testid="landing-feature__text__accounting-content"]';
    this.feature_subcontent_acc_jurnal = '[data-testid="landing-feature__text__accounting-sub-content"]';
    this.feature_redirection_acc_jurnal = '[data-testid="landing-feature__text-link__accounting-more"]';
    this.feature_image_acc_jurnal = '[data-testid="landing-feature__image__accounting-image"]';
    this.feature_title_consumer = '[data-testid="landing-feature__text__promotion-title"]';
    this.feature_content_consumer = '[data-testid="landing-feature__text__promotion-content"]';
    this.feature_subcontent_consumer = '[data-testid="landing-feature__text__promotion-sub-content"]';
    this.feature_redirection_consumer = '[data-testid="landing-feature__text-link__promotion-more"]';
    this.feature_image_consumer = '[data-testid="landing-feature__image__promotion-image"]';
    this.feature_title_selling_idea = '[data-testid="landing-feature__text__selling-ideas-title"]';
    this.feature_content_selling_idea = '[data-testid="landing-feature__text__selling-ideas-content"]';
    this.feature_subcontent_selling_idea = '[data-testid="landing-feature__text__selling-ideas-sub-content"]';
    this.feature_redirection_selling_idea = '[data-testid="landing-feature__text-link__selling-ideas-more"]';
    this.feature_image_selling_idea = '[data-testid="landing-feature__image__selling-ideas-image"]';
    this.feature_title_melaka_academy = '[data-testid="landing-feature__text__melaka-academy-title"]';
    this.feature_content_melaka_academy = '[data-testid="landing-feature__text__melaka-academy-content"]';
    this.feature_subcontent_melaka_academy = '[data-testid="landing-feature__text__melaka-academy-sub-content"]';
    this.feature_redirection_melaka_academy = '[data-testid="landing-feature__text-link__melaka-academy-more"]';
    this.feature_image_melaka_academy = '[data-testid="landing-feature__image__melaka-academy-image"]';
    // improvement testimonial section
    this.testimonial_title = '[data-testid="landing-testimonial__text__title"]';
    this.testimonial_first_content = '[data-testid="landing-testimonial__text__0-content"]';
    this.testimonial_first_subcontent = '[data-testid="landing-testimonial__text__0-subcontent"]';
    this.testimonial_first_content_sender = '[data-testid="landing-testimonial__text__0-content-sender"]';
    this.testimonial_second_content = '[data-testid="landing-testimonial__text__1-content"]';
    this.testimonial_second_subcontent = '[data-testid="landing-testimonial__text__1-subcontent"]';
    this.testimonial_second_content_sender = '[data-testid="landing-testimonial__text__1-content-sender"]';
    this.testimonial_third_content = '[data-testid="landing-testimonial__text__2-content"]';
    this.testimonial_third_subcontent = '[data-testid="landing-testimonial__text__2-subcontent"]';
    this.testimonial_third_content_sender = '[data-testid="landing-testimonial__text__2-content-sender"]';
    this.testimonial_start_now_btn = '[data-testid="landing-testimonial__button__sign-up"]';
    this.testimonial_request_demo = '[data-testid="landing-testimonial__button__schedule-demo"]';
    // improvement one section above footer
    this.above_footer_certified = '[data-testid="landing-above-footer__text__security-privacy-certified"]';
    this.above_footer_customer_service = '[data-testid="landing-above-footer__text__customer_service"]';
    this.above_footer_start_now_btn = '[data-testid="landing-above-footer__button__sign-up"]';
    // improvement footer section
    this.footer_melaka_logo = '[data-testid="landing-footer__image__melaka-logo"]';
    this.footer_customer_care = '[data-testid="landing-footer__text__melaka-customer-care"]';
    this.footer_complaint_contact = '[data-testid="landing-footer__text__complaint-contact"]';
    this.footer_kominfo_logo = '[data-testid="landing-footer__image__kominfo-logo"]';
    this.marketplace_integration_txt_link = '[data-testid="landing-footer__text-link__marketplace-integration"]';
    this.manajemen_inventori_txt_link = '[data-testid="landing-footer__text-link__inventory-management"]';
    this.manajemen_order_txt_link = '[data-testid="landing-footer__text-order-management"]';
    this.accounting_jurnal_txt_link = '[data-testid="landing-footer__text-link__accounting"]';
    this.consumer_demografis_txt_link = '[data-testid="landing-footer__text-link__customer-analysis"]';
    this.marketplace_promotion_txt_link = '[data-testid="landing-footer__text-link__promotion-marketplace"]';
    this.selling_idea_txt_link = '[data-testid="landing-footer__text-link__selling-ideas"]';
    this.melaka_tiktok = '[data-testid="landing__text__tiktok"]';
    this.melaka_instagram = '[data-testid="landing__text__instagram"]';
    this.melaka_youtube = '[data-testid="landing__text__youtube"]';
    this.melaka_facebook = '[data-testid="landing__text__facebook"]';
    // improvement video section
    this.video_start_now_btn = '[data-testid="landing-video__button__sign-up"]';
}

async goToLandingpage() {
    await this.page.goto(this.url);
    await this.page.waitForTimeout(2000);
}

async goToDashboardPage(newTab = 'No New Tab') {
    this.page = newTab !== 'No New Tab' ? newTab : this.page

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
    let page = this.page
    await this.checkMobileView();
    await this.page.click(this.edukasi_drop_list);
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.daftar_webinar_from_edukasi_drop_list)
    ]);
    await expect(newPage).toHaveURL(/.*\/events/);
    page = newPage
    return page;
}

async goToSellerAcademyPageFromEdukasiDroplist() {
    await this.checkMobileView();
    await this.page.click(this.edukasi_drop_list);
    await this.page.click(this.seller_academy_from_edukasi_drop_list);
    //const newPage = await this.page.context().waitForEvent('page');
    //await expect(newPage).toHaveURL(/.*\/seller-academy/);
    await expect(this.page).toHaveURL(/.*\/seller-academy/);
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
    await this.page.click(this.feature_redirection_marketplace_integration);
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
    let page = this.page
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.daftar_webinar_txt_link)
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/.*\/events/,{timeout:10000});
    page = newPage
    return page;
}

async goToSellerAcademyPage() {
    await this.page.click(this.seller_academy_txt_link);
    //const newPage = await this.page.context().waitForEvent('page');
    //await expect(newPage).toHaveURL(/.*\/academy.melaka.app/);
    await expect(this.page).toHaveURL(/.*\/seller-academy/);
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
    await expect(this.page.locator(this.syarat_dan_ketentuan_txt_title)).toContainText("Ketentuan Penggunaan");
}

async goToHelpCenterPage() {
    await this.page.click(this.pusat_bantuan_txt_link);
    //const newPage = await this.page.context().waitForEvent('page');
    //await expect(newPage).toHaveURL(/.*\/help.melaka.app/);
    await expect(this.page).toHaveURL(/.*\/help-center/);
    /*await newPage.waitForTimeout(3000);
    await newPage.waitForSelector(this.melaka_help_center_title_page)
    await newPage.locator(this.melaka_help_center_title_page).isVisible()
    await expect(newPage.locator(this.melaka_help_center_title_page)).toHaveText("Melaka Help Center");*/
}

async goToHelpCenterPageSplit() {
    await this.page.click(this.pusat_bantuan_txt_link);
    //const newPage = await this.page.context().waitForEvent('page');
    //await expect(newPage).toHaveURL(/.*\/help-center/);
    await expect(this.page).toHaveURL(/.*\/help-center/);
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

async validateHeaderAsLogin(newPage = 'No New Tab') {
    this.page = newPage === 'No New Tab' ? this.page : newPage

    const mobileview = await this.page.locator(this.hamburger_menu).isVisible();
    if (mobileview) {
        await this.page.locator(this.hamburger_menu).isVisible();
    } else {
        await expect(this.page.locator(this.melaka_logo).nth(0)).toBeVisible();
        await expect(this.page.locator(this.edukasi_drop_list).nth(0)).toBeVisible();
        await expect(this.page.locator(this.masuk_btn).nth(0)).not.toBeVisible();
        await expect(this.page.locator(this.daftar_sekarang_btn).nth(0)).not.toBeVisible();
        await expect(this.page.locator(this.kembali_ke_dashboard_button)).toBeVisible();
        await expect(this.page.locator(this.akunku_menu)).toBeVisible();
    }
}

async goToSellingIdeasPageFromHeader() {
    let page = this.page
    await this.checkMobileView();
    await this.page.waitForSelector(this.selling_ideas_btn);
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.selling_ideas_btn)
    ]);
    page = newPage
    return page;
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
    await expect(this.page.locator(this.solusi_section_txt)).toHaveText('Solusi Kami');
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

async validateFeatureMPIntegrationContent(){
    await this.page.waitForSelector(this.feature_title_marketplace_intergration);
    await expect(this.page.locator(this.feature_title_marketplace_intergration)).toHaveText("Integrasi Antar Marketplace");
    await expect(this.page.locator(this.feature_content_marketplace_integration)).toHaveText("Punya banyak toko di banyak marketplace? Koneksikan aja dulu");
    await expect(this.page.locator(this.feature_subcontent_marketplace_integration)).toHaveText("Dengan Melaka, kamu dapat memusatkan seluruh manajemen toko online-mu diberbagai marketplace hanya di satu platform saja.");
    await expect(this.page.locator(this.feature_redirection_marketplace_integration)).toHaveText("Pelajari Lebih Lanjut ");
    await expect(this.page.locator(this.feature_image_marketplace_integration)).toBeVisible();
}

async accessFeatureMPIntegration(){
    await this.page.waitForSelector(this.feature_redirection_marketplace_integration);
    await this.page.click(this.feature_redirection_marketplace_integration);
    await this.page.locator(this.melaka_help_center_title_page).isVisible();
    await this.page.locator(this.melaka_help_center_title_page).first().waitFor();
    await expect(this.page.locator(this.melaka_help_center_title_page)).toHaveText("Melaka Help Center");
}

async validateFeatureShopManajemenContent(){
    await this.page.waitForSelector(this.feature_title_shop_management);
    await expect(this.page.locator(this.feature_title_shop_management)).toHaveText("Manajemen Toko");
    await expect(this.page.locator(this.feature_content_shop_management)).toHaveText("Atur inventori dan pesanan toko online-mu dengan mudah dan terpusat");
    await expect(this.page.locator(this.feature_subcontent_shop_management)).toHaveText("Kurangi resiko stok tidak sinkron atau pun pesanan lupa diproses karena repot mesti buka semua marketplace.");
    await expect(this.page.locator(this.feature_redirection_shop_management)).toHaveText("Pelajari Lebih Lanjut ");
    await expect(this.page.locator(this.feature_image_shop_management)).toBeVisible();
}

async accessFeatureShopManajemen(){
    await this.page.waitForSelector(this.feature_redirection_shop_management);
    await this.page.click(this.feature_redirection_shop_management);
    await this.page.locator(this.melaka_help_center_title_page).isVisible();
    await this.page.locator(this.melaka_help_center_title_page).first().waitFor();
    await expect(this.page.locator(this.melaka_help_center_title_page)).toHaveText("Melaka Help Center");
}

async validateFeatureAccountingJurnalContent(){
    await this.page.waitForSelector(this.feature_title_acc_jurnal);
    await expect(this.page.locator(this.feature_title_acc_jurnal)).toHaveText("Catatan Keuangan");
    await expect(this.page.locator(this.feature_content_acc_jurnal)).toHaveText("Lihat hasil penjualan di semua toko online dengan mudah");
    await expect(this.page.locator(this.feature_subcontent_acc_jurnal)).toHaveText("Tidak pusing lihat laporan penjualan satu per satu dari tiap marketplace. Melaka bisa tampilkan semuanya untukmu.");
    await expect(this.page.locator(this.feature_redirection_acc_jurnal)).toHaveText("Pelajari Lebih Lanjut ");
    await expect(this.page.locator(this.feature_image_acc_jurnal)).toBeVisible();
}

async accessFeatureAccountingJurnal(){
    await this.page.waitForSelector(this.feature_redirection_acc_jurnal);
    await this.page.click(this.feature_redirection_acc_jurnal);
    await this.page.locator(this.melaka_help_center_title_page).isVisible();
    await this.page.locator(this.melaka_help_center_title_page).first().waitFor();
    await expect(this.page.locator(this.melaka_help_center_title_page)).toHaveText("Melaka Help Center");
}

async validateFeatureConsumerDemographyContent(){
    await this.page.waitForSelector(this.feature_title_consumer);
    await expect(this.page.locator(this.feature_title_consumer)).toHaveText("Analisis Pelanggan & Promosi");
    await expect(this.page.locator(this.feature_content_consumer)).toHaveText("Bikin promosi yang tepat gak bingung kalau tahu targetnya!");
    await expect(this.page.locator(this.feature_subcontent_consumer)).toHaveText("Maksimalkan keuntungan dari promosi yang kamu buat dengan mengetahui target pasarmu supaya promosimu tepat sasaran.");
    await expect(this.page.locator(this.feature_redirection_consumer)).toHaveText("Pelajari Lebih Lanjut ");
    await expect(this.page.locator(this.feature_image_consumer)).toBeVisible();
}

async accessFeatureConsumerDemography(){
    await this.page.waitForSelector(this.feature_redirection_consumer);
    await this.page.click(this.feature_redirection_consumer);
    await this.page.locator(this.melaka_help_center_title_page).isVisible();
    await this.page.locator(this.melaka_help_center_title_page).first().waitFor();
    await expect(this.page.locator(this.melaka_help_center_title_page)).toHaveText("Melaka Help Center");
}

async validateFeatureSellingIdeaContent(){
    await this.page.waitForSelector(this.feature_title_selling_idea);
    await expect(this.page.locator(this.feature_title_selling_idea)).toHaveText("Cari Ide Buat Bantu Jualan");
    await expect(this.page.locator(this.feature_content_selling_idea)).toHaveText("Cari ide produk mudah banget dibantu sama AI");
    await expect(this.page.locator(this.feature_subcontent_selling_idea)).toHaveText("Cari ide produk ga ribet lagi, kali ini dibantu sama Kecerdasan Buatan (AI), yuk cobain di Melaka!");
    await expect(this.page.locator(this.feature_redirection_selling_idea)).toHaveText("Pelajari Lebih Lanjut ");
    await expect(this.page.locator(this.feature_image_selling_idea)).toBeVisible();
}

async accessFeatureSellingIdea(){
    await this.page.waitForSelector(this.feature_redirection_selling_idea);
    await this.page.click(this.feature_redirection_selling_idea);
}

async validateFeatureMelakaAcademyContent(){
    await this.page.waitForSelector(this.feature_title_melaka_academy);
    await expect(this.page.locator(this.feature_title_melaka_academy)).toHaveText("WEBINAR");
    await expect(this.page.locator(this.feature_content_melaka_academy)).toHaveText("Ikut webinar ekslusif untuk menambah ilmu berbisnis");
    await expect(this.page.locator(this.feature_subcontent_melaka_academy)).toHaveText("Sebagai pengguna Melaka, kamu dapat mengikuti webinar-webinar keren yang diadakan oleh Melaka, lho!");
    await expect(this.page.locator(this.feature_redirection_melaka_academy)).toHaveText("Pelajari Lebih Lanjut ");
    await expect(this.page.locator(this.feature_image_melaka_academy)).toBeVisible();
}

async accessFeatureMelakaAcademy(){
    await this.page.waitForSelector(this.feature_redirection_melaka_academy);
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.feature_redirection_melaka_academy)
    ]);
    await expect(newPage).toHaveURL(/.*\/events/);
    page = newPage
    return page;
}

async validateTestimonialContent(){
    await this.page.waitForSelector(this.testimonial_title);
    await expect(this.page.locator(this.testimonial_title)).toHaveText("1.000+ penjual online sudah menggunakan Melaka");
    await expect(this.page.locator(this.testimonial_first_content)).toHaveText("“Seriously, helpful banget!”");
    await expect(this.page.locator(this.testimonial_first_content_sender)).toHaveText("Imanda Restika - Soleram");
    await expect(this.page.locator(this.testimonial_second_content)).toHaveText("“So far sudah oke! Totally helpful!”");
    await expect(this.page.locator(this.testimonial_second_content_sender)).toHaveText("Ahmad Nurul Fajri - Luxcrime");
    await expect(this.page.locator(this.testimonial_third_content)).toHaveText("“Love it! Fitur nya lengkap banget.”");
    await expect(this.page.locator(this.testimonial_third_content_sender)).toHaveText("Denny Santoso - Bonnels");
}

async goToRequestDemoFromTestimonial(){
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.testimonial_request_demo)
      ]);
    await expect(page2).toHaveURL('https://api.whatsapp.com/send/?phone=6287777760336&text=Hi+Admin%2C+saya+mau+dijadwalkan+untuk+demo&type=phone_number&app_absent=0');
    await page2.close();
}

async goToStartNowFromTestimonialSection(user_type){
    await this.page.click(this.testimonial_start_now_btn);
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

async clickFooterMPIntegration() {
    await this.page.waitForSelector(this.marketplace_integration_txt_link);
    await this.page.click(this.marketplace_integration_txt_link);
    await expect(this.page.locator(this.marketplace_integration_txt_link)).toHaveAttribute('href','#marketplace-integration');
}

async clickFooterInventoriManajemen() {
    await this.page.waitForSelector(this.manajemen_inventori_txt_link);
    await this.page.click(this.manajemen_inventori_txt_link);
    await expect(this.page.locator(this.manajemen_inventori_txt_link)).toHaveAttribute('href','#store-management');
}

async clickFooterOrderManajemen() {
    await this.page.waitForSelector(this.manajemen_order_txt_link);
    await this.page.click(this.manajemen_order_txt_link);
    await expect(this.page.locator(this.manajemen_order_txt_link)).toHaveAttribute('href','#store-management');
}

async clickFooterAccountingJurnal() {
    await this.page.waitForSelector(this.accounting_jurnal_txt_link);
    await this.page.click(this.accounting_jurnal_txt_link);
    await expect(this.page.locator(this.accounting_jurnal_txt_link)).toHaveAttribute('href','#accounting');
}

async clickFooterConsumerDemographic() {
    await this.page.waitForSelector(this.consumer_demografis_txt_link);
    await this.page.click(this.consumer_demografis_txt_link);
    await expect(this.page.locator(this.consumer_demografis_txt_link)).toHaveAttribute('href','#promotion');
}

async clickFooterMPPromotion() {
    await this.page.waitForSelector(this.marketplace_promotion_txt_link);
    await this.page.click(this.marketplace_promotion_txt_link);
    await expect(this.page.locator(this.marketplace_promotion_txt_link)).toHaveAttribute('href','#promotion');
}

async clickFooterSellingIdea() {
    await this.page.waitForSelector(this.selling_idea_txt_link);
    await this.page.click(this.selling_idea_txt_link);
    const newPage = await this.page.context().waitForEvent('page');
    await expect(newPage).toHaveURL(/.*\/selling-ideas/);
}

async clickFooterTiktok() {
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.melaka_tiktok)
      ]);
    await expect(page2).toHaveURL('https://www.tiktok.com/@melaka_app');
    await page2.close();
}

async clickFooterInstagram() {
    try {
        const [page2] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.click(this.melaka_instagram)
          ]);
        await expect(page2).toHaveURL('https://www.instagram.com/melaka_app/');
        await page2.close();
    } catch (error) {
        const [page2] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.click(this.melaka_instagram)
          ]);
        //get the url of the current page
        const url=await page2.url();
        expect(url).toContain("melaka_app");
        expect(url).toContain("www.instagram.com");
        await page2.close();
    }
}

async clickFooterFacebook() {
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.melaka_facebook)
      ]);
    await expect(page2).toHaveURL('https://www.facebook.com/people/Melaka-App/100088205575106/?mibextid=ZbWKwL');
    await page2.close();
}

async clickFooterYoutube() {
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.melaka_youtube)
      ]);
    await expect(page2).toHaveURL('https://www.youtube.com/@melaka_app/videos');
    await page2.close();
}

async goToStartNowFromAboveFooterSection(user_type){
    await this.page.click(this.above_footer_start_now_btn);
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

async validateAboveFooterContent() {
    await this.page.waitForSelector(this.above_footer_start_now_btn);
    await expect(this.page.locator(this.above_footer_certified)).toHaveText("Keamanan & Privasi Terjamin");
    await expect(this.page.locator(this.above_footer_customer_service)).toHaveText("Layanan Pelanggan 24/7");
}

async goToStartNowFromVideoSection(user_type){
    await this.page.click(this.video_start_now_btn);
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

}
module.exports = {LandingPage};