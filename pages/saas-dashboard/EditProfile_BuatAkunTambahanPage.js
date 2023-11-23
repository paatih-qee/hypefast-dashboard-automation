const { expect } = require("@playwright/test");

class EditProfileBuatAkunTambahanPage {

    constructor(page) {
        this.page = page;
        // breadcrumbs
        this.breadcrumb_akunku = '//*[@data-testid="breadcrumbs" and text()="Akunku"]';
        this.breadcrumb_pengaturan_akun = '//*[@data-testid="breadcrumbs" and text()="Pengaturan Akun"]';
        this.breadcrumb_buat_akun_tambahan = '//*[@data-testid="breadcrumbs" and text()="Buat Akun Tambahan"]';
        // components
        this.buat_akun_tambahan_title = '[data-testid="buat-akun-tambahan__text__buat-akun-tambahan-title"]';
        this.informasi_umum_title = '[data-testid="buat-akun-tambahan__text__informasi-umum-title"]';
        this.nama_field = '[data-testid="buat-akun-tambahan__field__nama"]';
        this.email_field = '[data-testid="buat-akun-tambahan__field__email"]';
        this.nama_field_error_message = '[data-testid="buat-akun-tambahan__field__nama__error"]';
        this.email_field_error_message = '[data-testid="buat-akun-tambahan__field__email__error"]';
        this.email_field_registered_error_message = '[data-testid="buat-akun-tambahan__field__registered-email__error"]';
        this.pengaturan_hak_akses_title = '[data-testid="buat-akun-tambahan__text__pengaturan-hak-akses-title"]';
        this.pengaturan_hak_akses_subtitle = '[data-testid="buat-akun-tambahan__text__pengaturan-hak-akses-subtitle"]';
        this.pilih_template_peran_dropdown = '[data-testid="buat-akun-tambahan__dropdown__template-peran"]';
        // dropdown roles template
        this.tidak_pakai_template_option = '[data-testid="buat-akun-tambahan__dropdown-option__tidak-pakai-template"]';
        this.manager_option = '[data-testid="buat-akun-tambahan__dropdown-option__manager"]';
        this.sales_option = '[data-testid="buat-akun-tambahan__dropdown-option__sales"]';
        this.warehouse_option = '[data-testid="buat-akun-tambahan__dropdown-option__warehouse"]';
        this.marketing_option = '[data-testid="buat-akun-tambahan__dropdown-option__marketing"]';
        this.finance_option = '[data-testid="buat-akun-tambahan__dropdown-option__finance"]';
        this.cashier_option = '[data-testid="buat-akun-tambahan__dropdown-option__cashier"]';
        // accesses components
        this.berikan_semua_akses = '[data-testid="buat-akun-tambahan__checkbox__berikan-semua-akses"]';
        // umum
        this.umum_checkbox = '[data-testid="buat-akun-tambahan__checkbox__umum"]';
        this.umum_expand_icon = '[data-testid="buat-akun-tambahan__icon__umum-expand-icon"]';
        this.umum_akses_penuh_checkbox = '[data-testid="buat-akun-tambahan__checkbox__umum_akses_penuh"]';
        // saldo
        this.saldo_checkbox = '[data-testid="buat-akun-tambahan__checkbox__saldo"]';
        this.saldo_expand_icon = '[data-testid="buat-akun-tambahan__icon__saldo-expand-icon"]';
        this.saldo_saya_text = '[data-testid="buat-akun-tambahan__text__saldo-saya"]';
        this.saldo_akses_penuh_checkbox = '[data-testid="buat-akun-tambahan__checkbox__saldo_akses_penuh"]';
        // pos
        this.pos_checkbox = '[data-testid="buat-akun-tambahan__checkbox__pos"]';
        this.pos_expand_icon = '[data-testid="buat-akun-tambahan__icon__pos-expand-icon"]';
        this.kasir_text = '[data-testid="buat-akun-tambahan__text__kasir"]';
        this.pos_akses_penuh_checkbox = '[data-testid="buat-akun-tambahan__checkbox__pos_akses_penuh"]';
        // order
        this.penjualan_checkbox = '[data-testid="buat-akun-tambahan__checkbox__penjualan"]';
        this.penjualan_expand_icon = '[data-testid="buat-akun-tambahan__icon__penjualan-expand-icon"]';
        this.order_text = '[data-testid="buat-akun-tambahan__text__order"]';
        this.penjualan_view_only_checkbox = '[data-testid="buat-akun-tambahan__checkbox__penjualan-view-only"]';
        this.penjualan_view_and_do_action_checkbox = '[data-testid="buat-akun-tambahan__checkbox__penjualan-view-and-do-action"]';
        // produk
        this.produk_checkbox = '[data-testid="buat-akun-tambahan__checkbox__produk"]';
        this.produk_expand_icon = '[data-testid="buat-akun-tambahan__icon__produk-expand-icon"]';
        this.produk_text = '[data-testid="buat-akun-tambahan__text__produk"]';
        this.produk_view_only_checkbox = '[data-testid="buat-akun-tambahan__checkbox__produk-view-only"]';
        this.produk_view_and_do_action_checkbox = '[data-testid="buat-akun-tambahan__checkbox__produk-view-and-do-action"]';
        // stok inventori
        this.persediaan_checkbox = '[data-testid="buat-akun-tambahan__checkbox__persediaan"]';
        this.persediaan_expand_icon = '[data-testid="buat-akun-tambahan__icon__produk-expand-icon"]';
        this.stok_inventori_text = '[data-testid="buat-akun-tambahan__text__stok-inventori"]';
        this.persediaan_view_only_checkbox = '[data-testid="buat-akun-tambahan__checkbox__persediaan-view-only"]';
        this.persediaan_view_and_do_action_checkbox = '[data-testid="buat-akun-tambahan__checkbox__persediaan-view-and-do-action"]';
        // catatan keuangan
        this.keuangan_checkbox = '[data-testid="buat-akun-tambahan__checkbox__keuangan"]';
        this.keuangan_expand_icon = '[data-testid="buat-akun-tambahan__icon__keuangan-expand-icon"]';
        this.catatan_keuangan_text = '[data-testid="buat-akun-tambahan__text__catatan-keuangan"]';
        this.keuangan_akses_penuh_checkbox = '[data-testid="buat-akun-tambahan__checkbox__keuangan_akses_penuh"]';
        // laporan
        this.laporan_checkbox = '[data-testid="buat-akun-tambahan__checkbox__laporan"]';
        this.laporan_expand_icon = '[data-testid="buat-akun-tambahan__icon__laporan-expand-icon"]';
        this.laporan_toko_text = '[data-testid="buat-akun-tambahan__text__laporan_toko"]';
        this.laporan_akses_penuh_checkbox = '[data-testid="buat-akun-tambahan__checkbox__keuangan_akses_penuh"]';
        // analisis bisnis
        this.analisis_bisnis_checkbox = '[data-testid="buat-akun-tambahan__checkbox__analisis_bisnis"]';
        this.analisis_bisnis_expand_icon = '[data-testid="buat-akun-tambahan__icon__analisis-bisnis-expand-icon"]';
        this.analisis_pelanggan_text = '[data-testid="buat-akun-tambahan__text__analisis-pelanggan"]';
        this.analisis_pelanggan_akses_penuh_checkbox = '[data-testid="buat-akun-tambahan__checkbox__analisis-pelanggan-akses-penuh"]';
        this.pantau_harga_text = '[data-testid="buat-akun-tambahan__text__pantau-harga"]';
        this.pantau_harga_akses_penuh_checkbox = '[data-testid="buat-akun-tambahan__checkbox__pantau-harga-akses-penuh"]';
        // katalog & promosi
        this.katalog_and_promosi_checkbox = '[data-testid="buat-akun-tambahan__checkbox__katalog-and-promosi"]';
        this.katalog_and_promosi_expand_icon = '[data-testid="buat-akun-tambahan__icon__katalog-and-promosi-expand-icon"]';
        this.promosi_katalog_melaka_text = '[data-testid="buat-akun-tambahan__text__promosi-katalog-melaka"]';
        this.promosi_katalog_melaka_akses_penuh_checkbox = '[data-testid="buat-akun-tambahan__checkbox__promosi-katalog-melaka-akses-penuh"]';
        this.brodcast_via_whatsapp_text = '[data-testid="buat-akun-tambahan__broadcast-via-whatsapp"]';
        this.brodcast_via_whatsapp_akses_penuh_checkbox = '[data-testid="buat-akun-tambahan__checkbox__broadcast-via-whatsapp-akses-penuh"]';
        this.promosi_toko_online_text = '[data-testid="buat-akun-tambahan__promosi-toko-online"]';
        this.promosi_toko_online_akses_penuh_checkbox = '[data-testid="buat-akun-tambahan__checkbox__promosi-toko-online-akses-penuh"]';
        // pengaturan
        this.pengaturan_checkbox = '[data-testid="buat-akun-tambahan__checkbox__pengaturan"]';
        this.pengaturan_expand_icon = '[data-testid="buat-akun-tambahan__icon__pengaturan-expand-icon"]';
        this.koneksi_toko_online_text = '[data-testid="buat-akun-tambahan__text__koneksi-toko-online"]';
        this.pengaturan_view_only_checkbox = '[data-testid="buat-akun-tambahan__checkbox__persediaan-view-only"]';
        this.pengaturan_view_and_do_action_checkbox = '[data-testid="buat-akun-tambahan__checkbox__persediaan-view-and-do-action"]';
        // chat
        this.chat_checkbox = '[data-testid="buat-akun-tambahan__checkbox__chat"]';
        this.chat_expand_icon = '[data-testid="buat-akun-tambahan__icon__chat-expand-icon"]';
        this.chat_view_only_checkbox = '[data-testid="buat-akun-tambahan__checkbox__chat-view-only"]';
        this.chat_view_and_do_action_checkbox = '[data-testid="buat-akun-tambahan__checkbox__chat-view-and-do-action"]';
        // button
        this.kembali_button = '[data-testid="buat-akun-tambahan__button__kembali"]';
        this.simpan_button = '[data-testid="buat-akun-tambahan__button__simpan"]';
        // Modal Confirmation
        this.modal_confirmation_title = '[data-testid="buat-akun-tambahan-modal__text__title"]';
        this.modal_confirmation_warning_text = '[data-testid="buat-akun-tambahan-modal__text__warning-text"]';
        this.modal_confirmation_subtitle = '[data-testid="buat-akun-tambahan-modal__text__subtitle"]';
        this.modal_confirmation_informasi_umum = '[data-testid="buat-akun-tambahan-modal__text__informasi-umum"]';
        this.modal_confirmation_nama_pengguna_title = '[data-testid="buat-akun-tambahan-modal__text__nama-pengguna-title"]';
        this.modal_confirmation_nama_pengguna_value = '[data-testid="buat-akun-tambahan-modal__text__nama-pengguna-value"]';
        this.modal_confirmation_email_title = '[data-testid="buat-akun-tambahan-modal__text__email-title"]';
        this.modal_confirmation_email_value = '[data-testid="buat-akun-tambahan-modal__text__email-value"]';
        this.modal_confirmation_hak_akses_text = '[data-testid="buat-akun-tambahan-modal__text__hak-akses"]';
        this.modal_confirmation_umum_text = '[data-testid="buat-akun-tambahan-modal__text__umum"]';
        this.modal_confirmation_saldo_text = '[data-testid="buat-akun-tambahan-modal__text__saldo"]';
        this.modal_confirmation_pos_text = '[data-testid="buat-akun-tambahan-modal__text__pos"]';
        this.modal_confirmation_penjualan_text = '[data-testid="buat-akun-tambahan-modal__text__penjualan"]';
        this.modal_confirmation_produk_text = '[data-testid="buat-akun-tambahan-modal__text__produk"]';
        this.modal_confirmation_persediaan_text = '[data-testid="buat-akun-tambahan-modal__text__persediaan"]';
        this.modal_confirmation_keuangan_text = '[data-testid="buat-akun-tambahan-modal__text__keuangan"]';
        this.modal_confirmation_laporan_text = '[data-testid="buat-akun-tambahan-modal__text__laporan"]';
        this.modal_confirmation_analisis_bisnis_text = '[data-testid="buat-akun-tambahan-modal__text__analisis_bisnis"]';
        this.modal_confirmation_katalog_and_promosi_text = '[data-testid="buat-akun-tambahan-modal__text__katalog_and_promosi"]';
        this.modal_confirmation_pengaturan_text = '[data-testid="buat-akun-tambahan-modal__text__pengaturan"]';
        this.modal_confirmation_chat_text = '[data-testid="buat-akun-tambahan-modal__text__chat"]';
        this.modal_confirmation_kembali_button = '[data-testid="buat-akun-tambahan-modal__button__kembali"]';
        this.modal_confirmation_simpan_button = '[data-testid="buat-akun-tambahan-modal__button__simpan"]';
    }

