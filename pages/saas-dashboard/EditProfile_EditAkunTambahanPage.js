const { expect } = require("@playwright/test");

class EditAkunTambahanPage {

    constructor(page) {
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
        // breadcrumbs
        this.breadcrumb_akunku = '//*[@data-testid="breadcrumbs" and text()="Akunku"]';
        this.breadcrumb_pengaturan_akun = '//*[@data-testid="breadcrumbs" and text()="Pengaturan Akun"]';
        this.breadcrumb_ubah_akun_tambahan = '//*[@data-testid="breadcrumbs" and text()="Ubah Pengaturan Akun Tambahan"]';
        // components
        this.ubah_akun_tambahan_title = '[data-testid="ubah-akun-tambahan__text__ubah-akun-tambahan-title"]';
        this.informasi_umum_title = '[data-testid="ubah-akun-tambahan__text__informasi-umum-title"]';
        this.nama_field = '[data-testid="ubah-akun-tambahan__field__nama"]';
        this.email_field = '[data-testid="ubah-akun-tambahan__field__email"]';
        this.nama_value = '[data-testid="ubah-akun-tambahan__text__nama-value"]';
        this.email_value = '[data-testid="ubah-akun-tambahan__text__email-value"]';
        this.nama_field_error_message = '[data-testid="ubah-akun-tambahan__field__nama__error"]';
        this.email_field_error_message = '[data-testid="ubah-akun-tambahan__field__email__error"]';
        this.email_field_registered_error_message = '[data-testid="ubah-akun-tambahan__field__registered-email__error"]';
        this.pengaturan_hak_akses_title = '[data-testid="ubah-akun-tambahan__text__pengaturan-hak-akses-title"]';
        this.pengaturan_hak_akses_subtitle = '[data-testid="ubah-akun-tambahan__text__pengaturan-hak-akses-subtitle"]';
        this.pilih_template_peran_dropdown = '[data-testid="ubah-akun-tambahan__dropdown__template-peran"]';
        // dropdown roles template
        this.tidak_pakai_template_option = '[data-testid="ubah-akun-tambahan__dropdown-option__tidak-pakai-template"]';
        this.manager_option = '[data-testid="ubah-akun-tambahan__dropdown-option__manager"]';
        this.sales_option = '[data-testid="ubah-akun-tambahan__dropdown-option__sales"]';
        this.warehouse_option = '[data-testid="ubah-akun-tambahan__dropdown-option__warehouse"]';
        this.marketing_option = '[data-testid="ubah-akun-tambahan__dropdown-option__marketing"]';
        this.finance_option = '[data-testid="ubah-akun-tambahan__dropdown-option__finance"]';
        this.cashier_option = '[data-testid="ubah-akun-tambahan__dropdown-option__cashier"]';
        // accesses components
        this.berikan_semua_akses = '[data-testid="ubah-akun-tambahan__checkbox__berikan-semua-akses"]';
        // umum
        this.umum_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__umum-access"]';
        this.umum_expand_icon = '[data-testid="ubah-akun-tambahan__button__accesses-menu-toggle-umum"]';
        this.umum_akses_penuh_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__main_dashboard:all-access"]';
        // saldo
        this.saldo_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__saldo-access"]';
        this.saldo_expand_icon = '[data-testid="data-testid="ubah-akun-tambahan__button__accesses-menu-toggle-saldo"]';
        this.saldo_saya_text = '[data-testid="ubah-akun-tambahan__text__saldo-saya"]';
        this.saldo_akses_penuh_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__payment:all-access"]';
        // pos
        this.pos_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__po s-access"]';
        this.pos_expand_icon = '[data-testid="ubah-akun-tambahan__button__accesses-menu-toggle-po s"]';
        this.kasir_text = '[data-testid="ubah-akun-tambahan__text__kasir"]';
        this.pos_akses_penuh_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__pos:all-access"]';
        // order
        this.penjualan_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__penjualan-access"]';
        this.penjualan_expand_icon = '[data-testid="ubah-akun-tambahan__button__accesses-menu-toggle-penjualan"]';
        this.order_text = '[data-testid="ubah-akun-tambahan__text__order"]';
        this.penjualan_view_only_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__order:view-access"]';
        this.penjualan_view_and_do_action_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__penjualan-view-and-do-action"]';
        // produk
        this.produk_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__produk-access"]';
        this.produk_expand_icon = '[data-testid="ubah-akun-tambahan__button__accesses-menu-toggle-penjualan"]';
        this.produk_text = '[data-testid="ubah-akun-tambahan__text__produk"]';
        this.produk_view_only_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__produk:view-access"]';
        this.produk_view_and_do_action_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__order:action-access"]';
        // stok inventori
        this.persediaan_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__persediaan-access"]';
        this.persediaan_expand_icon = '[data-testid="ubah-akun-tambahan__button__accesses-menu-toggle-persediaan"]';
        this.stok_inventori_text = '[data-testid="ubah-akun-tambahan__text__stok-inventori"]';
        this.persediaan_view_only_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__stock:view-access"]';
        this.persediaan_view_and_do_action_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__stock:action-access"]';
        // catatan keuangan
        this.keuangan_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__keuangan-access"]';
        this.keuangan_expand_icon = '[data-testid="ubah-akun-tambahan__button__accesses-menu-toggle-keuangan"]';
        this.catatan_keuangan_text = '[data-testid="ubah-akun-tambahan__text__catatan-keuangan"]';
        this.keuangan_akses_penuh_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__accounting_journal:all-access"]';
        this.piutang_text = '[data-testid="ubah-akun-tambahan__text__access-menu-title"]';
        this.piutang_akes_penuh_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__piutang_akses_penuh-access"]';
        // laporan
        this.laporan_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__laporan-access"]';
        this.laporan_expand_icon = '[data-testid="ubah-akun-tambahan__button__accesses-menu-toggle-laporan"]';
        this.laporan_toko_text = '[data-testid="ubah-akun-tambahan__text__laporan_toko"]';
        this.laporan_akses_penuh_checkbox = '[data-testid="ubah-akun-tambahan__button__accesses-menu-toggle-laporan"]';
        // analisis bisnis
        this.analisis_bisnis_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__analisis bisnis-access"]';
        this.analisis_bisnis_expand_icon = '[data-testid="ubah-akun-tambahan__button__accesses-menu-toggle-analisis bisnis"]';
        this.analisis_pelanggan_text = '[data-testid="ubah-akun-tambahan__text__analisis-pelanggan"]';
        this.analisis_pelanggan_akses_penuh_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__customer_analysis:all-access"]';
        this.pantau_harga_text = '[data-testid="ubah-akun-tambahan__text__pantau-harga"]';
        this.pantau_harga_akses_penuh_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__price_monitoring:all-access"]';
        this.pantau_toko_akses_penuh_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__shop_monitoring:all-access"]';
        // katalog & promosi
        this.katalog_and_promosi_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__katalog promosi-access"]';
        this.katalog_and_promosi_expand_icon = '[data-testid="ubah-akun-tambahan__button__accesses-menu-toggle-katalog promosi"]';
        this.promosi_katalog_melaka_text = '[data-testid="ubah-akun-tambahan__text__promosi-katalog-melaka"]';
        this.promosi_katalog_melaka_akses_penuh_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__catalog:all-access"]';
        this.brodcast_via_whatsapp_text = '[data-testid="ubah-akun-tambahan__broadcast-via-whatsapp"]';
        this.brodcast_via_whatsapp_akses_penuh_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__broadcast_campaign:all-access"]';
        this.promosi_toko_online_text = '[data-testid="ubah-akun-tambahan__promosi-toko-online"]';
        this.promosi_toko_online_akses_penuh_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__promotion:all-access"]';
        // pengaturan
        this.pengaturan_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__pengaturan-access"]';
        this.pengaturan_expand_icon = '[data-testid="ubah-akun-tambahan__button__accesses-menu-toggle-pengaturan"]';
        this.koneksi_toko_online_text = '[data-testid="ubah-akun-tambahan__text__koneksi-toko-online"]';
        this.pengaturan_view_only_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__marketplace_connection:view-access"]';
        this.pengaturan_view_and_do_action_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__persediaan-view-and-do-action"]';
        // chat
        this.chat_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__chat"]';
        this.chat_expand_icon = '[data-testid="ubah-akun-tambahan__icon__chat-expand-icon"]';
        this.chat_view_only_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__chat-view-only"]';
        this.chat_view_and_do_action_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__marketplace_connection:action-access"]';
        // tim sales 
        this.tim_sales_checkbox = '[data-testid="ubah-akun-tambahan__checkbox__tim sales-access"]';
        this.tim_sales_text = '[data-testid="ubah-akun-tambahan__checkbox__tim sales-access__text"]';
        this.tim_sales_expand = '[data-testid="ubah-akun-tambahan__button__accesses-menu-toggle-tim_sales"]';
        this.tim_sales_all_access = '[data-testid="ubah-akun-tambahan__checkbox__tim_sales_akses_penuh-access"]';
        // button
        this.kembali_button = '[data-testid="ubah-akun-tambahan__button__cancel"]';
        this.simpan_button = '[data-testid="ubah-akun-tambahan__button__save"]';
        // Modal Confirmation
        this.modal_confirmation_title = '[data-testid="ubah-akun-tambahan-modal__text__title"]';
        this.modal_confirmation_warning_text = '[data-testid="ubah-akun-tambahan-modal__content"]';
        this.modal_confirmation_subtitle = '[data-testid="ubah-akun-tambahan-modal__text__subtitle"]';
        this.modal_confirmation_informasi_umum = '[data-testid="ubah-akun-tambahan-modal__text__informasi-umum"]';
        this.modal_confirmation_nama_pengguna_title = '[data-testid="ubah-akun-tambahan-modal__text__nama-pengguna-title"]';
        this.modal_confirmation_nama_pengguna_value = '[data-testid="ubah-akun-tambahan-modal__text__nama-pengguna-value"]';
        this.modal_confirmation_email_title = '[data-testid="ubah-akun-tambahan-modal__text__email-title"]';
        this.modal_confirmation_email_value = '[data-testid="ubah-akun-tambahan-modal__text__email-value"]';
        this.modal_confirmation_hak_akses_text = '[data-testid="ubah-akun-tambahan-modal__text__hak-akses"]';
        this.modal_confirmation_umum_text = '[data-testid="ubah-akun-tambahan-modal__text__umum"]';
        this.modal_confirmation_saldo_text = '[data-testid="ubah-akun-tambahan-modal__text__saldo"]';
        this.modal_confirmation_pos_text = '[data-testid="ubah-akun-tambahan-modal__text__pos"]';
        this.modal_confirmation_penjualan_text = '[data-testid="ubah-akun-tambahan-modal__text__penjualan"]';
        this.modal_confirmation_produk_text = '[data-testid="ubah-akun-tambahan-modal__text__produk"]';
        this.modal_confirmation_persediaan_text = '[data-testid="ubah-akun-tambahan-modal__text__persediaan"]';
        this.modal_confirmation_keuangan_text = '[data-testid="ubah-akun-tambahan-modal__text__keuangan"]';
        this.modal_confirmation_laporan_text = '[data-testid="ubah-akun-tambahan-modal__text__laporan"]';
        this.modal_confirmation_analisis_bisnis_text = '[data-testid="ubah-akun-tambahan-modal__text__analisis_bisnis"]';
        this.modal_confirmation_katalog_and_promosi_text = '[data-testid="ubah-akun-tambahan-modal__text__katalog_and_promosi"]';
        this.modal_confirmation_pengaturan_text = '[data-testid="ubah-akun-tambahan-modal__text__pengaturan"]';
        this.modal_confirmation_chat_text = '[data-testid="ubah-akun-tambahan-modal__text__chat"]';
        this.modal_confirmation_kembali_button = '[data-testid="ubah-akun-tambahan-modal__button__kembali"]';
        this.modal_confirmation_simpan_button = '[data-testid="ubah-akun-tambahan-modal__button__simpan"]';
    }

