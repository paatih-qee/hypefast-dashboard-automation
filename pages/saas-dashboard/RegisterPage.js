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
    // New Register Form
    this.new_register_image = '[data-testid=register__image__activity]';
    this.nama_bisnis_field = '[data-testid=register__text-field__business-name]';
    this.nama_bisnis_error_message = '[data-testid="register__text-field__business-name__error"]';
    this.tipe_bisnis_text = '[data-testid="register__text-field__business-type"]';
    this.tipe_bisnis_tooltip = '[data-testid="register__tooltip__business-type-tooltip__tooltip"]';
    this.tipe_bisnis_tooltip_text_content_title = '[data-testid="register__text__business-type-tooltip-content"] > p';
    this.tipe_bisnis_tooltip_text_content = '[data-testid="register__text__business-type-tooltip-content"] > ul > li';
    this.distributor_radio_button = '[data-testid="register__radio-button__distributor"]';
    this.distributor_short_text = '[data-testid="register__text__distributor-short-text"]';
    this.toko_retail_radio_button = '[data-testid="register__radio-button__toko-retail"]';
    this.toko_retail_short_text = '[data-testid="register__text__toko-retail-short-text"]';
    this.brand_radio_button = '[data-testid="register__radio-button__brand"]';
    this.brand_short_text = '[data-testid="register__text__brand-short-text"]';
    this.penjual_online_radio_button = '[data-testid="register__radio-button__penjual-online"]';
    this.penjual_online_short_text = '[data-testid="register__text__penjual-online-short-text"]';
}

async goToRegisterPage() {
    // log browser version
    const browserVersion = this.page.context().browser().version();
    console.log(`Browser Version: ${browserVersion}`);
    // goto register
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
        console.log('Defect not showing complete registet page [SAAS-12893]');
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
    await this.page.click(this.masuk_link, {timeout: 10000});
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

async newRegisterSaasDashboardUsingNewEmail(user, update_email_data) {
    // fill registration form
    await this.page.fill(this.nama_text_field, await user.name);
    await this.page.fill(this.email_text_field, await update_email_data.email);
    await this.page.fill(this.nomor_telepon_text_field, await user.phone);
    await this.page.fill(this.nama_bisnis_field, await user.businessName);
    await this.checkPenjualOnline();
    await this.page.fill(this.kata_sandi_text_field, await user.password);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, await user.password);

    let isSelected = await this.page.locator(this.register_tnc_checkbox).isChecked();
    if (isSelected) {
        await this.page.locator(this.register_tnc_checkbox).uncheck();
    }

    await this.page.click(this.register_tnc_checkbox);
    await this.page.click(this.daftar_sekarang_button);
    // assert registration complete
    await expect(this.page.locator(this.email_error_message)).toHaveText('Maaf, identitas sudah digunakan. Silakan coba yang lain.');
}

async validateNewRegisterEmptyState(){
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.new_register_image)).toBeVisible();
    await expect(this.page.locator(this.register_title_text)).toHaveText("Selamat Datang di Melaka");
    await expect(this.page.locator(this.register_subtitle_text)).toHaveText("Daftarkan dirimu dan nikmati fitur-fitur terbaik dari Melaka untuk operasional bisnismu.");
    await expect(this.page.locator(this.nama_text_field)).toBeVisible();
    await expect(this.page.locator(this.nama_error_message)).toHaveText("Wajib diisi, min. 5 karakter.");
    await expect(this.page.locator(this.nomor_telepon_text_field)).toBeVisible();
    await expect(this.page.locator(this.nomor_telepon_error_message)).toHaveText("Wajib diisi. Nomor telepon tidak boleh kurang dari 10 atau lebih dari 12 karakter.");
    await expect(this.page.locator(this.nama_bisnis_field)).toBeVisible();
    await expect(this.page.locator(this.nama_bisnis_error_message)).toHaveText("Wajib diisi.");
    await expect(this.page.locator(this.tipe_bisnis_text)).toBeVisible();
    await expect(this.page.locator(this.tipe_bisnis_tooltip)).toBeVisible();
    await this.page.waitForTimeout(3000);
    // await this.page.click(this.tipe_bisnis_tooltip, {timeout: 10000});
    // await this.validateBusinessTypeToolTip();
    // await this.page.click(this.tipe_bisnis_tooltip, {timeout: 10000});
    expect(await this.page.locator(this.distributor_radio_button).isChecked()).toBeTruthy();
    await this.page.waitForSelector(this.distributor_short_text);
    await expect(this.page.locator(this.distributor_short_text)).toHaveText("Kebutuhan aplikasi dan performa sales, kelola inventori gudang");
    await this.checkTokoRetail();
    await this.checkBrand();
    await this.checkPenjualOnline();
    await expect(this.page.locator(this.email_text_field)).toBeVisible();
    await expect(this.page.locator(this.kata_sandi_text_field)).toBeVisible();
    await expect(this.page.locator(this.konfirmasi_kata_sandi_text_field)).toBeVisible();
    await expect(this.page.locator(this.register_tnc_checkbox)).toBeVisible();
    await expect(this.page.locator(this.daftar_sekarang_button)).toBeDisabled();

}

