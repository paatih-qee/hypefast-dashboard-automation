const { expect } = require("@playwright/test");
const {LandingPage} = require('./LandingPage');

class RegisterPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
    this.header = new LandingPage(this.page);
    // headers
    this.home_menu = '[data-testid="landing__menu__home"]:visible';
    this.edukasi_menu = '[data-testid="landing__menu__education"]:visible';
    this.edukasi_join_our_event_dropdown_menu = '[data-testid="landing__dropdown-menu__join-our-event"]:visible';
    this.edukasi_learning_center_dropdown_menu = '[data-testid="landing__dropdown-menu__learning-centre"]:visible';
    // register form
    this.register_title_text = '[data-testid="register__text__title"]';
    this.register_subtitle_text = '[data-testid="register__text__subtitle"]';
    this.nama_text_field = '[data-testid="register__text-field__name"]';
    this.nama_error_message = '[data-testid="register__text-field__name__error"]';
    this.email_text_field = '[data-testid="register__text-field__email"]';
    this.email_error_message = '[data-testid="register__text-field__email__error"]';
    this.nomor_telepon_text_field = '[data-testid="register__text-field__phone-number"]';
    this.nomor_telepon_error_message = '[data-testid="register__text-field__phone-number__error"]';
    this.kata_sandi_text_field = '[data-testid="register__text-field__password"]';
    this.kata_sandi_eye_icon= '[data-testid="register__icon__eye-password"]';
    this.kata_sandi_error_message = '[data-testid="register__text-field__password__error"]';
    this.konfirmasi_kata_sandi_text_field = '[data-testid="register__text-field__confirm-password"]';
    this.konfirmasi_kata_sandi_eye_icon= '[data-testid="register__icon__eye-confirm-password"]';
    this.konfirmasi_kata_sandi_error_message = '[data-testid="register__text-field__confirm-password__error"]';
    this.daftar_sekarang_button = '[data-testid="register__button__sign-up"]';
    this.syarat_dan_ketentuan_link = '[data-testid="register__text-link__tnc"] a';
    this.masuk_link = '[data-testid="register__text-link__login"] a';
    this.register_tnc_checkbox= '[data-testid="register__checkbox__tnc"]';
    //success register
    this.register_complete_title_text = '[data-testid="register-complete__text__title"]';
    this.register_complete_email_verification_sticky_box = '[data-testid="register-complete__sticky-box__verification"]';
    this.register_complete_email_verification_sticky_box_text = '[data-testid="register-complete__sticky-box-text__verification"]';
    this.register_complete_text = '[data-testid="register-complete__text__subtitle"]';
    this.register_complete_lanjut_ke_dashboard_button = '[data-testid="register-complete__button__go-to-dashboard"]';
    // melaka logo
    this.melaka_logo = '[data-testid="landing__logo__melaka"]';
}

async goToRegisterPage() {

    const pageUrl = this.url + '/register';
    await this.page.goto(pageUrl,{waitUntil:"domcontentloaded", timeout:15000});
}

async validateRegisterFormWithEmptyText() {
    // validate empty name text field
    await this.page.click(this.nama_text_field);
    await this.page.fill(this.nama_text_field, "");
    // validate empty email text field
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, "" );
    // validate empty email text field
    await this.page.click(this.nomor_telepon_text_field);
    await this.page.fill(this.nomor_telepon_text_field,"");
    // validate empty password text field
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "");
    // validate empty password confirmation text field
    await this.page.click(this.konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, "");
    //click button register
    await this.page.click(this.daftar_sekarang_button);
    // assert error message
    await expect(this.page.locator(this.nama_error_message)).toHaveText('Wajib diisi.');
    await expect(this.page.locator(this.nama_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.email_error_message)).toHaveText('Wajib diisi.');
    await expect(this.page.locator(this.email_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveText('Wajib diisi.');
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toHaveText('Wajib diisi.');
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
}

async validateRegisterFormWithInvalidFormat() {
    // validate invalid name text field
    await this.page.click(this.nama_text_field);
    await this.page.fill(this.nama_text_field, "adi");
    // validate invalid email text field
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field,"adiseorangkapiten.com" );
    // validate invalid phone number text field
    await this.page.click(this.nomor_telepon_text_field);
    await this.page.fill(this.nomor_telepon_text_field,"+123123");
    await this.page.locator(this.nomor_telepon_text_field).press('Enter');
    await expect(this.page.locator(this.nama_error_message)).toHaveText('Wajib diisi, min. 5 karakter.');
    await expect(this.page.locator(this.nama_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.email_error_message)).toHaveText('Harap isi dengan format yang benar.');
    await expect(this.page.locator(this.email_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.nomor_telepon_error_message)).toHaveText('Min. 10 angka, boleh memakai "+" untuk karakter pertama.');
    await expect(this.page.locator(this.nomor_telepon_error_message)).toHaveAttribute('class', /text-red-R700/);
    // validate invalid format kata sandi text field
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "mempunyaipedangpendek");
    await this.page.locator(this.kata_sandi_text_field).press('Enter');
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "12345678");
    await this.page.locator(this.kata_sandi_text_field).press('Enter');
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "qwe123");
    await this.page.locator(this.kata_sandi_text_field).press('Enter');
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    // validate invalid konfirmasi kata sandi text field
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "qwer1234");
    await this.page.locator(this.kata_sandi_text_field).press('Enter');
    await this.page.click(this.konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, "mempunyaipedangpanjang");
    await this.page.locator(this.konfirmasi_kata_sandi_text_field).press('Enter');
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toHaveText('Belum sesuai dengan kata sandi.');
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, "QWER1234");
    await this.page.locator(this.konfirmasi_kata_sandi_text_field).press('Enter');
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toHaveText('Belum sesuai dengan kata sandi.');
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
}