    async validateUbahAkunTambahanForm(name, email){
        await this.page.locator(this.informasi_umum_title).waitFor();
        await expect(this.page.locator(this.ubah_akun_tambahan_title)).toHaveText('Ubah Pengaturan Akun Tambahan');
        await expect(this.page.locator(this.informasi_umum_title)).toHaveText('Informasi Umum');
        await expect(this.page.locator(this.nama_value)).toHaveText(name);
        await expect(this.page.locator(this.email_value)).toHaveText(email);
        await expect(this.page.locator(this.pengaturan_hak_akses_title)).toHaveText('Pengaturan Hak Akses');
        await expect(this.page.locator(this.pengaturan_hak_akses_subtitle)).toHaveText('Gunakan template untuk mempermudah pengisian hak akses.');
        await expect(this.page.locator(this.pilih_template_peran_dropdown)).toBeVisible();
        await this.page.click(this.pilih_template_peran_dropdown, {timeout: 10000});
        await expect(this.page.locator(this.manager_option)).toBeVisible();
        await expect(this.page.locator(this.sales_option)).toBeVisible();
        await expect(this.page.locator(this.warehouse_option)).toBeVisible();
        await expect(this.page.locator(this.marketing_option)).toBeVisible();
        await expect(this.page.locator(this.finance_option)).toBeVisible();
        await expect(this.page.locator(this.cashier_option)).toBeVisible();
        await this.page.click(this.pilih_template_peran_dropdown, {timeout: 10000});
        await expect(this.page.locator(this.kembali_button)).toBeEnabled();
        await expect(this.page.locator(this.simpan_button)).toBeDisabled();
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
        expect(await this.page.locator(this.pilih_template_peran_dropdown + ' input')).toHaveAttribute('value', 'Manager');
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
        expect(await this.page.locator(this.pilih_template_peran_dropdown + ' input')).toHaveAttribute('value', 'Sales');
    }