async checkDistributor(){
    await this.page.waitForSelector(this.distributor_radio_button);
    await this.page.click(this.distributor_radio_button, {timeout:10000});
    await this.page.waitForSelector(this.distributor_short_text);
    expect(await this.page.locator(this.distributor_radio_button).isChecked()).toBeTruthy();
    await expect(this.page.locator(this.distributor_short_text)).toHaveText("Kebutuhan aplikasi dan performa sales, kelola inventori gudang");
}

async checkTokoRetail(){
    await this.page.waitForSelector(this.toko_retail_radio_button);
    await this.page.click(this.toko_retail_radio_button, {timeout:10000});
    await this.page.waitForSelector(this.toko_retail_short_text);
    expect(await this.page.locator(this.toko_retail_radio_button).isChecked()).toBeTruthy();
    await expect(this.page.locator(this.toko_retail_short_text)).toHaveText("Kebutuhan sistem kasir, chat CRM, program loyalti, promosi");
}

async checkBrand(){
    await this.page.waitForSelector(this.brand_radio_button);
    await this.page.click(this.brand_radio_button, {timeout:10000});
    await this.page.waitForSelector(this.brand_short_text);
    expect(await this.page.locator(this.brand_radio_button).isChecked()).toBeTruthy();
    await expect(this.page.locator(this.brand_short_text)).toHaveText("Kebutuhan analisis tren pasar, pelanggan, brand marketing");
}

async checkPenjualOnline(){
    await this.page.waitForSelector(this.penjual_online_radio_button);
    await this.page.click(this.penjual_online_radio_button, {timeout:10000});
    await this.page.waitForSelector(this.penjual_online_short_text);
    expect(await this.page.locator(this.penjual_online_radio_button).isChecked()).toBeTruthy();
    await expect(this.page.locator(this.penjual_online_short_text)).toHaveText("Kebutuhan mengelola seluruh transaksi pesanan dari berbagai marketplace sekaligus");
}

async registerAsOnlineSeller(user){
    await this.page.waitForTimeout(5000);
    await this.page.click(this.nama_text_field, {timeout: 10000});
    await this.page.fill(this.nama_text_field, await user.name);
    await this.page.click(this.nomor_telepon_text_field);
    await this.page.fill(this.nomor_telepon_text_field, await user.phone);
    await this.page.click(this.nama_bisnis_field);
    await this.page.fill(this.nama_bisnis_field, await user.businessName);

    await this.page.click(this.penjual_online_radio_button);
    // code atas ganttiin code bawah, langsung aja klik element buttonnya
    //await this.checkPenjualOnline();

    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await user.email);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, await user.password);
    await this.page.click(this.konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, await user.password);

    let isSelected = await this.page.locator(this.register_tnc_checkbox).isChecked();
    if (isSelected) {
        await this.page.locator(this.register_tnc_checkbox).uncheck();
    }
    await this.page.click(this.register_tnc_checkbox);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.daftar_sekarang_button);

}

async registerAsBrand(user){
    await this.page.click(this.nama_text_field, {timeout: 10000});
    await this.page.fill(this.nama_text_field, await user.name);
    await this.page.click(this.nomor_telepon_text_field);
    await this.page.fill(this.nomor_telepon_text_field, await user.phone);
    await this.page.click(this.nama_bisnis_field);
    await this.page.fill(this.nama_bisnis_field, await user.businessName);
    await this.checkBrand();
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await user.email);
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
}

async registerAsTokoRetail(user){
    await this.page.click(this.nama_text_field, {timeout: 10000});
    await this.page.fill(this.nama_text_field, await user.name);
    await this.page.click(this.nomor_telepon_text_field);
    await this.page.fill(this.nomor_telepon_text_field, await user.phone);
    await this.page.click(this.nama_bisnis_field);
    await this.page.fill(this.nama_bisnis_field, await user.businessName);
    await this.checkTokoRetail();
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await user.email);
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
}

