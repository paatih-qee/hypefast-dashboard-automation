const { expect } = require("@playwright/test");

class EditProfilePage {

constructor(page) {
    this.page = page;
    //locators
    this.header_profil_pengguna_txt = '[data-testid="edit-profile__text__header"]';
    this.profil_pengguna_txt = '[data-testid="edit-profile__text__profile-pengguna"]';
    this.kirim_link_verifikasi_email_notification_bar = '[data-testid="marketplace-connection__notification-bar__link"]'
    this.success_notif_update_snack_bar = '[data-testid="edit-profile__snackbar__success-update"]'
    // Informasi umum section
    this.informasi_umum_txt = '[data-testid="edit-profile__text__informasi-umum"]';
    this.informasi_umum_edit_button = '[data-testid="edit-profile__text__informasi-umum"]~button';
    this.edit_profile_nama_txt = '[data-testid="edit-profile__text__nama"]>div>span';
    this.edit_profile_nomor_telepon_txt = '[data-testid="edit-profile__text__nomor-telepon"]>div>span';
    // Email dan Kata Sandi section
    this.email_dan_kata_sandi_txt = '[data-testid="edit-profile__text__email-dan-kata-sandi"]';
    this.email_user_text = '[data-testid="edit-profile__text__email"]';
    this.password_user_text = '[data-testid="edit-profile__text__password"]';
    this.ubah_email_button = '[data-testid="edit-profile__button__ubah-email"]';
    this.ubah_password_button = '[data-testid="edit-profile__button__ubah-password"]';
    this.keluar_button = '[data-testid="edit-profile__button__keluar"]';
    this.unverified_email_icon = '[data-testid="edit-profile__icon__unverified-email"]';
    this.verified_email_icon = '[data-testid="edit-profile__icon__verified-email"]';
    //Popup edit informasi umum
    this.popup_edit_informasi_umum_header_txt = '[data-testid="edit-profile-popup__text__header"]';
    this.popup_nama_field = '[data-testid="edit-profile-popup__field__nama"]';
    this.popup_nomor_telepon_field = '[data-testid="edit-profile-popup__field__nomor-telepon"]';
    this.popup_simpan_button = '[data-testid="edit-profile-popup__button__simpan"]';
    this.popup_error_message_name = '[data-testid="edit-profile-popup__field__nama__error"]';
    this.popup_error_message_nomor_telepon = '[data-testid="edit-profile-popup__field__nomor-telepon__error"]';
    this.akunku_menu = '[data-testid="home__menu__my-account"]:visible'
}

async verifyVerifiedAccount(verified_account_data) {
    // Assert url
    await this.page.locator(this.header_profil_pengguna_txt).isVisible();
    await expect(this.page).toHaveURL(/.*\/account\/profile/);
    // Assert header
    await expect(this.page.locator(this.header_profil_pengguna_txt)).toHaveText('Edit Profil');
    await expect(this.page.locator(this.profil_pengguna_txt)).toHaveText('Profil Pengguna');
    // Assert informasi umum section
    await expect(this.page.locator(this.informasi_umum_txt)).toHaveText('Informasi Umum');
    await expect(this.page.locator(this.edit_profile_nama_txt)).toContainText(await verified_account_data.name);
    await expect(this.page.locator(this.edit_profile_nomor_telepon_txt)).toContainText(await verified_account_data.phone);
    // Assert Email dan kata sandi section
    await expect(this.page.locator(this.email_dan_kata_sandi_txt)).toHaveText('Email dan Kata Sandi');
    await expect(this.page.locator(this.email_user_text)).toContainText(await verified_account_data.email);
    await expect(this.page.locator(this.password_user_text)).toBeVisible();
    await this.page.reload();
    await this.page.waitForTimeout(1000);
    // Assert notification bar and icon beside email name when login using verified email
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar)).not.toBeVisible();
    await expect(this.page.locator(this.verified_email_icon)).toBeVisible();
}

