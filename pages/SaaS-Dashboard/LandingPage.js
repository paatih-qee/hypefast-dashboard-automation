const { expect } = require("@playwright/test");

class LandingPage {

constructor(page) {
    this.page = page;
    this.url = process.env.SAAS_DASHBOARD_STAGING_URL;
    //locators
    //header
    this.home_txt_link = '[data-testid="landing__menu__home"]';
    this.edukasi_drop_list = '[data-testid="landing__menu__education"]';
    this.masuk_btn = '[data-testid="landing__button__login"]';
    this.daftar_sekarang_btn = '[data-testid="landing-header__button__sign-up"]';
    this.link_register_banner = '[data-testid="landing-banner__button__sign-up"]';
    //Dropdown menu list edukasi
    this.join_our_event_from_edukasi_drop_list = '[data-testid="landing__dropdown-menu__join-our-event"]';
    this.learning_center_from_edukasi_drop_list = '[data-testid="landing__dropdown-menu__learning-centre"]';
    //body
    this.pelajari_lebih_lanjut_btn = '[data-testid="landing_section-banner__button__sign-up"]';
    this.mulai_ceritamu_btn = '[data-testid="landing__text-link__start-your-story"]';
    this.manajemen_promosi_txt_link = '[data-testid="landing__text-link__management-promotion"]';
    this.hubungkan_toko_online_txt_link = '[data-testid="landing__text-link__online-store"]';
    this.manajemen_stok_txt_link = '[data-testid="landing__text-link__management-stock"]';
    this.evaluasi_kinerja_txt_link = '[data-testid="landing__text-link__perfomance-evaluation"]';
    this.manajemen_pesanan_txt_link = '[data-testid="landing__text-link__order-management"]';
    this.interaksi_pelanggan_txt_link = '[data-testid="landing__text-link__customer-interaction"]';
    //footer
    this.hubungi_kami_btn = '[data-testid="landing__text-link__contact-us"]';
    this.join_our_event_txt_link = '[data-testid="landing-footer__text-link__join-our-event"]';
    this.learning_centre_txt_link = '[data-testid="landing-footer__text-link__learning-centre"]';
    this.privasi_dan_keamanan_data_txt_link = '[data-testid="landing__text-link__privacy"]';
    this.syarat_dan_ketentuan_txt_link = '[data-testid="landing__text-link__term-and-condition"]';
}

async goToHomePage() {
    await this.page.goto(this.url);
    await this.page.click(this.home_txt_link);
    await expect(this.page).toHaveURL(/.*\/home/);
    await expect(this.page.locator(this.home_txt_link)).toContainText('Home');
}

async goToJoinEventPageFromEdukasiDroplist() {
    await this.page.goto(this.url);
    await this.page.click(this.edukasi_drop_list);
    await this.page.click(this.join_our_event_from_edukasi_drop_list);
    await expect(this.page).toHaveURL(/.*\/join-our-event/);
}

async goToLearningCentrePageFromEdukasiDroplist() {
    await this.page.goto(this.url);
    await this.page.click(this.edukasi_drop_list);
    await this.page.click(this.learning_center_from_edukasi_drop_list);
    await expect(this.page).toHaveURL(/.*\/learning-centre/);
}

async goToLoginPage() {
    await this.page.goto(this.url);
    await this.page.click(this.masuk_btn);
    await expect(this.page).toHaveURL(/.*\/login/);
}

async goToRegisterPage() {
    await this.page.goto(this.url);
    await this.page.click(this.daftar_Sekarang_btn);
    await expect(this.page).toHaveURL(/.*\/register/);
}

async goToRegisterPageFromBanner() {
    await this.page.goto(this.url);
    await this.page.click(this.link_register_banner);
    await expect(this.page).toHaveURL(/.*\/register/);
}

async goToPelajariLebihLanjutPage() {
    await this.page.goto(this.url);
    await this.page.click(this.pelajari_lebih_lanjut_btn);
    await expect(this.page).toHaveURL(/.*\/learning-centre/);
}

async goToMulaiCeritamuPage() {
    await this.page.goto(this.url);
    await this.page.click(this.mulai_ceritamu_btn);
    await expect(this.page).toHaveURL(/.*\/learning-centre/);
}

async goToManajemenPromosiPage() {
    await this.page.goto(this.url);
    await this.page.click(this.manajemen_promosi_txt_link);
    await expect(this.page).toHaveURL(/.*\/learning-centre/);
}

async goToHubungkanTokoOnlinePage() {
    await this.page.goto(this.url);
    await this.page.click(this.hubungkan_toko_online_txt_link);
    await expect(this.page).toHaveURL(/.*\/learning-centre/);
}

async goToManajemenStokPage() {
    await this.page.goto(this.url);
    await this.page.click(this.manajemen_stok_txt_link);
    await expect(this.page).toHaveURL(/.*\/learning-centre/);
}

async goToEvaluasiKinerjaPage() {
    await this.page.goto(this.url);
    await this.page.click(this.evaluasi_kinerja_txt_link);
    await expect(this.page).toHaveURL(/.*\/learning-centre/);
}

async goToManajemenPesananPage() {
    await this.page.goto(this.url);
    await this.page.click(this.manajemen_pesanan_txt_link);
    await expect(this.page).toHaveURL(/.*\/learning-centre/);
}

async goToInteraksiPelangganPage() {
    await this.page.goto(this.url);
    await this.page.click(this.interaksi_pelanggan_txt_link);
    await expect(this.page).toHaveURL(/.*\/learning-centre/);
}

async goToHubungiKamiPage() {
    await this.page.goto(this.url);
    await this.page.click(this.hubungi_kami_btn);
    await expect(this.page).toHaveURL(/.*\/hubungi-kami/);
}

async goToEventPage() {
    await this.page.goto(this.url);
    await this.page.click(this.join_our_event_txt_link);
    await expect(this.page).toHaveURL(/.*\/join-our-event/);
}

async goToLearningCenterPage() {
    await this.page.goto(this.url);
    await this.page.click(this.learning_centre_txt_link);
    await expect(this.page).toHaveURL(/.*\/learning-centre/);
}

async goToPrivasiPage() {
    await this.page.goto(this.url);
    await this.page.click(this.privasi_dan_keamanan_data_txt_link);
    await expect(this.page).toHaveURL(/.*\/privacy/);
}

async goToSyaratDanKetentuanPage() {
    await this.page.goto(this.url);
    await this.page.click(this.syarat_dan_ketentuan_txt_link);
    await expect(this.page).toHaveURL(/.*\/tnc/);
}

}
module.exports = {LandingPage};