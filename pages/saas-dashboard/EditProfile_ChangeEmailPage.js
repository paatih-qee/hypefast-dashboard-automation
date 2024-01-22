const { expect } = require("@playwright/test");

class EditProfileChangeEmailPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    //locators
    this.header_ubah_email_text = '[data-testid="edit-profile-change-email__text__change-email"]';
    this.header_masukkan_email_baru_text = '[data-testid="edit-profile-change-email__text__input-new-email"]';
    this.email_baru_field = '[data-testid="edit-profile-change-email__field__new-email"]';
    this.ubah_email_button = '[data-testid="edit-profile-change-email__button__new-email"]';
    this.error_message_email_baru_field = '[data-testid="edit-profile-change-email__field__new-email__error"]';
    //Notification success ubah email section
    this.success_message_notif_text = '[data-testid="edit-profile-change-email__text__email-success-updated"]';
    this.email_baru_text = '[data-testid="edit-profile-change-email__text__new-email"]>div>span';
    this.information_text = '[data-testid="edit-profile-change-email__text__information"]';
    this.kembali_ke_edit_profile_button = '[data-testid="edit-profile-change-email__button__back-to-edit-profile"]';
    //Popup input kata sandi
    this.popup_katasandi_saat_ini_field = '[data-testid="edit-profile-change-email-popup__field__kata-sandi-saat-ini"]';
    this.popup_katasandi_saat_ini_field_error = '[data-testid="edit-profile-change-email-popup__field__kata-sandi-saat-ini__error"]';
    this.popup_simpan_button = '[data-testid="edit-profile-change-email-popup__button__simpan"]';
}

async successUpdateEmail(account_data) {
    // Assert header
    await this.page.waitForSelector(this.header_ubah_email_text,{timeout:15000});
    await expect(this.page.locator(this.header_ubah_email_text)).toHaveText('Ubah Email');
    await expect(this.page.locator(this.header_masukkan_email_baru_text)).toHaveText('Masukkan Email Baru');
    // Assert url
    await expect(this.page).toHaveURL(/.*\/account\/profile\/change-email/);
    // Input new email
    await this.page.fill(this.email_baru_field, await account_data.email);
    await this.page.click(this.ubah_email_button);
    //Assert success edit email
    await expect(this.page.locator(this.success_message_notif_text)).toHaveText('Email Berhasil Diubah!');
    await expect(this.page.locator(this.email_baru_text)).toHaveText(await account_data.email);
    await expect(this.page.locator(this.information_text)).toHaveText('Harap diingat bahwa email ini akan digunakan saat kamu login dan kamu perlu melakukan verifikasi ulang melalui email baru ini.');
    // Click kembali ke edit profile button
    await this.page.click(this.kembali_ke_edit_profile_button);
}

async successUpdateEmailWithInputPassword(account_data, new_user1) {
    // Assert header
    await this.page.waitForSelector(this.header_ubah_email_text,{timeout:10000});
    await expect(this.page.locator(this.header_ubah_email_text)).toHaveText('Ubah Email');
    await expect(this.page.locator(this.header_masukkan_email_baru_text)).toHaveText('Masukkan Email Baru');
    // Assert url
    await expect(this.page).toHaveURL(/.*\/account\/profile\/change-email/);
    // Wait session login expired
    await this.page.waitForTimeout(23000);
    // Input new email
    await this.page.fill(this.email_baru_field, await account_data.email);
    await this.page.click(this.ubah_email_button);
    // Input password on Perlu Kata Sandi popup
    await this.page.fill(this.popup_katasandi_saat_ini_field, await new_user1.password);
    await this.page.click(this.popup_simpan_button);
    // Click ubah email button again
    await this.page.click(this.ubah_email_button);
    //Assert success edit email
    await expect(this.page.locator(this.success_message_notif_text)).toHaveText('Email Berhasil Diubah!');
    await expect(this.page.locator(this.email_baru_text)).toHaveText(await account_data.email);
    await expect(this.page.locator(this.information_text)).toHaveText('Harap diingat bahwa email ini akan digunakan saat kamu login dan kamu perlu melakukan verifikasi ulang melalui email baru ini.');
    // Click kembali ke edit profile button
    await this.page.click(this.kembali_ke_edit_profile_button);
}

async inputInvalidEmail() {
    // Input invalid email and assert
    await this.page.fill(this.email_baru_field, 'aaa');
    await expect(this.page.locator(this.error_message_email_baru_field)).toHaveText('Harap isi dengan format yang benar.');
    // Input empty string and assert
    await this.page.fill(this.email_baru_field, '');
    await expect(this.page.locator(this.error_message_email_baru_field)).toHaveText('Wajib diisi.');
}

async updateEmailWithRegisteredEmail() {
    await this.page.fill(this.email_baru_field, process.env[this.env+'_SAAS_DASHBOARD_VERIFIED_USER_EMAIL'])
    await this.page.click(this.ubah_email_button);
    await expect(this.page.locator(this.error_message_email_baru_field)).toHaveText('Email sudah terdaftar.');
}

async newSuccessUpdateEmail(account_data) {
    // Assert header
    await this.page.waitForSelector(this.header_ubah_email_text,{timeout:15000});
    await expect(this.page.locator(this.header_ubah_email_text)).toHaveText('Ubah Email');
    await expect(this.page.locator(this.header_masukkan_email_baru_text)).toHaveText('Masukkan Email Baru');
    // Assert url
    await expect(this.page).toHaveURL(/.*\/account\/profile\/change-email/);
    // Input new email
    await this.page.fill(this.email_baru_field, await account_data.email);
    await this.page.click(this.ubah_email_button);
}

}

module.exports = {EditProfileChangeEmailPage};