const { expect } = require("@playwright/test");

class LandingPage {

constructor(page) {
    this.page = page;
    this.url = process.env.SAAS_DASHBOARD_STAGING_URL;

    //locators
    this.Home_txt_link = '';
    this.Edukasi_drop_list = '';
        this.Join_our_Event_from_Edukasi_drop_list = '';
        this.learning_Center_from_Edukasi_drop_list = '';
    this.Masuk_btn = '';
    this.Daftar_Sekarang_btn = '';
    this.Link_Register_Banner = '';
    this.Pelajari_lebih_Lanjut_btn = '';
    this.Mulai_Ceritamu_btn = '';
    this.Hubungi_Kami_btn = '';
    this.Join_our_Event_txt_link = '';
    this.Learning_Center_txt_link = '';
    this.Prifasi_dan_Keamanan_Data_txt_link = '';
    this.Syarat_dan_Ketentuan_txt_link = '';
    this.Manajemen_Promosi_txt_link = '';
    this.Hubungkan_Toko_Online_txt_link = '';
    this.Manajemen_Stok_txt_link = '';
    this.Evaluasi_Kinerja_txt_link = '';
    this.Manajemen_Pesanan_txt_link = '';
    this.Interaksi_Pelanggan_txt_link = '';
}
async goToLoginPage() {
    await this.page.goto(this.url);
    await this.page.click(this.Masuk_btn);
}
async goToRegisterPage() {
    await this.page.goto(this.url);
    await this.page.click(this.Daftar_Sekarang_btn);
}
async goToJoinEventPageFromEdukasiDroplist() {
    await this.page.goto(this.url);
    await this.page.click(this.Edukasi_drop_list);
    await this.page.click(this.Join_our_Event_from_Edukasi_drop_list);
}
async goToLearningCenterPageFromEdukasiDroplist() {
    await this.page.goto(this.url);
    await this.page.click(this.Edukasi_drop_list);
    await this.page.click(this.Join_our_Event_from_Edukasi_drop_list);
}
async goToPelajariLebihLanjutPage() {
    await this.page.goto(this.url);
    await this.page.click(this.Pelajari_lebih_Lanjut_btn);
}
async goToMulaiCeritamuPage() {
    await this.page.goto(this.url);
    await this.page.click(this.Mulai_Ceritamu_btn);
}
async goToHubungiKamiPage() {
    await this.page.goto(this.url);
    await this.page.click(this.Hubungi_Kami_btn);
}
async goToEventPage() {
    await this.page.goto(this.url);
    await this.page.click(this.Join_our_Event_txt_link);
}
async goToEdukasiPage() {
    await this.page.goto(this.url);
    await this.page.click(this.Edukasi_txt_link);
}async goToLearningCenterPage() {
    await this.page.goto(this.url);
    await this.page.click(this.Learning_Center_txt_link);
}
async goToPrivasiPage() {
    await this.page.goto(this.url);
    await this.page.click(this.Prifasi_dan_Keamanan_Data_txt_link);
}
async goToSyaratDanKetentuanPage() {
    await this.page.goto(this.url);
    await this.page.click(this.Syarat_dan_Ketentuan_txt_link);
}
}
module.exports = {LandingPage};