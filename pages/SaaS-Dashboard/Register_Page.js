const { expect } = require("@playwright/test");

class Register_Page {

constructor(page) {
    this.page = page;

    //locators
    this.Home_txt_link = '';
    this.Edukasi_drop_list = '';
        this.Join_our_Event_from_Edukasi_drop_list = ''; 
        this.learning_Center_from_Edukasi_drop_list = '';
    this.Register_Page_text = '';
    this.Nama_texbox = '';
    this.Email_textbox = '';
    this.Nomor_Telepon_textbox = '';
    this.Kata_Sandi_textbox = '';
        this.Mata_icon_Kata_Sandi_textbox = '';
    this.Konfirmasi_Kata_Sandi_textbox = '';
        this.Mata_icon_Konfirmasi_Kata_Sandi_textbox = '';
    this.Daftar_Sekarang_btn = '';
    this.Syarat_dan_Ketentuan_txt_link = '';
    this.Masuk_txt_link

    //success register
    this.Success_txt = ''; 
    this.Verifikasi_email_notifikasi = '';
    this.lanjut_ke_dashboard_btn = '';

    //pesan error
    this.Nama_error_message = '';
    this.Email_error_message = '';
    this.Nomor_Telepon_error_message = '';
    this.Kata_Sandi_error_message = '';
    this.Konfirmasi_Kata_Sandi_error_message = '';
}
async validRegister() {
    await this.page.fill(this.Nama_texbox, process.env.NAMA_SAAS_USER);
    await this.page.fill(this.Email_textbox, process.env.USER_EMAIL_REGISTER);
    await this.page.fill(this.Nomor_Telepon_textbox, process.env.NOMER_TELEPON_SAAS);
    await this.page.fill(this.Kata_Sandi_textbox, process.env.PASS_REGISTER);
    await this.page.fill(this.Konfirmasi_Kata_Sandi_textbox, process.env.PASS_REGISTER);
    await this.page.click(this.Daftar_Sekarang_btn);
        await expect(this.page.locator(this.Success_txt)).toContainText('Akunmu selesai dibuat!');
        await expect(this.page.locator(this.Verifikasi_email_notifikasi)).toContainText('Link verifikasi telah dikirim ke email!');
    await this.page.click(this.lanjut_ke_dashboard_btn);
        //validasi di home page
}
async validationRegisterPage() {
    //kosongin lalu klik daftar
    await this.page.click(this.Daftar_Sekarang_btn);
        await expect(this.page.locator(this.Nama_error_message)).toContainText('Wajib diisi, min.5 karakter.');
        await expect(this.page.locator(this.Email_error_message)).toContainText('Wajib diisi');
        await expect(this.page.locator(this.Nomor_Telepon_error_message)).toContainText('Min. 10 angka, boleh memakai "+" untuk karakter pertama.');
        await expect(this.page.locator(this.Kata_Sandi_error_message)).toContainText('Min. 6 karakter, harus kombinasi dari huruf fan angka.');
        await expect(this.page.locator(this.Konfirmasi_Kata_Sandi_error_message)).toContainText('Wajib diisi');
    await this.page.fill(this.Nama_texbox,"adi ");
    await this.page.fill(this.Email_textbox,"adiseorangkapiten.com" );
    await this.page.fill(this.Nomor_Telepon_textbox,"+123123");
    await this.page.fill(this.Kata_Sandi_textbox, "mempunyaipedangpendek");
    await this.page.fill(this.Konfirmasi_Kata_Sandi_textbox, "mempunyaipedangpanjang");
    await this.page.click(this.Daftar_Sekarang_btn);
        await expect(this.page.locator(this.Nama_error_message)).toContainText('Wajib diisi, min.5 karakter.');
        await expect(this.page.locator(this.Email_error_message)).toContainText('Harap isi dengan format yang benar');
        await expect(this.page.locator(this.Nomor_Telepon_error_message)).toContainText('Min. 10 angka, boleh memakai "+" untuk karakter pertama.');
        await expect(this.page.locator(this.Kata_Sandi_error_message)).toContainText('Min. 6 karakter, harus kombinasi dari huruf fan angka.');
        await expect(this.page.locator(this.Konfirmasi_Kata_Sandi_error_message)).toContainText('Belum sesuai dengan kata sandi');
}
async goToHomeFromRegisterPage() {
    await this.page.click(this.Home_txt_link);
}
async goToEvenPageFromRegisterPage() {
    await this.page.click(this.Edukasi_drop_list);
    await this.page.click(this.Join_our_Event_from_Edukasi_drop_list);
}
async goToLearningPageFromRegisterPage() {
    await this.page.click(this.Edukasi_drop_list);
    await this.page.click(this.learning_Center_from_Edukasi_drop_list);
}
async goToLoginPageFromRegisterPage(){
    await this.page.click(this.Masuk_txt_link);
}
}
module.exports = {Register_Page};