const { expect } = require("@playwright/test");

class EditProfilePage {

constructor(page) {
    this.page = page;
    //locators
    this.header_profil_pengguna_txt = '[data-testid="edit-profile__text__header"]';
    this.profil_pengguna_txt = '[data-testid="edit-profile__text__profile-pengguna"]';
    this.kirim_link_verifikasi_email_notification_bar = '[data-testid="edit-profile__text__notification-bar"]'
    this.success_notif_update_snack_bar = '[data-testid="edit-profile__snackbar__success-update"]'
    // Informasi umum section
    this.informasi_umum_txt = '[data-testid="edit-profile__text__informasi-umum"]';
    this.informasi_umum_edit_button = '[data-testid="edit-profile__button__edit"]';
    this.edit_profile_nama_txt = '[data-testid="edit-profile__text__nama"]';
    this.edit_profile_nomor_telepon_txt = '[data-testid="edit-profile__text__nomor-telepon"]';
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
    this.popup_error_message_name = '[data-testid="edit-profile-popup__error-message__nama"]';
    this.popup_error_message_nomor_telepon = '[data-testid="edit-profile-popup__error-message__nomor-telepon"]';
}

async VerifyVerifiedAccount() {
    // Assert url
    await expect(this.page).toHaveURL(/.*\/edit-profil/);
    // Assert header
    await expect(this.page.locator(this.header_profil_pengguna_txt)).toContainText('Edit Profil');
    await expect(this.page.locator(this.profil_pengguna_txt)).toContainText('Profil Pengguna');
    // Assert informasi umum section
    await expect(this.page.locator(this.informasi_umum_txt)).toContainText('Informasi Umum');
    await expect(this.page.locator(this.edit_profile_nama_txt)).toContainText('Verified Account Name');
    await expect(this.page.locator(this.edit_profile_nomor_telepon_txt)).toContainText('081281337728');
    // Assert Email dan kata sandi section
    await expect(this.page.locator(this.email_dan_kata_sandi_txt)).toContainText('Email dan Kata Sandi');
    await expect(this.page.locator(this.email_user_text)).toContainText(process.env.SAAS_DASHBOARD_VERIFIED_USER_EMAIL);
    await expect(this.page.locator(this.password_user_text)).toBeVisible();
    // Assert notification bar and icon beside email name when login using verified email
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar)).not.toBeVisible();
    await expect(this.page.locator(this.verified_email_icon)).toBeVisible();
}

async VerifyUnverifiedAccount() {
    // Assert url
    await expect(this.page).toHaveURL(/.*\/edit-profil/);
    // Assert header
    await expect(this.page.locator(this.header_profil_pengguna_txt)).toContainText('Edit Profil');
    await expect(this.page.locator(this.profil_pengguna_txt)).toContainText('Profil Pengguna');
    // Assert informasi umum section
    await expect(this.page.locator(this.informasi_umum_txt)).toContainText('Informasi Umum');
    await expect(this.page.locator(this.edit_profile_nama_txt)).toContainText('Unverified Account Name');
    await expect(this.page.locator(this.edit_profile_nomor_telepon_txt)).toContainText('081281337722');
    // Assert Email dan kata sandi section
    await expect(this.page.locator(this.email_dan_kata_sandi_txt)).toContainText('Email dan Kata Sandi');
    await expect(this.page.locator(this.email_user_text)).toContainText(process.env.SAAS_DASHBOARD_UNVERIFIED_USER_EMAIL);
    await expect(this.page.locator(this.password_user_text)).toBeVisible();
    // Assert notification bar and icon beside email name when login using verified email
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar)).not.toBeVisible();
    await expect(this.page.locator(this.verified_email_icon)).toBeVisible();
    // Assert notification bar and icon beside email name when login using unverified email
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar)).toBeVisible();
    await expect(this.page.locator(this.unverified_email_icon)).toBeVisible();
}

async SucessUpdateNameAndPhoneNumber(update_general_information_data) {
    // Click edit button
    await this.page.click(this.informasi_umum_edit_button);
    // Assert popup header
    await expect(this.page.locator(this.edit_informasi_umum_header_txt)).toContainText('Edit Informasi Umum');
    // Update new name and phone number
    await this.page.fill(this.popup_nama_field, await update_general_information_data.name);
    await this.page.fill(this.popup_nomor_telepon_field, await update_general_information_data.phone);
    await this.page.click(this.popup_simpan_button);
    // Assert snackbar success update should be visible
    await this.page.waitForSelector(this.success_notif_update_snack_bar);
    await expect(this.page.locator(this.success_notif_update_snack_bar)).toBeVisible();
    // Verify  name and phone number listed have been successfully updated
    await expect(this.page.locator(this.edit_profile_nama_txt)).toContainText(await update_general_information_data.name);
    await expect(this.page.locator(this.edit_profile_nomor_telepon_txt)).toContainText(await update_general_information_data.phone);
}

