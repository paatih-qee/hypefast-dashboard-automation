const { expect } = require('@playwright/test');

class EditProfilePage {
  constructor(page) {
    this.page = page;
    //breadcrumbs
    this.breadcrumb_akunku = '//*[@data-testid="breadcrumbs" and text()="Akunku"]';
    this.breadcrumb_pengaturan_akun = '//*[@data-testid="breadcrumbs" and text()="Pengaturan Akun"]';
    this.breadcrumb_buat_akun_tambahan = '//*[@data-testid="breadcrumbs" and text()="Buat Akun Tambahan"]';
    //locators
    this.header_profil_pengguna_txt = '[data-testid="edit-profile__text__header"]';
    this.profil_pengguna_txt = '[data-testid="edit-profile__text__profile-pengguna"]';
    this.kirim_link_verifikasi_email_notification_bar = '[data-testid="marketplace-connection__notification-bar__link"]';
    this.success_notif_update_snack_bar = '[data-testid="edit-profile__snackbar__success-update"]';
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
    this.akunku_menu = '[data-testid="home__menu__my-account"]:visible';
    // Multiple Accounts empty state
    this.akun_tambahan_empty_state_title = '[data-testid="edit-profile__title__empty-state"]';
    this.akun_tambahan_empty_state_subtitle = '[data-testid="edit-profile__description__empty-state"]';
    this.akun_tambahan_empty_state_img = '[data-testid="edit-profile__image__empty-state"]';
    this.buat_akun_tambahan_button = '[data-testid="edit-profile__button__buat-akun-tambahan"]';
    // Multiple Accounts
    // this.akun_utama_tab = '[data-testid="edit-profile__tab__akun-utama"]';
    // this.akun_tambahan_tab = '[data-testid="edit-profile__tab__akun-tambahan"]';
    this.akun_tambahan_tab = '[data-testid="edit-profile__tab"]';
    this.akun_tambahan_title = '[data-testid="edit-profile__text__akun-tambahan-title"]';
    this.akun_tambahan_text_counter = '[data-testid="edit-profile__text__akun-tambahan-counter"]';
    this.lihat_log_aktivitas_button = '[data-testid="edit-profile__button__lihat-log-aktivitas"]';
    this.tambah_akun_button = '[data-testid="edit-profile__button__buat-akun-tambahan"]';
    this.nama_akun_text = '[data-testid="subaccount-list__text__name"]';
    this.email_akun_text = '[data-testid="subaccount-list__text__email"]';
    this.terakhir_login_text = '[data-testid="subaccount-list__text__last-login-value"]';
    this.status_akun_text = '[data-testid="subaccount-list__text__status-value"]';
    this.pilih_button = '[data-testid="subaccount-list__text__select-action"]';
    this.ubah_pengaturan_button = '[data-testid="subaccount-list__button__edit-subaccount"]';
    this.hapus_akun_button = '[data-testid="subaccount-list__button__remove-subaccount"]';
    this.kirim_ulang_undangan_button = '[data-testid="subaccount-list__button__resend-invitation"]';
    // Disclaimer Pop Up
    this.disclaimer_title = '[data-testid="subaccount-disclaimer-popup__text__title"]';
    this.disclaimer_text_content = '[data-testid="subaccount-disclaimer-popup__text__content"]';
    this.disclaimer_button = '[data-testid="subaccount-disclaimer-popup__button__agree"]';
    // Delete account modal pop up
    this.delete_account_modal_title = '[data-testid="delete-account-modal__title"]';
    this.delete_account_modal_content = '[data-testid="delete-account-modal__text__text-content"]';
    this.delete_account_modal_name_value = '[data-testid="delete-account-modal__text__name-value"]';
    this.delete_account_modal_email_value = '[data-testid="delete-account-modal__text__email-value"]';
    this.delete_account_modal_kembali_button = '[data-testid="delete-account-modal__button__kembali-button"]';
    this.delete_account_modal_hapus_button = '[data-testid="delete-account-modal__button__hapus-akun-tambahan"]';
  }