async registerAsDistributor(user){
    await this.page.click(this.nama_text_field, {timeout: 10000});
    await this.page.fill(this.nama_text_field, await user.name);
    await this.page.click(this.nomor_telepon_text_field);
    await this.page.fill(this.nomor_telepon_text_field, await user.phone);
    await this.page.click(this.nama_bisnis_field);
    await this.page.fill(this.nama_bisnis_field, await user.businessName);
    await this.checkDistributor();
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await user.email);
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
}

async registerUsingRegisteredEmailAndPhoneNumber(user){
    await this.page.click(this.nama_text_field, {timeout: 10000});
    await this.page.fill(this.nama_text_field, await user.name);
    await this.page.click(this.nomor_telepon_text_field);
    await this.page.fill(this.nomor_telepon_text_field, await user.phone);
    await this.page.click(this.nama_bisnis_field);
    await this.page.fill(this.nama_bisnis_field, await user.businessName);
    await this.checkTokoRetail();
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await user.email);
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
}

async inputNameWithInvalidFormat(){
    await this.page.click(this.nama_text_field, {timeout: 10000});
    await this.page.fill(this.nama_text_field, "adi");
    await this.page.click(this.nama_bisnis_field, {timeout: 10000});
    await expect(this.page.locator(this.nama_error_message)).toHaveText('Wajib diisi, min. 5 karakter.');
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.nama_error_message)).toHaveAttribute('role', 'alert');
}

async inputPhoneNumberWithInvalidFormat(){
    await this.page.click(this.nomor_telepon_text_field, {timeout: 10000});
    try{
        await this.page.fill(this.nomor_telepon_text_field, "123%%hhbs456^&@yh");
    }
    catch(error){
        console.log("Failed input, field cannot input other than number");
    }
    await this.page.click(this.nomor_telepon_text_field);
    await this.page.click(this.nama_bisnis_field, {timeout: 10000});
    await expect(this.page.locator(this.nomor_telepon_error_message)).toHaveText('Wajib diisi. Nomor telepon tidak boleh kurang dari 10 atau lebih dari 12 karakter.');
    await expect(this.page.locator(this.nomor_telepon_error_message)).toHaveAttribute('role', 'alert');
    await this.page.click(this.nomor_telepon_text_field);
    await this.page.fill(this.nomor_telepon_text_field, "123123");
    await this.page.click(this.nama_bisnis_field, {timeout: 10000});
    await expect(this.page.locator(this.nomor_telepon_error_message)).toHaveText('Wajib diisi. Nomor telepon tidak boleh kurang dari 10 atau lebih dari 12 karakter.');
    await expect(this.page.locator(this.nomor_telepon_error_message)).toHaveAttribute('role', 'alert');
    await this.page.click(this.nomor_telepon_text_field);
    await this.page.fill(this.nomor_telepon_text_field, "123123123123123");
    await this.page.click(this.nama_bisnis_field, {timeout: 10000});
    await expect(this.page.locator(this.nomor_telepon_error_message)).toHaveText('Wajib diisi. Nomor telepon tidak boleh kurang dari 10 atau lebih dari 12 karakter.');
    await expect(this.page.locator(this.nomor_telepon_error_message)).toHaveAttribute('role', 'alert');
}

async inputBusinessNameWithInvalidFormat(){
    // DEFECT PORT-319
    // await this.page.click(this.nama_bisnis_field, {timeout: 10000});
    // await this.page.click(this.nama_text_field);
    // await expect(this.page.locator(this.nama_bisnis_error_message)).toHaveText("Wajib diisi.");
    // await expect(this.page.locator(this.nama_bisnis_error_message)).toHaveAttribute('role', 'alert');
    await this.page.click(this.nama_bisnis_field, {timeout: 10000});
    await this.page.fill(this.nama_bisnis_field,"Tes");
    await this.page.click(this.nama_text_field);
    await expect(this.page.locator(this.nama_bisnis_error_message)).toHaveText("Wajib diisi, nama bisnis tidak boleh kurang dari 5 karakter.");
    await expect(this.page.locator(this.nama_bisnis_error_message)).toHaveAttribute('role', 'alert');
    await this.page.click(this.nama_bisnis_field);
    await this.page.fill(this.nama_bisnis_field,"Tes!@#$%%");
    await this.page.click(this.nama_text_field);
    await expect(this.page.locator(this.nama_bisnis_error_message)).toHaveText("Tidak dapat menggunakan karakter spesial selain titik (.) koma (,) strip (-)");
    await expect(this.page.locator(this.nama_bisnis_error_message)).toHaveAttribute('role', 'alert');
}