    async validateBuatAkunTambahanForm(){
        await expect(this.page.locator(this.buat_akun_tambahan_title)).toHaveText('Buat Akun Tambahan');
        await expect(this.page.locator(this.informasi_umum_title)).toHaveText('Informasi Umum');
        await expect(this.page.locator(this.nama_field)).toBeEnabled();
        await expect(this.page.locator(this.nama_field)).toBeEmpty();
        await expect(this.page.locator(this.email_field)).toBeEnabled();
        await expect(this.page.locator(this.email_field)).toBeEmpty();
        await expect(this.page.locator(this.pengaturan_hak_akses_title)).toHaveText('Pengaturan Hak Akses');
        await expect(this.page.locator(this.pengaturan_hak_akses_subtitle)).toHaveText('Gunakan template untuk mempermudah pengisian hak akses.');
        await expect(this.page.locator(this.pilih_template_peran_dropdown)).toBeEnabled();
        await this.page.click(this.pilih_template_peran_dropdown, {timeout: 10000});
        await expect(this.page.locator(this.tidak_pakai_template_option)).toBeEnabled();
        await expect(this.page.locator(this.manager_option)).toBeEnabled();
        await expect(this.page.locator(this.sales_option)).toBeEnabled();
        await expect(this.page.locator(this.warehouse_option)).toBeEnabled();
        await expect(this.page.locator(this.marketing_option)).toBeEnabled();
        await expect(this.page.locator(this.finance_option)).toBeEnabled();
        await expect(this.page.locator(this.kembali_button)).toBeEnabled();
        await expect(this.page.locator(this.simpan_button)).toBeDisabled();
    }

