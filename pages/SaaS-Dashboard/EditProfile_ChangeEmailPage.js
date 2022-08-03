const { expect } = require("@playwright/test");

class EditProfileChangeEmailPage {

constructor(page) {
    this.page = page;
    //locators
    this.header_ubah_email_text = '[data-testid="edit-profile-change-email__text__change-email"]';
    this.header_masukkan_email_baru_text = '[data-testid="edit-profile-change-email__text__input-new-email"]';
    this.email_baru_field = '[data-testid="edit-profile-change-email__field__new-email"]';
    this.ubah_email_button = '[data-testid="edit-profile-change-email__button__new-email"]';
    this.error_message_email_baru_field = '[data-testid="edit-profile-change-email__text__error_message"]';
    //Notification success ubah email section
    this.success_message_notif_text = '[data-testid="edit-profile-change-email__text__email-success-updated"]';
    this.email_baru_text = '[data-testid="edit-profile-change-email__text__new-email"]';
    this.information_text = '[data-testid="edit-profile-change-email__text__information"]';
    this.kembali_ke_edit_profile_button = '[data-testid="edit-profile-change-email__button__back-to-edit-profile"]';
}

async successUpdateEmail(email) {
    // Assert url
    await expect(this.page).toHaveURL(/.*\/ubah-email/);
    // Assert header
    await expect(this.page.locator(this.header_ubah_email_text)).toContainText('Ubah Email');
    await expect(this.page.locator(this.header_masukkan_email_baru_text)).toContainText('Masukkan Email Baru');
    // Input new email
    await this.page.fill(this.email_baru_field, await email);
    await this.page.click(this.ubah_email_button);
    //Assert success edit email
    await expect(this.page.locator(this.success_message_notif_text)).toContainText('Email Berhasil Diubah!');
    await expect(this.page.locator(this.email_baru_text)).toContainText(email);
    await expect(this.page.locator(this.information_text)).toContainText('Harap diingat bahwa email ini akan digunakan saat kamu login dan kamu perlu melakukan verifikasi ulang melalui email baru ini.');
    // Click kembali ke edit profile button
    await this.page.click(this.kembali_ke_edit_profile_button);
}

async inputInvalidEmail() {
    // Input empty string and assert
    await this.page.fill(this.email_baru_field, '');
    await this.page.click(this.ubah_email_button);
    await expect(this.page.locator(this.error_message_email_baru_field)).toContainText('Wajib diisi.');

    // Input invalid email and assert
    await this.page.fill(this.email_baru_field, 'aaa');
    await this.page.click(this.ubah_email_button);
    await expect(this.page.locator(this.error_message_email_baru_field)).toContainText('Harap isi dengan format yang benar');
}

async updateEmailWithRegisteredEmail() {
    await this.page.fill(this.email_baru_field, 'ex: adi@hypefast.id');
    await this.page.click(this.ubah_email_button);
    await expect(this.page.locator(this.error_message_email_baru_field)).toContainText('Email sudah terdaftar.');
}

}

module.exports = {EditProfileChangeEmailPage};