    async selectWarehouseRolesTemplate(){
        await this.page.click(this.pilih_template_peran_dropdown, {timeout: 10000});
        await this.page.click(this.warehouse_option, {timeout: 10000});
        expect(await this.page.locator(this.umum_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.penjualan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.produk_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.persediaan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.laporan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.pilih_template_peran_dropdown + ' input')).toHaveAttribute('value', 'Warehouse');
    }

    async selectMarketingRolesTemplate(){
        await this.page.click(this.pilih_template_peran_dropdown, {timeout: 10000});
        await this.page.click(this.marketing_option, {timeout: 10000});
        expect(await this.page.locator(this.katalog_and_promosi_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.analisis_bisnis_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.laporan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.pilih_template_peran_dropdown + ' input')).toHaveAttribute('value', 'Marketing');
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
        expect(await this.page.locator(this.pilih_template_peran_dropdown + ' input')).toHaveAttribute('value', 'Finance');
    }

    async selectCashierRolesTemplate(){
        await this.page.click(this.pilih_template_peran_dropdown, {timeout: 10000});
        await this.page.click(this.cashier_option, {timeout: 10000});
        expect(await this.page.locator(this.pos_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.penjualan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.pilih_template_peran_dropdown + ' input')).toHaveAttribute('value', 'Cashier');
    }