    async validateHakAksesCheckboxes(){
        await expect(this.page.locator(this.berikan_semua_akses)).toBeEnabled();
        await expect(this.page.locator(this.umum_checkbox)).toBeEnabled();
        await expect(this.page.locator(this.saldo_checkbox)).toBeEnabled();
        await expect(this.page.locator(this.pos_checkbox)).toBeEnabled();
        await expect(this.page.locator(this.penjualan_checkbox)).toBeEnabled();
        await expect(this.page.locator(this.produk_checkbox)).toBeEnabled();
        await expect(this.page.locator(this.persediaan_checkbox)).toBeEnabled();
        await expect(this.page.locator(this.keuangan_checkbox)).toBeEnabled();
        await expect(this.page.locator(this.laporan_checkbox)).toBeEnabled();
        await expect(this.page.locator(this.analisis_bisnis_checkbox)).toBeEnabled();
        await expect(this.page.locator(this.katalog_and_promosi_checkbox)).toBeEnabled();
        await expect(this.page.locator(this.pengaturan_checkbox)).toBeEnabled();
        await expect(this.page.locator(this.chat_checkbox)).toBeEnabled();
    }

    async fillNameAndEmail(name, email){
        await this.page.fill(this.nama_field, name);
        await this.page.fill(this.email_field, email);
    }

