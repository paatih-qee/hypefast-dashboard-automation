const { expect } = require("@playwright/test");

class EditProfileChangePasswordPage {

constructor(page) {
    this.page = page;
    //locators
    this.header_ubah_kata_sandi_text = '[data-testid="edit-profile-change-password__text__change-password"]';
    this.header_buat_kata_sandi_baru_text = '[data-testid="edit-profile-change-password__text__create-new-password"]';
    this.kata_sandi_baru_field = '[data-testid="edit-profile-change-password__field__new-password"]';
    this.konfirmasi_kata_sandi_baru_field = '[data-testid="edit-profile-change-password__field__confirmation-new-password"]';
    this.ubah_kata_sandi_button = '[data-testid="edit-profile-change-password__button__change-password"]';
    this.error_message_kata_sandi_baru_field = '[data-testid="edit-profile-change-password__text__new-password-error-message"]';
    this.error_message_konfirmasi_kata_sandi_baru_field = '[data-testid="edit-profile-change-password__text__confirmation-new-password-error-message"]';
    //Notification success ubah email section
    this.kata_sandi_berhasil_diperbarui_message_notif_text = '[data-testid="edit-profile-change-password__text__password-success-updated"]';
    this.kata_sandi_berhasil_information_text = '[data-testid="edit-profile-change-password__text__information"]';
    this.kembali_ke_edit_profile_button = '[data-testid="edit-profile-change-password__button__back-to-edit-profile"]';
}

async SuccessUpdateNewPassword(password) {
    // Assert url
    await expect(this.page).toHaveURL(/.*\/ubah-password/);
    // Assert header
    await expect(this.page.locator(this.header_ubah_kata_sandi_text)).toContainText('Ubah Kata Sandi');
    await expect(this.page.locator(this.header_buat_kata_sandi_baru_text)).toContainText('Buat Kata Sandi Baru');
    // Input new password and confirmation new password
    await this.page.fill(this.kata_sandi_baru_field, await password);
    await this.page.fill(this.konfirmasi_kata_sandi_baru_field, await password);
    await this.page.click(this.ubah_kata_sandi_button);
    //Assert success change password
    await expect(this.page.locator(this.kata_sandi_berhasil_diperbarui_message_notif_text)).toContainText('Kata Sandi Berhasil Diperbaharui!');
    await expect(this.page.locator(this.kata_sandi_berhasil_information_text)).toContainText('Kata sandi lamamu sudah berhasil diganti dengan kata sandi yang baru.');
    // Click kembali ke edit profile button
    await this.page.click(this.kembali_ke_edit_profile_button);
}

async InputInvalidPassword() {
    // Input empty string and assert
    await this.page.fill(this.kata_sandi_baru_field, '');
    await this.page.fill(this.konfirmasi_kata_sandi_baru_field, '');
    await this.page.click(this.ubah_kata_sandi_button);
    await expect(this.page.locator(this.error_message_kata_sandi_baru_field)).toContainText('Min. 6 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.error_message_konfirmasi_kata_sandi_baru_field)).toContainText('Kata sandi tidak sesuai.');

    // Input incorrect pasword in konfirmasi kata sandi baru field and assert
    await this.page.fill(this.kata_sandi_baru_field, 'Testingstaging123');
    await this.page.fill(this.konfirmasi_kata_sandi_baru_field, 'Testingstaging456');
    await this.page.click(this.ubah_kata_sandi_button);
    await expect(this.page.locator(this.error_message_konfirmasi_kata_sandi_baru_field)).toContainText('Kata sandi tidak sesuai.');

    // Input password value less than 6 character
    await this.page.fill(this.kata_sandi_baru_field, 'Tes122');
    await this.page.fill(this.konfirmasi_kata_sandi_baru_field, 'Tes122');
    await this.page.click(this.ubah_kata_sandi_button);
    await expect(this.page.locator(this.error_message_kata_sandi_baru_field)).toContainText('Min. 6 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.error_message_konfirmasi_kata_sandi_baru_field)).toContainText('Kata sandi tidak sesuai.');

    // Input password value letter only
    await this.page.fill(this.kata_sandi_baru_field, 'Tesstaging');
    await this.page.fill(this.konfirmasi_kata_sandi_baru_field, 'Tesstaging');
    await this.page.click(this.ubah_kata_sandi_button);
    await expect(this.page.locator(this.error_message_kata_sandi_baru_field)).toContainText('Min. 6 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.error_message_konfirmasi_kata_sandi_baru_field)).toContainText('Kata sandi tidak sesuai.');

    // Input password value number only
    await this.page.fill(this.kata_sandi_baru_field, '123456');
    await this.page.fill(this.konfirmasi_kata_sandi_baru_field, '123456');
    await this.page.click(this.ubah_kata_sandi_button);
    await expect(this.page.locator(this.error_message_kata_sandi_baru_field)).toContainText('Min. 6 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.error_message_konfirmasi_kata_sandi_baru_field)).toContainText('Kata sandi tidak sesuai.');
}

}

module.exports = {EditProfileChangePasswordPage};