async verifyUnverifiedAccount(unverified_account_data) {
    // Assert url
    await this.page.locator(this.header_profil_pengguna_txt).isVisible();
    await expect(this.page).toHaveURL(/.*\/account\/profile/);
    // Assert header
    await expect(this.page.locator(this.header_profil_pengguna_txt)).toHaveText('Edit Profil');
    await expect(this.page.locator(this.profil_pengguna_txt)).toHaveText('Profil Pengguna');
    // Assert informasi umum section
    await expect(this.page.locator(this.informasi_umum_txt)).toHaveText('Informasi Umum');
    await expect(this.page.locator(this.edit_profile_nama_txt)).toContainText(await unverified_account_data.name);
    await expect(this.page.locator(this.edit_profile_nomor_telepon_txt)).toContainText(await unverified_account_data.phone);
    // Assert Email dan kata sandi section
    await expect(this.page.locator(this.email_dan_kata_sandi_txt)).toHaveText('Email dan Kata Sandi');
    await expect(this.page.locator(this.email_user_text)).toContainText(await unverified_account_data.email);
    await expect(this.page.locator(this.password_user_text)).toBeVisible();
    // Assert notification bar and icon beside email name when login using verified email
    // await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar)).toBeVisible(); still waiting fixing
    await expect(this.page.locator(this.unverified_email_icon)).toBeVisible();
}

async sucessUpdateNameAndPhoneNumber(update_general_information_data) {
    // Click edit button
    await this.page.click(this.informasi_umum_edit_button);
    // Assert popup header
    await expect(this.page.locator(this.popup_edit_informasi_umum_header_txt)).toHaveText('Edit Informasi Umum');
    // Update new name and phone number
    await this.page.fill(this.popup_nama_field, await update_general_information_data.name);
    await this.page.fill(this.popup_nomor_telepon_field, await update_general_information_data.phone);
    await this.page.click(this.popup_simpan_button);
    // Assert snackbar success update should be visible
    // await this.page.waitForSelector(this.success_notif_update_snack_bar); still waiting fixing and test id next sprint
    // await expect(this.page.locator(this.success_notif_update_snack_bar)).toBeVisible(); still waiting fixing and test id next sprint
    // Verify  name and phone number listed have been successfully updated
    await expect(this.page.locator(this.edit_profile_nama_txt)).toContainText(await update_general_information_data.name);
    await expect(this.page.locator(this.edit_profile_nomor_telepon_txt)).toContainText(await update_general_information_data.phone);
}

async inputEmptyStringInNameAndPhoneNumberField() {
    // Click edit button
    await this.page.click(this.informasi_umum_edit_button);
    // Assert popup header
    await expect(this.page.locator(this.popup_edit_informasi_umum_header_txt)).toHaveText('Edit Informasi Umum');
    // Update new name and phone number
    await this.page.fill(this.popup_nama_field, 'a');
    await this.page.fill(this.popup_nama_field, '');
    await this.page.fill(this.popup_nomor_telepon_field, '+62');
    await this.page.fill(this.popup_nomor_telepon_field, '');
    // Assert error field message
    await expect(this.page.locator(this.popup_error_message_name)).toHaveText('Wajib diisi, min. 5 karakter.');
    await expect(this.page.locator(this.popup_error_message_nomor_telepon)).toHaveText('Wajib diisi.');
}

async updatePhoneNumber(phone_number) {
    // Click edit button
    await this.page.click(this.informasi_umum_edit_button);
    // Update phone number
    await this.page.fill(this.popup_nomor_telepon_field, phone_number);
    // Click save button
    await this.page.click(this.popup_simpan_button);
    // Validate phone number successfully created
    await expect(this.page.locator(this.edit_profile_nomor_telepon_txt)).toContainText(phone_number);
}

async inputLessThanFiveCharInNameAndLessThanTenCharPhoneNumberField() {
    // Click edit button
    await this.page.click(this.informasi_umum_edit_button);
    // Assert popup header
    await expect(this.page.locator(this.popup_edit_informasi_umum_header_txt)).toHaveText('Edit Informasi Umum');
    // Update new name and phone number
    await this.page.fill(this.popup_nama_field, 'Aar');
    await this.page.fill(this.popup_nomor_telepon_field, '+628128');
    // Assert error field message
    await expect(this.page.locator(this.popup_error_message_name)).toHaveText('Wajib diisi, min. 5 karakter.');
    await expect(this.page.locator(this.popup_error_message_nomor_telepon)).toHaveText('Min. 10 angka, boleh memakai \"+\" untuk karakter pertama.');
}

async clickUbahEmailButton() {
    // Click ubah email button
    await this.page.waitForSelector(this.ubah_email_button,{timeout:10000});
    await this.page.click(this.ubah_email_button);
}