    async validateNameErrorMessage(){
        await expect(this.page.locator(this.nama_field_error_message)).toBeEnabled();
        await expect(this.page.locator(this.nama_field_error_message)).toHaveText('Harap diisi dengan min. 3 karakter dan maks. 50 karakter');
    }

    async validateEmailErrorMessage(){
        await expect(this.page.locator(this.email_field_error_message)).toBeEnabled();
        await expect(this.page.locator(this.email_field_error_message)).toHaveText('Harap isi dengan format yang benar.');
    }

    async validateEmailAlreadyRegisteredErrorMessage(){
        await expect(this.page.locator(this.email_field_error_message)).toBeEnabled();
        await expect(this.page.locator(this.email_field_error_message)).toHaveText('Email sudah terdaftar, harap gunakan email lain.');
    }

    async clickBerikanSemuaAkses(){
        await this.page.click(this.berikan_semua_akses, {timeout: 10000});
        expect(await this.page.locator(this.umum_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.saldo_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.pos_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.penjualan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.produk_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.persediaan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.keuangan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.laporan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.analisis_bisnis_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.katalog_and_promosi_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.pengaturan_checkbox).isChecked()).toBeTruthy();
    }

    async selectManagerRolesTemplate(){
        await this.page.click(this.pilih_template_peran_dropdown, {timeout: 10000});
        await this.page.click(this.manager_option, {timeout: 10000});
        expect(await this.page.locator(this.umum_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.saldo_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.pos_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.penjualan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.produk_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.persediaan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.keuangan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.laporan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.analisis_bisnis_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.katalog_and_promosi_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.pengaturan_checkbox).isChecked()).toBeTruthy();
    }