async InputEmptyStringInNameAndPhoneNumberField() {
    // Click edit button
    await this.page.click(this.informasi_umum_edit_button);
    // Assert popup header
    await expect(this.page.locator(this.edit_informasi_umum_header_txt)).toContainText('Edit Informasi Umum');
    // Update new name and phone number
    await this.page.fill(this.popup_nama_field, '');
    await this.page.fill(this.popup_nomor_telepon_field, '');
    await this.page.click(this.popup_simpan_button);
    // Assert error field message
    await expect(this.page.locator(this.popup_error_message_name)).toContainText('Wajib diisi.');
    await expect(this.page.locator(this.popup_error_message_nomor_telepon)).toContainText('Wajib diisi.');
}

async InputLessThanFiveCharInNameAndLessThanTenCharPhoneNumberField() {
    // Click edit button
    await this.page.click(this.informasi_umum_edit_button);
    // Assert popup header
    await expect(this.page.locator(this.edit_informasi_umum_header_txt)).toContainText('Edit Informasi Umum');
    // Update new name and phone number
    await this.page.fill(this.popup_nama_field, 'Aar');
    await this.page.fill(this.popup_nomor_telepon_field, '08128');
    await this.page.click(this.popup_simpan_button);
    // Assert error field message
    await expect(this.page.locator(this.popup_error_message_name)).toContainText('Wajib diisi, min. 5 karakter.');
    await expect(this.page.locator(this.popup_error_message_nomor_telepon)).toContainText('Min. 10 angka, boleh memakai “+” untuk karakter pertama.');
}

async ClickUbahEmailButton() {
    // Click ubah email button
    await this.page.click(this.ubah_email_button);
}

async VerifyEmailSuccesUpdated(email) {
    // Assert url
    await expect(this.page).toHaveURL(/.*\/edit-profil/);
    // Assert header
    await expect(this.page.locator(this.header_profil_pengguna_txt)).toContainText('Edit Profil');
    await expect(this.page.locator(this.profil_pengguna_txt)).toContainText('Profil Pengguna');
    // Assert new email already updated in edit profile page
    await expect(this.page.locator(this.email_user_text)).toContainText(email);
    await expect(this.page.locator(this.password_user_text)).toBeVisible();
}

async ClickUbahPasswordButton() {
    // Click ubah password button
    await this.page.click(this.ubah_password_button);
}

async VerifyPasswordSuccesUpdated() {
    // Assert url
    await expect(this.page).toHaveURL(/.*\/edit-profil/);
    // Assert header
    await expect(this.page.locator(this.header_profil_pengguna_txt)).toContainText('Edit Profil');
    await expect(this.page.locator(this.profil_pengguna_txt)).toContainText('Profil Pengguna');
    // Assert password
    await expect(this.page.locator(this.password_user_text)).toBeVisible();
}

async ClickLogoutButton() {
    await this.page.click(this.keluar_button);
}

}

const RandomName = async ()  => {
    var randomName = "Random ";
    var possible = "abcdefghijklmnopqrstuvwxyz";

    for (var i = 0; i < 5; i++)
    randomName += possible.charAt(Math.floor(Math.random() * possible.length));
   return randomName;
}

const RegisterRandomName = async ()  => {
    var randomName = "Reg name ";
    var possible = "abcdefghijklmnopqrstuvwxyz";

    for (var i = 0; i < 5; i++)
    randomName += possible.charAt(Math.floor(Math.random() * possible.length));
   return randomName;
}

const RandomPhoneNumber = async ()  => {
    const phone_number = "+6281281"+Math.floor(100000 + Math.random() * 900000)+""
    return phone_number;
}

const RandomEmail = async ()  => {
    var randomEmail = '';
    var characters       = 'abcdefghijklmnopqrstuvwxyz';
    var charactersLength = characters.length;
    for ( var i = 0; i < 5; i++ ) {
      randomEmail += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    randomEmail = randomEmail + '@mail.com';
   return randomEmail;
}

const RandomPassword = async ()  => {
    const random_password = "23"+Math.random().toString(36).substring(4,9)+""
    return random_password;
}

module.exports = {EditProfilePage, RegisterRandomName, RandomPhoneNumber, RandomEmail, RandomPassword, RandomName};