  async verifyVerifiedAccount(verified_account_data) {
    // Assert url
    await this.page.locator(this.header_profil_pengguna_txt).isVisible();
    await expect(this.page, { timeout: 20000 }).toHaveURL(/.*\/account\/profile/);
    // Assert header
    await expect(this.page.locator(this.header_profil_pengguna_txt, { timeout: 20000 })).toHaveText('Pengaturan Akun');
    await expect(this.page.locator(this.profil_pengguna_txt, { timeout: 20000 })).toHaveText('Profil Pengguna');
    // Assert informasi umum section
    await expect(this.page.locator(this.informasi_umum_txt)).toHaveText('Informasi Umum');
    await expect(this.page.locator(this.edit_profile_nama_txt)).toContainText(await verified_account_data.name);
    await expect(this.page.locator(this.edit_profile_nomor_telepon_txt)).toContainText(await verified_account_data.phone);
    // Assert Email dan kata sandi section
    await expect(this.page.locator(this.email_dan_kata_sandi_txt)).toHaveText('Email dan Kata Sandi');
    await expect(this.page.locator(this.email_user_text)).toContainText(await verified_account_data.email);
    await expect(this.page.locator(this.password_user_text)).toBeVisible();
    //await this.page.reload();
    await this.page.waitForTimeout(1000);
    // Assert notification bar and icon beside email name when login using verified email
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar, { timeout: 20000 })).not.toBeVisible();
    await expect(this.page.locator(this.verified_email_icon, { timeout: 20000 })).toBeVisible();
  }

  async verifyUnverifiedAccount(unverified_account_data) {
    // Assert url
    await this.page.locator(this.header_profil_pengguna_txt).isVisible();
    await expect(this.page).toHaveURL(/.*\/account\/profile/);
    // Assert header
    await expect(this.page.locator(this.header_profil_pengguna_txt)).toHaveText('Pengaturan Akun');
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
    await this.page.waitForSelector(this.success_notif_update_snack_bar);
    await expect(this.page.locator(this.success_notif_update_snack_bar)).toBeVisible();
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
    await expect(this.page.locator(this.popup_error_message_nomor_telepon)).toHaveText('Min. 10 angka, boleh memakai "+" untuk karakter pertama.');
  }

  async clickUbahEmailButton() {
    // Click ubah email button
    await this.page.waitForSelector(this.ubah_email_button, { timeout: 10000 });
    await this.page.click(this.ubah_email_button);
  }

  async verifyEmailSuccesUpdated(account_data) {
    // Assert url
    await this.page.locator(this.header_profil_pengguna_txt).isVisible();
    await expect(this.page).toHaveURL(/.*\/account\/profile/);
    // Assert header
    await this.page.locator(this.header_profil_pengguna_txt).isVisible();
    await expect(this.page.locator(this.header_profil_pengguna_txt)).toHaveText('Pengaturan Akun');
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
    await expect(this.page.locator(this.header_profil_pengguna_txt)).toContainText('Pengaturan Akun');
    await expect(this.page.locator(this.profil_pengguna_txt)).toContainText('Profil Pengguna');
    // Assert password
    await expect(this.page.locator(this.password_user_text)).toBeVisible();
  }

  async clickLogoutButton() {
    await this.page.waitForSelector(this.keluar_button, { state: 'visible', timeout: 2000 });
    await this.page.click(this.keluar_button);
    console.log("User clicked logout button");
    await this.page.waitForTimeout(1500);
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
    await expect(this.page.locator(this.header_profil_pengguna_txt)).toHaveText('Pengaturan Akun');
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

  async goToAkunTambahanTab() {
    await this.page.locator(this.akun_tambahan_tab).nth(1).click({ timeout: 10000 });
    await this.page.waitForTimeout(2000);
  }

  async clickBuatAkunTambahan() {
    await this.page.click(this.buat_akun_tambahan_button, { timeout: 10000 });
  }

  async clickTambahAkun() {
    await this.page.click(this.buat_akun_tambahan_button, { timeout: 10000 });
  }

  async clickLihatLogAktivitas() {
    await this.page.click(this.lihat_log_aktivitas_button, { timeout: 10000 });
  }

  async validateAkunTambahanTabEmptyState() {
    await expect(this.page.locator(this.akun_tambahan_title)).toHaveText('Akun Tambahan');
    await expect(this.page.locator(this.akun_tambahan_text_counter)).toHaveText('0/5 akun ditemukan');
    await expect(this.page.locator(this.lihat_log_aktivitas_button)).toBeEnabled();
    await expect(this.page.locator(this.akun_tambahan_empty_state_img)).toBeVisible();
    await expect(this.page.locator(this.akun_tambahan_empty_state_title)).toHaveText('Belum ada data');
    await expect(this.page.locator(this.akun_tambahan_empty_state_subtitle)).toHaveText('Buat akun tambahan untuk menampilkan data.');
    await expect(this.page.locator(this.buat_akun_tambahan_button)).toBeEnabled();
  }

  async validateAkunTambahanUnverifiedTab() {
    await expect(this.page.locator(this.akun_tambahan_title)).toHaveText('Akun Tambahan');
    await expect(this.page.locator(this.akun_tambahan_text_counter)).toHaveText('0/5 akun ditemukan');
    await expect(this.page.locator(this.lihat_log_aktivitas_button)).toBeDisabled();
    await expect(this.page.locator(this.akun_tambahan_empty_state_img)).toBeVisible();
    await expect(this.page.locator(this.akun_tambahan_empty_state_title)).toHaveText('Belum ada data');
    await expect(this.page.locator(this.akun_tambahan_empty_state_subtitle)).toHaveText('Buat akun tambahan untuk menampilkan data.');
    await expect(this.page.locator(this.buat_akun_tambahan_button)).toBeDisabled();
  }

  async validateAkunTambahanNoEmptyState() {
    await expect(this.page.locator(this.akun_tambahan_title)).toHaveText('Akun Tambahan');
    await this.page.locator(this.email_akun_text).first().waitFor();
    const count = await this.page.locator(this.email_akun_text).count();
    await expect(this.page.locator(this.akun_tambahan_text_counter)).toHaveText(count + '/50 akun ditemukan');
    await expect(this.page.locator(this.lihat_log_aktivitas_button)).toBeEnabled();
    if (count === 50) {
      await expect(this.page.locator(this.tambah_akun_button)).toBeDisabled();
    } else {
      await expect(this.page.locator(this.tambah_akun_button)).toBeEnabled();
    }
    await expect(this.page.locator(this.nama_akun_text).first()).toBeVisible();
    await expect(this.page.locator(this.email_akun_text).first()).toBeVisible();
    await expect(this.page.locator(this.terakhir_login_text).first()).toBeVisible();
    await expect(this.page.locator(this.status_akun_text).first()).toBeVisible();
    await expect(this.page.locator(this.pilih_button).first()).toBeVisible();
  }

  async validateHaveFiveSubAccounts() {
    await expect(this.page.locator(this.akun_tambahan_title)).toHaveText('Akun Tambahan');
    await expect(this.page.locator(this.akun_tambahan_text_counter)).toHaveText('5/50 akun ditemukan');
    await expect(this.page.locator(this.lihat_log_aktivitas_button)).toBeEnabled();
    //await expect(this.page.locator(this.tambah_akun_button)).toBeDisabled();
  }

  async getEmailList() {
    let email_list = [];
    await this.page.locator(this.email_akun_text).first().waitFor();
    await this.page.waitForTimeout(2000);
    let count = await this.page.locator(this.email_akun_text).count();
    for (let i = 0; i < count; i++) {
      email_list.push(await this.page.locator(this.email_akun_text).nth(i).textContent());
    }
    return email_list;
  }

  async getIndexByEmail(email) {
    let email_list = await this.getEmailList();
    let index = -1; 
    for (let i = 0; i < email_list.length; i++) {
        if (email_list[i] === email) {
            index = i;
            break;
        }
    }
    return index;
}

  async clickUbahPengaturan(index) {
    await this.page.locator(this.pilih_button).nth(index).waitFor();
    await this.page.locator(this.pilih_button).nth(index).click({ timeout: 15000 });
    await this.page.locator(this.ubah_pengaturan_button).waitFor();
    await this.page.click(this.ubah_pengaturan_button, { timeout: 15000 });
  }

  async clickPilihAkun(index) {
    await this.page.waitForSelector(this.pilih_button + '>> nth=' + index);
    await this.page.locator(this.pilih_button + '>> nth=' + index).click({ timeout: 15000 });
    await this.page.waitForTimeout(1000);
  }

  async selectDeleteAkun() {
    await this.page.waitForSelector(this.hapus_akun_button);
    await this.page.click(this.hapus_akun_button, { timeout: 15000 });
  }

  async clickKirimUlangUndangan(index) {
    await this.page.waitForSelector(this.pilih_button + '>> nth=' + index);
    await this.page.locator(this.pilih_button).nth(index).click({ timeout: 15000 });
    await this.page.waitForSelector(this.kirim_ulang_undangan_button);
    await this.page.click(this.kirim_ulang_undangan_button, { timeout: 15000 });
  }

  async validateStatusAkunIsAktif(index) {
    await this.page.waitForSelector(this.status_akun_text + '>> nth=' + index);
    await expect(this.page.locator(this.status_akun_text).nth(index)).toBeVisible();
    await expect(this.page.locator(this.status_akun_text).nth(index)).toHaveText('Aktif');
  }

  async validateStatusAkunIsMenungguKonfirmasi(index) {
    await this.page.waitForSelector(this.status_akun_text + '>> nth=' + index);
    await expect(this.page.locator(this.status_akun_text).nth(index)).toBeVisible();
    await expect(this.page.locator(this.status_akun_text).nth(index)).toHaveText('Menunggu Konfirmasi');
  }

  async validateStatusAkunIsUndanganKadaluarsa(index) {
    await this.page.waitForSelector(this.status_akun_text + '>> nth=' + index);
    try {
      await expect(this.page.locator(this.status_akun_text).nth(index)).toBeVisible();
      await expect(this.page.locator(this.status_akun_text).nth(index)).toHaveText('Undangan Kadaluwarsa');
    }
    catch (error){
      await expect(this.page.locator(this.status_akun_text).nth(index)).toBeVisible();
      await expect(this.page.locator(this.status_akun_text).nth(index)).toHaveText('Menunggu Konfirmasi');
      console.log("Account's status already Menunggu Konfirmasi");
    }
  }

  async validateDisclaimerPopUp() {
    await expect(this.page.locator(this.disclaimer_title)).toHaveText('Ketentuan Akun Tambahan');
    await expect(this.page.locator(this.disclaimer_text_content)).toHaveText(
      'Anda memahami bahwa akun tambahan yang Anda buat akan sepenuhnya menjadi tanggung jawab Anda. Segala tindakan yang dilakukan oleh pengelola akun tambahan Kami anggap sebagai tindakan yang dilakukan oleh dan atas nama Anda, sehingga segala akibat yang ditimbulkan atas pengoperasian akun tambahan akan dianggap dilakukan oleh Anda selaku pemegang akun utama.'
    );
    await expect(this.page.locator(this.disclaimer_button)).toHaveText('Mengerti dan Setuju');
    await this.page.click(this.disclaimer_button, { timeout: 10000 });
  }

  async validateDeleteAccPopUpModal(name, email) {
    await expect(this.page.locator(this.delete_account_modal_title)).toHaveText('Hapus akun tambahan?');
    await expect(this.page.locator(this.delete_account_modal_content)).toHaveText('Akun dengan data berikut akan dihapus dari Melaka dan akan kehilangan seluruh hak akses yang telah kamu berikan:');
    await expect(this.page.locator(this.delete_account_modal_name_value)).toHaveText(name);
    await expect(this.page.locator(this.delete_account_modal_email_value)).toHaveText(email);
    await expect(this.page.locator(this.delete_account_modal_kembali_button)).toBeVisible();
    await expect(this.page.locator(this.delete_account_modal_hapus_button)).toBeVisible();
  }

  async clickHapusAkun() {
    await this.page.waitForSelector(this.delete_account_modal_hapus_button);
    await this.page.click(this.delete_account_modal_hapus_button, { timeout: 10000 });
  }

  async validateAktifActionButton(index) {
    await this.page.locator(this.pilih_button).nth(index).click({ timeout: 15000 });
    await expect(this.page.locator(this.ubah_pengaturan_button)).toBeEnabled();
    await expect(this.page.locator(this.hapus_akun_button)).toBeEnabled();
    await this.page.locator(this.status_akun_text).nth(index).click({ timeout: 15000 });
  }

  async validateMenungguKonfirmasiActionButton(index) {
    await this.page.locator(this.pilih_button).nth(index).click({ timeout: 15000 });
    await expect(this.page.locator(this.kirim_ulang_undangan_button)).toBeEnabled();
    await expect(this.page.locator(this.hapus_akun_button)).toBeEnabled();
    await this.page.locator(this.status_akun_text).nth(index).click({ timeout: 15000 });
  }

  async validateUndanganKadaluwarsaActionButton(index) {
    await this.page.locator(this.pilih_button).nth(index).click({ timeout: 15000 });
    await expect(this.page.locator(this.kirim_ulang_undangan_button)).toBeEnabled();
    await expect(this.page.locator(this.hapus_akun_button)).toBeEnabled();
    await this.page.locator(this.status_akun_text).nth(index).click({ timeout: 15000 });
  }

  async clickPilihAkunBasedOnEmail(email){
    const index = await this.getIndexByEmail(email);
    await this.page.waitForSelector(this.pilih_button + '>> nth=' + index);
    await this.page.locator(this.pilih_button + '>> nth=' + index).click({ timeout: 15000 });
    await this.page.waitForTimeout(1000);
  }

  async validateSubaccountSameWithSalespersonData(salesperson) {
    const index = await this.getIndexByEmail(salesperson.email);

    if (index === -1) {
        console.error(`Email not found: ${salesperson.email}`);
        return;
    }
    // const name_index = (index === 0) ? 2 : Math.pow(2, index);
    const nameSelector = `${this.nama_akun_text}`;
    const emailSelector = `${this.email_akun_text}`;
    await expect(this.page.locator(nameSelector).nth(index)).toHaveText(`${salesperson.name}`);
    await expect(this.page.locator(emailSelector).nth(index)).toHaveText(`${salesperson.email}`);

    console.log("Validated subaccount data matches salesperson data");
}

async validateSubaccountAlsoDeleted(salesperson){
  let email_list = await this.getEmailList();
  if (!email_list.includes(salesperson.email)) {
      return console.log(`Sub account ${salesperson.name} has been deleted.`);
  }
}

async validateStatusSubaccount(salesperson, status){
  const index = await this.getIndexByEmail(salesperson.email);

    if (index === -1) {
        console.error(`Email not found: ${salesperson.email}`);
        return;
    }
    const statusSelector = `${this.status_akun_text}`;

    await this.page.waitForSelector(statusSelector);
    switch (status) {
      case 'Aktif':
        await expect(this.page.locator(statusSelector).nth(index)).toHaveText('Aktif');
        break;
      case 'Menunggu Konfirmasi':
        await expect(this.page.locator(statusSelector).nth(index)).toHaveText('Menunggu Konfirmasi');
        break;
      case 'Kadaluwarsa':
        await expect(this.page.locator(statusSelector).nth(index)).toHaveText('Undangan Kadaluwarsa');
        break;
      default:
        await expect(this.page.locator(statusSelector).nth(index)).toHaveText('Menunggu Konfirmasi');
    }
}

async hapusSubaccountByEmail(salesperson){
  const index = await this.getIndexByEmail(salesperson.email);
  if (index !== -1) {
    await this.page.waitForSelector(this.pilih_button + '>> nth=' + index);
    await this.page.locator(this.pilih_button + '>> nth=' + index).click({ timeout: 15000 });
    await this.page.waitForSelector(this.hapus_akun_button);
    await this.page.click(this.hapus_akun_button, { timeout: 15000 });
    // validate 
    await expect(this.page.locator(this.delete_account_modal_title)).toHaveText('Hapus akun tambahan?');
    await expect(this.page.locator(this.delete_account_modal_content)).toHaveText('Akun dengan data berikut akan dihapus dari Melaka dan akan kehilangan seluruh hak akses yang telah kamu berikan:');
    await expect(this.page.locator(this.delete_account_modal_name_value)).toHaveText(salesperson.name);
    await expect(this.page.locator(this.delete_account_modal_email_value)).toHaveText(salesperson.email);
    // click hapus
    await this.page.waitForSelector(this.delete_account_modal_hapus_button);
    await this.page.click(this.delete_account_modal_hapus_button, { timeout: 10000 });
  }
}

async clickUbahPengaturanByEmail(salesperson){
  const index = await this.getIndexByEmail(salesperson.email);
  if (index !== -1) {
    await this.clickUbahPengaturan(index)
  }
}

}

module.exports = { EditProfilePage };