    async selectSalesRolesTemplate(){
        await this.page.click(this.pilih_template_peran_dropdown, {timeout: 10000});
        await this.page.click(this.sales_option, {timeout: 10000});
        expect(await this.page.locator(this.umum_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.pos_checkbox).isChecked()).toBeTruthy();
        await this.page.click(this.katalog_and_promosi_expand_icon, {timeout: 10000});
        expect(await this.page.locator(this.promosi_katalog_melaka_akses_penuh_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.analisis_bisnis_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.laporan_checkbox).isChecked()).toBeTruthy();
    }

    async selectWarehouseRolesTemplate(){
        await this.page.click(this.pilih_template_peran_dropdown, {timeout: 10000});
        await this.page.click(this.warehouse_option, {timeout: 10000});
        expect(await this.page.locator(this.umum_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.penjualan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.produk_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.persediaan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.laporan_checkbox).isChecked()).toBeTruthy();
    }

    async selectMarketingRolesTemplate(){
        await this.page.click(this.pilih_template_peran_dropdown, {timeout: 10000});
        await this.page.click(this.marketing_option, {timeout: 10000});
        expect(await this.page.locator(this.katalog_and_promosi_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.analisis_bisnis_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.laporan_checkbox).isChecked()).toBeTruthy();
    }

    async selectFinanceRolesTemplate(){
        await this.page.click(this.pilih_template_peran_dropdown, {timeout: 10000});
        await this.page.click(this.finance_option, {timeout: 10000});
        expect(await this.page.locator(this.umum_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.saldo_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.produk_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.persediaan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.laporan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.keuangan_checkbox).isChecked()).toBeTruthy();
    }

    async selectCashierRolesTemplate(){
        await this.page.click(this.pilih_template_peran_dropdown, {timeout: 10000});
        await this.page.click(this.finance_option, {timeout: 10000});
        expect(await this.page.locator(this.pos_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.penjualan_checkbox).isChecked()).toBeTruthy();
    }

    async clickSimpanButton(){
        await this.page.click(this.simpan_button, {timeout: 10000});
    }

    async clickKembaliButton(){
        await this.page.click(this.kembali_button, {timeout: 10000});
    }

    async clickPengaturanAkunBreadcrumbs(){
        await this.page.click(this.breadcrumb_pengaturan_akun, {timeout: 10000});
    }

    async validateModalConfirmation(name, email){
        await expect(this.page.locator(this.modal_confirmation_title)).toHaveText('Yakin buat akun tambahan baru?');
        await expect(this.page.locator(this.modal_confirmation_warning_text)).toHaveText('Email undangan akan dikirimkan ke ' + email + ' jika kamu sudah menyetujui data diatas.');
        await expect(this.page.locator(this.modal_confirmation_subtitle)).toHaveText('Pastikan informasi dan hak akses yang kamu berikan sudah sesuai, harap tinjau informasi berikut ini:');
        await expect(this.page.locator(this.modal_confirmation_informasi_umum)).toHaveText('Informasi Umum');
        await expect(this.page.locator(this.modal_confirmation_nama_pengguna_title)).toBeEnabled();
        await expect(this.page.locator(this.modal_confirmation_nama_pengguna_value)).toHaveText(name);
        await expect(this.page.locator(this.modal_confirmation_email_title)).toBeEnabled();
        await expect(this.page.locator(this.modal_confirmation_email_value)).toHaveText(email);
        await expect(this.page.locator(this.modal_confirmation_kembali_button)).toBeEnabled();
        await expect(this.page.locator(this.modal_confirmation_simpan_button)).toBeEnabled();
    }