async registerNewUserToSAASDashboard(user) {
    // fill registration form
    await this.page.click(this.nama_text_field);
    await this.page.fill(this.nama_text_field, await user.name);
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await user.email);
    await this.page.click(this.nomor_telepon_text_field);
    await this.page.fill(this.nomor_telepon_text_field, await user.phone);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, await user.password);
    await this.page.click(this.konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, await user.password);

    let isSelected = await this.page.locator(this.register_tnc_checkbox).isChecked();
    if (isSelected) {
        await this.page.locator(this.register_tnc_checkbox).uncheck();
    }

    await this.page.click(this.register_tnc_checkbox);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.daftar_sekarang_button);
    // assert registration complete
    try {
        await this.page.waitForSelector(this.register_complete_title_text);
        await expect(this.page.locator(this.register_complete_title_text)).toHaveText('Akunmu selesai dibuat!');
        await expect(this.page.locator(this.register_complete_email_verification_sticky_box).first()).toBeVisible();
        await expect(this.page.locator(this.register_complete_email_verification_sticky_box_text)).toHaveText('Link verifikasi telah dikirim ke email.Cek emailmu untuk verifikasi akun');
        await expect(this.page.locator(this.register_complete_text)).toHaveText('Sekarang, kamu bisa memulai menggunakan Melaka. Yuk, mulai eksplorasimu!');
        // goes to homepage
        await this.page.click(this.register_complete_lanjut_ke_dashboard_button);
        await expect(this.page).toHaveURL(this.url, {timeout:10000});
    } catch (error) {
        await expect(this.page).toHaveURL('https://dashboard.staging.melaka.io/', {timeout:10000});
    }
}

async failedToAddRegisteredEmail(user) {
    const registered_user = process.env[this.env+'_REGISTERED_EMAIL'];
    // fill registration form
    await this.page.click(this.nama_text_field);
    console.log(await user.name);
    await this.page.fill(this.nama_text_field, await user.name);
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, registered_user);
    await this.page.click(this.nomor_telepon_text_field);
    await this.page.fill(this.nomor_telepon_text_field, await user.phone);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, await user.password);
    await this.page.click(this.konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, await user.password);
    await expect(this.page.locator(this.daftar_sekarang_button)).toBeDisabled();
    await this.page.click(this.register_tnc_checkbox);
    await expect(this.page.locator(this.daftar_sekarang_button)).toBeEnabled();
    await this.page.click(this.daftar_sekarang_button);
    await expect(this.page.locator(this.email_error_message)).toHaveText('Maaf, identitas sudah digunakan. Silakan coba yang lain.');
    await expect(this.page.locator(this.email_error_message)).toHaveAttribute('class', /text-red-R700/);
}

async goToHomeFromRegisterPage() {
    const home_url = process.env[this.env+'_SAAS_LANDINGPAGE_URL'];
    var flag = process.env[this.env+'_NEW_LANDING_FLAG'];

    if (flag === 'TRUE'){
        await this.page.click(this.melaka_logo);
        await this.page.waitForTimeout(1000);
        await expect(this.page).toHaveURL(process.env[this.env+'_SAAS_LANDINGPAGE_URL']);
    } else {
        await this.page.waitForTimeout(3000);
        await this.header.checkMobileView();
        await this.page.click(this.home_menu);
        await this.page.waitForTimeout(3000);
        await expect(this.page).toHaveURL(home_url);
    }
}

async goToEvenPageFromRegisterPage() {
    await this.page.waitForTimeout(2000);
    await this.header.checkMobileView();
    await this.page.click(this.edukasi_menu);
    await this.page.click(this.edukasi_join_our_event_dropdown_menu);
    await this.page.waitForTimeout(3000);
    await expect(this.page).toHaveURL(/.*\/join/);
}

async goToLearningPageFromRegisterPage() {
    await this.page.waitForTimeout(2000);
    await this.header.checkMobileView();
    await this.page.click(this.edukasi_menu);
    await this.page.click(this.edukasi_learning_center_dropdown_menu);
    await this.page.waitForTimeout(3000);
    await expect(this.page).toHaveURL(/.*\/learn/);
}

async goToLoginPageFromRegisterPage(){
    await this.page.click(this.masuk_link);
    await this.page.waitForTimeout(3000);
    await expect(this.page).toHaveURL(/.*\/login/);
}

async goToSyaratdanKentuanPageFromRegisterPage(){
    const [newTab] = await Promise.all([
        this.page.waitForEvent('popup'),
        await  this.page.click(this.syarat_dan_ketentuan_link)
    ]);
    const url = await newTab.url();
    expect(url).toContain("term-condition");
}

async registerSaasDashboardUsingNewEmail(update_email_data) {
    // fill registration form
    await this.page.fill(this.nama_text_field, 'joni Lasna');
    await this.page.fill(this.email_text_field, await update_email_data.email);
    await this.page.fill(this.kata_sandi_text_field, 'Testingdev123');
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, 'Testingdev123');

    let isSelected = await this.page.locator(this.register_tnc_checkbox).isChecked();
    if (isSelected) {
        await this.page.locator(this.register_tnc_checkbox).uncheck();
    }

    await this.page.click(this.register_tnc_checkbox);
    await this.page.click(this.daftar_sekarang_button);
    // assert registration complete
    await expect(this.page.locator(this.email_error_message)).toHaveText('Maaf, identitas sudah digunakan. Silakan coba yang lain.');
}
}
module.exports = {RegisterPage};