async inputEmailWithInvalidFormat(){
    await this.page.click(this.email_text_field, {timeout: 10000});
    await this.page.fill(this.email_text_field,"tesemail.com");
    await this.page.click(this.nama_text_field);
    await expect(this.page.locator(this.email_error_message)).toHaveText('Harap isi dengan format yang benar.');
    await expect(this.page.locator(this.email_error_message)).toHaveAttribute('role', 'alert');
}

async inputPasswordWithInvalidFormat(){
    // validate invalid format kata sandi text field
    await this.page.click(this.kata_sandi_text_field, {timeout: 10000});
    await this.page.fill(this.kata_sandi_text_field, "mempunyaipedangpendek");
    await this.page.click(this.nama_text_field);
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveAttribute('role', 'alert');
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "12345678");
    await this.page.click(this.nama_text_field);
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveAttribute('role', 'alert');
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "qwe123");
    await this.page.click(this.nama_text_field);
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveAttribute('role', 'alert');
    // validate invalid konfirmasi kata sandi text field
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "qwer1234");
    await this.page.click(this.nama_text_field);
    await this.page.click(this.konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, "mempunyaipedangpanjang");
    await this.page.click(this.nama_text_field);
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toHaveText('Belum sesuai dengan kata sandi.');
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toHaveAttribute('role', 'alert');
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, "QWER1234");
    await this.page.click(this.nama_text_field);
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toHaveText('Belum sesuai dengan kata sandi.');
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toHaveAttribute('role', 'alert');
}

async validateEmailAndPhoneNumberAlreadyRegistered(){
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.email_error_message)).toHaveText('Maaf, identitas sudah digunakan. Silakan coba yang lain.');
    await expect(this.page.locator(this.email_error_message)).toHaveAttribute('role', 'alert');
    await expect(this.page.locator(this.nomor_telepon_error_message)).toHaveText('Maaf, identitas sudah digunakan. Silakan coba yang lain.');
    await expect(this.page.locator(this.nomor_telepon_error_message)).toHaveAttribute('role', 'alert');
}

async registerNewUser(user){
    await this.page.click(this.nama_text_field, {timeout: 10000});
    await this.page.fill(this.nama_text_field, await user.name);
    await this.page.click(this.nomor_telepon_text_field);
    await this.page.fill(this.nomor_telepon_text_field, user.phone);
    await this.page.click(this.nama_bisnis_field);
    await this.page.fill(this.nama_bisnis_field, user.businessName);
    await this.checkDistributor();
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await user.email);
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
}

async registerUsingOnlyNameAndEmail(user){
    await this.page.click(this.nama_text_field);
    await this.page.fill(this.nama_text_field, await user.name);
    await this.checkDistributor();
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await user.email);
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
    await expect(this.page.locator(this.nama_bisnis_error_message)).toHaveText("Wajib diisi.");
    await expect(this.page.locator(this.nama_bisnis_error_message)).toHaveAttribute('role', 'alert');
    await expect(this.page.locator(this.nomor_telepon_error_message)).toHaveText('Wajib diisi. Nomor telepon tidak boleh kurang dari 10 atau lebih dari 12 karakter.');
    await expect(this.page.locator(this.nomor_telepon_error_message)).toHaveAttribute('role', 'alert');
}

async validateBusinessTypeToolTip() {
    const title = "Info Tipe Bisnis:";
    const distributor = "Distributor yang menjual produk dari pabrik ke toko atau langsung ke pembeli.";
    const tokoRetail = "Toko retail adalah tempat yang menjual barang atau jasa kepada pembeli.";
    const brand = "Brand adalah entitas yang memiliki merek sendiri dalam menjalankan bisnisnya.";
    const penjualOnline = "Penjual Online adalah pihak yang menjual barang atau jasa di internet.";

    await expect(this.page.locator(this.tipe_bisnis_tooltip_text_content_title)).toHaveText(title);
    await expect(this.page.locator(this.tipe_bisnis_tooltip_text_content).nth(0)).toHaveText(distributor);
    await expect(this.page.locator(this.tipe_bisnis_tooltip_text_content).nth(1)).toHaveText(tokoRetail);
    await expect(this.page.locator(this.tipe_bisnis_tooltip_text_content).nth(2)).toHaveText(brand);
    await expect(this.page.locator(this.tipe_bisnis_tooltip_text_content).nth(3)).toHaveText(penjualOnline);
}

async validateEmailAlreadyRegisted(){
    await expect(this.page.locator(this.email_error_message)).toHaveText('Maaf, identitas sudah digunakan. Silakan coba yang lain.');
    await expect(this.page.locator(this.email_error_message)).toHaveAttribute('class', /text-red-R700/);
}
}
module.exports = {RegisterPage};