async verifyEmailSuccesUpdated(account_data) {
    // Assert url
    await this.page.locator(this.header_profil_pengguna_txt).isVisible();
    await expect(this.page).toHaveURL(/.*\/account\/profile/);
    // Assert header
    await this.page.locator(this.header_profil_pengguna_txt).isVisible();
    await expect(this.page.locator(this.header_profil_pengguna_txt)).toHaveText('Edit Profil');
    await expect(this.page.locator(this.profil_pengguna_txt)).toContainText('Profil Pengguna');
    // Assert new email already updated in edit profile page
    await expect(this.page.locator(this.email_user_text)).toContainText(await account_data.email);
    await expect(this.page.locator(this.password_user_text)).toBeVisible();
    // Assert notification bar and icon beside email name when login using verified email
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar)).toBeVisible();
    await expect(this.page.locator(this.unverified_email_icon)).toBeVisible();
}

async clickUbahPasswordButton() {
    // Click ubah password button
    await this.page.click(this.ubah_password_button);
}

async verifyPasswordSuccesUpdated() {
    // Assert url
    await this.page.locator(this.header_profil_pengguna_txt).isVisible();
    await expect(this.page).toHaveURL(/.*\/edit-profil/);
    // Assert header
    await expect(this.page.locator(this.header_profil_pengguna_txt)).toContainText('Edit Profil');
    await expect(this.page.locator(this.profil_pengguna_txt)).toContainText('Profil Pengguna');
    // Assert password
    await expect(this.page.locator(this.password_user_text)).toBeVisible();
}

async clickLogoutButton() {
    await this.page.click(this.keluar_button);
    await this.page.waitForTimeout(3000);
}

async clickSendLinkVerificationNotificationBar() {
    await this.page.click(this.kirim_link_verifikasi_email_notification_bar);
    await this.page.waitForTimeout(3000);
}

async VerifyExpiredEmailVerivication() {
    await this.page.click(this.kirim_link_verifikasi_email_notification_bar);
    await this.page.waitForTimeout(65000);
}

async verifyVerifiedAccountAfterChangeEmail(new_account_data, old_account_data) {
    // Assert url
    await this.page.locator(this.header_profil_pengguna_txt).isVisible();
    await expect(this.page).toHaveURL(/.*\/account\/profile/);
    // Assert header
    await expect(this.page.locator(this.header_profil_pengguna_txt)).toHaveText('Edit Profil');
    await expect(this.page.locator(this.profil_pengguna_txt)).toHaveText('Profil Pengguna');
    // Assert informasi umum section
    await expect(this.page.locator(this.informasi_umum_txt)).toHaveText('Informasi Umum');
    await expect(this.page.locator(this.edit_profile_nama_txt)).toContainText(await old_account_data.name);
    await expect(this.page.locator(this.edit_profile_nomor_telepon_txt)).toContainText(await old_account_data.phone);
    // Assert Email dan kata sandi section
    await expect(this.page.locator(this.email_dan_kata_sandi_txt)).toHaveText('Email dan Kata Sandi');
    await expect(this.page.locator(this.email_user_text)).toContainText(await new_account_data.email);
    await expect(this.page.locator(this.password_user_text)).toBeVisible();
    // Assert notification bar and icon beside email name when login using verified email
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar)).not.toBeVisible();
    await expect(this.page.locator(this.verified_email_icon)).toBeVisible();
}

async verifyPhoneNumber(phone_number) {
    // Validate phone number
    await expect(this.page.locator(this.edit_profile_nomor_telepon_txt)).toContainText(phone_number);
}

async validateCanNotInputEmptyPhoneNumber() {
    // Click edit button
    await this.page.click(this.informasi_umum_edit_button);
    // Assert popup header
    await expect(this.page.locator(this.popup_edit_informasi_umum_header_txt)).toHaveText('Edit Informasi Umum');
    await this.page.fill(this.popup_nomor_telepon_field, '+62');
    await this.page.fill(this.popup_nomor_telepon_field, '');
    // Assert error field message
    await expect(this.page.locator(this.popup_error_message_nomor_telepon)).toHaveText('Wajib diisi.');
    await expect(this.page.locator(this.popup_simpan_button)).toBeDisabled();
}

}

module.exports = {EditProfilePage};