    async clickProdukCheckBox(){
        await this.page.click(this.produk_checkbox, {timeout: 10000});
    }

    async validateTidakPakaiTemplateRoleIsActive(){
        expect(await this.page.locator(this.pilih_template_peran_dropdown)).toBe('Tidak pakai Template');
    }

    async validateRoleSelectionInModalConfirmation(roles){
        switch(roles){
            case('manager'):
                await expect(this.page.locator(this.modal_confirmation_umum_text)).toHaveText('Umum');
                await expect(this.page.locator(this.modal_confirmation_saldo_text)).toHaveText('Saldo');
                await expect(this.page.locator(this.modal_confirmation_pos_text)).toHaveText('PoS');
                await expect(this.page.locator(this.modal_confirmation_penjualan_text)).toHaveText('Penjualan');
                await expect(this.page.locator(this.modal_confirmation_produk_text)).toHaveText('Produk');
                await expect(this.page.locator(this.modal_confirmation_persediaan_text)).toHaveText('Persediaan');
                await expect(this.page.locator(this.modal_confirmation_keuangan_text)).toHaveText('Keuangan');
                await expect(this.page.locator(this.modal_confirmation_laporan_text)).toHaveText('Laporan');
                await expect(this.page.locator(this.modal_confirmation_analisis_bisnis_text)).toHaveText('Analisis Bisnis');
                await expect(this.page.locator(this.modal_confirmation_katalog_and_promosi_text)).toHaveText('Katalog & Promosi');
                await expect(this.page.locator(this.modal_confirmation_pengaturan_text)).toHaveText('Pengaturan');
                break;
            case('sales'):
                await expect(this.page.locator(this.modal_confirmation_umum_text)).toHaveText('Umum');
                await expect(this.page.locator(this.modal_confirmation_pos_text)).toHaveText('PoS');
                await expect(this.page.locator(this.modal_confirmation_analisis_bisnis_text)).toHaveText('Analisis Bisnis');
                await expect(this.page.locator(this.modal_confirmation_katalog_and_promosi_text)).toHaveText('Katalog & Promosi');
                await expect(this.page.locator(this.modal_confirmation_laporan_text)).toHaveText('Laporan');
                break;
            case('warehouse'):
                await expect(this.page.locator(this.modal_confirmation_umum_text)).toHaveText('Umum');
                await expect(this.page.locator(this.modal_confirmation_penjualan_text)).toHaveText('Penjualan');
                await expect(this.page.locator(this.modal_confirmation_produk_text)).toHaveText('Produk');
                await expect(this.page.locator(this.modal_confirmation_persediaan_text)).toHaveText('Persediaan');
                await expect(this.page.locator(this.modal_confirmation_laporan_text)).toHaveText('Laporan');
                break;
            case('marketing'):
                await expect(this.page.locator(this.modal_confirmation_katalog_and_promosi_text)).toHaveText('Katalog & Promosi');
                await expect(this.page.locator(this.modal_confirmation_analisis_bisnis_text)).toHaveText('Analisis Bisnis');
                await expect(this.page.locator(this.modal_confirmation_laporan_text)).toHaveText('Laporan');
                break;
            case('finance'):
                await expect(this.page.locator(this.modal_confirmation_umum_text)).toHaveText('Umum');
                await expect(this.page.locator(this.modal_confirmation_saldo_text)).toHaveText('Saldo');
                await expect(this.page.locator(this.modal_confirmation_produk_text)).toHaveText('Produk');
                await expect(this.page.locator(this.modal_confirmation_persediaan_text)).toHaveText('Persediaan');
                await expect(this.page.locator(this.modal_confirmation_keuangan_text)).toHaveText('Keuangan');
                await expect(this.page.locator(this.modal_confirmation_laporan_text)).toHaveText('Laporan');
            case('cashier'):
                await expect(this.page.locator(this.modal_confirmation_pos_text)).toHaveText('PoS');
                await expect(this.page.locator(this.modal_confirmation_penjualan_text)).toHaveText('Penjualan');
            default:
                throw Error('Please input: manager, sales, warehouse, marketing, finance, cashier');
        }
    }
    async clickModalConfirmSimpanButton(){
        await this.page.click(this.modal_confirmation_simpan_button, {timeout: 10000});
    }
}

module.exports = {EditProfileBuatAkunTambahanPage};