    async clickSimpanButton(){
        await this.page.click(this.simpan_button, {timeout: 10000});
    }

    async clickKembaliButton(){
        await this.page.click(this.kembali_button, {timeout: 10000});
    }

    async clickProductAccess(){
        await this.page.click(this.produk_checkbox, {timeout: 10000});
    }

    async validateTidakPakaiTemplateRoleIsActive(){
        expect(await this.page.locator(this.pilih_template_peran_dropdown + ' input')).toHaveAttribute('value', 'Tidak pakai template');
    }

    async validateGoToSubAccount(){
        const subAccountURL = this.url + '/account/profile?tab=subaccount';
        await expect(this.page).toHaveURL(subAccountURL, {timeout: 15000});
    }

    async validateRoleSelectionInModalConfirmationEditAccount(roles){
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

    async validateModalConfirmationEditAccount(name, email){
        await expect(this.page.locator(this.modal_confirmation_title)).toHaveText('Yakin ubah hak akses?');
        // defect SAAS-13060
        //await expect(this.page.locator(this.modal_confirmation_warning_text)).toHaveText('Email informasi perubahan hak akses akan dikirimkan ke ' + email + '.');
        await expect(this.page.locator(this.modal_confirmation_subtitle)).toHaveText('Pastikan informasi dan hak akses yang kamu berikan sudah sesuai, harap tinjau informasi berikut ini:');
        await expect(this.page.locator(this.modal_confirmation_informasi_umum)).toHaveText('Informasi Umum');
        await expect(this.page.locator(this.modal_confirmation_nama_pengguna_title)).toBeVisible();
        await expect(this.page.locator(this.modal_confirmation_nama_pengguna_value)).toHaveText(name);
        await expect(this.page.locator(this.modal_confirmation_email_title)).toBeVisible();
        await expect(this.page.locator(this.modal_confirmation_email_value)).toHaveText(email);
        await expect(this.page.locator(this.modal_confirmation_kembali_button)).toBeEnabled();
        await expect(this.page.locator(this.modal_confirmation_simpan_button)).toBeEnabled();
    }

    async validateSimpanButtonIsDisabled(){
        await expect(this.page.locator(this.simpan_button)).toBeDisabled();
    }

    async validateSimpanButtonIsEnabled(){
        await expect(this.page.locator(this.simpan_button)).toBeEnabled();
    }

    async clickModalSimpanButton(){
        await this.page.click(this.modal_confirmation_simpan_button, {timeout: 10000});
    }

    async clickModalKembaliButton(){
        await this.page.click(this.modal_confirmation_kembali_button, {timeout: 10000});
    }

    async validateMarketingRolesIsActive(){
        expect(await this.page.locator(this.katalog_and_promosi_checkbox).isChecked()).toBeTruthy();
        // impacted from other feature
        // expect(await this.page.locator(this.analisis_bisnis_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.laporan_checkbox).isChecked()).toBeTruthy();
        expect(await this.page.locator(this.pilih_template_peran_dropdown + ' input')).toHaveAttribute('value', 'Marketing');
    }

    async clickOrderAccess(){
        await this.page.click(this.penjualan_checkbox, {timeout: 10000});
    }

    async clickStockAccess(){
        await this.page.click(this.persediaan_checkbox, {timeout: 10000});
    }

    async clickKoneksiTokoOnlineAccess(){
        await this.page.click(this.pengaturan_checkbox, {timeout: 10000});
    }

    async unCheckedKoneksiTokoOnlineAccess(){
        await this.page.click(this.pengaturan_checkbox, {timeout: 10000});
        await this.page.click(this.pengaturan_checkbox, {timeout: 10000});
    }

    async clickTimSalesAccess(){
        await this.page.click(this.tim_sales_expand, {timeout: 10000});
        await this.page.click(this.tim_sales_all_access, {timeout: 10000});
    }

    async clickPiutangAccess(){
        await this.page.click(this.keuangan_expand_icon, {timeout: 10000});
        await this.page.click(this.piutang_akes_penuh_checkbox, {timeout: 10000});
    }
}
module.exports = {EditAkunTambahanPage};