const { expect } = require("@playwright/test");

class VoucherPreviewPage {

constructor(page) {
    this.page = page;
    //locators
    this.header_pratinjau_txt = '[data-testid="create-promotion__text__header"]';
    this.toko_online_txt = '[data-testid="create-promotion-preview__text__online-shop__value"]';
    this.nama_voucher_txt = '[data-testid="create-voucher-preview__text__voucher-name__value"]';
    this.waktu_mulai_txt = '[data-testid="create-promotion-preview__text__start-time__value"]';
    this.waktu_berakhir_txt = '[data-testid="create-promotion-preview__text__end-time__value"]';
    this.tipe_promosi_txt = '[data-testid="create-promotion-preview__text__promotion-type__value"]';
    this.kode_voucher_txt = '[data-testid="create-voucher-preview__text__voucher-code__value"]';
    this.pengaturan_tampilan_voucher_txt = '[data-testid="create-voucher-preview__text__setting-display-voucher__value"]';
    this.pengaturan_tampilan_voucher_value_shopee_live= '[data-testid="create-voucher-preview__text__voucher-display-settings-value-shopee-live"]';
    this.pengaturan_tampilan_voucher_value_shopee_feed= '[data-testid="create-voucher-preview__text__voucher-display-settings-value-shopee-feed"]';
    this.waktu_tampil_voucher_txt = '[data-testid="create-voucher-preview__text__display-voucher-early__value"]';
    this.tipe_voucher_txt = '[data-testid="create-voucher-preview__text__voucher-type__value"]';
    this.tipe_reward_txt = '[data-testid="create-voucher-preview__text__reward-type__value"]';
    this.maksimal_jumlah_diskon_txt = '[data-testid="create-voucher-preview__text__maximum-total-discount__value"]';
    this.nominal_reward_txt = '[data-testid="create-voucher-preview__text__nominal-reward__value"]';
    this.persentase_diskon_txt = '[data-testid="create-voucher-preview__text__discount-percentage__value"]';
    this.minimum_pembelian_txt = '[data-testid="create-voucher-preview__text__minimum-basket-price__value"]';
    this.kuota_maksimal_txt = '[data-testid="create-voucher-preview__text__usage-quantity__value"]';
    this.cari_nama_produk_field = '[data-testid="create-promotion__field__search-product-name"]';
    this.product_list_nama_produk_txt = '[data-testid="create-promotion__text__product_name-list"]';
    this.product_list_harga_produk_txt = '[data-testid="create-promotion__text__product_price-list"]';
    this.product_list_jumlah_stok_txt = '[data-testid="create-promotion__text__total-stock-list"]';
    this.product_list_varian_txt = '[data-testid="create-promotion__text__variant-list"]';
    this.previous_arrow = '[data-testid="create-promotion__arrow__previous"]';
    this.next_arrow = '[data-testid="create-promotion__arrow__next"]';
    this.lanjutkan_button = '[data-testid="create-promotion__button__continue"]';
    this.keluar_dan_simpan_sebagai_draft_button = '[data-testid="create-promotion__button__save-as-draft"]';
    // Popup your new promotion is being processed
    this.popup_promosi_barumu_sedang_diproses_txt = '[data-testid="create-promotion__text__popup-create-process-title"]';
    this.popup_kembali_ke_daftar_promosi_button = '[data-testid="create-promotion__button__popup-create-process-back-to-list"]';
    this.popup_buat_promosi_baru_button = '[data-testid="create-promotion__button__create-new-promotion"]';
    this.snackbar_voucher_code_telah_digunakan_error = '[data-testid="create-voucher-preview__snackbar__voucher_code_already_exist_error"]';
    this.keluar_dan_simpan_sebagai_draft_btn = '[data-testid="create-promotion__button__save-as-draft"]';
    this.popup_draft_confirmation_lihat_daftar_promosi_button = '[data-testid="create-promotion-draft-confirmation__button__see-list-promotion"]'
}

async verifyCreateShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data) {
    // Assert header
    // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await shop_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await shop_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await shop_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await shop_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await shop_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await shop_voucher_data.promotion_type);
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await shop_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await shop_voucher_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await shop_voucher_data.reward_type);
    // await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await shop_voucher_data.discount_amount+'%'); #https://hypefast-it.atlassian.net/browse/SAAS-1003
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await shop_voucher_data.discount_amount);
    // await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText('IDR'+ await shop_voucher_data.maximum_discount_price); #https://hypefast-it.atlassian.net/browse/SAAS-1095
    await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText(await shop_voucher_data.maximum_discount_price);
    // await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText('IDR'+ await shop_voucher_data.minimum_basket_price); #https://hypefast-it.atlassian.net/browse/SAAS-1095
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await shop_voucher_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_button);
    await this.page.locator(this.popup_kembali_ke_daftar_promosi_button).first().waitFor();
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateShopVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data) {
    // Assert header
    // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await shop_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await shop_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await shop_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await shop_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-855
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await shop_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-855
    await expect(this.page.locator(this.waktu_tampil_voucher_txt)).not.toBeVisible();
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await shop_voucher_data.promotion_type);
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await shop_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await shop_voucher_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await shop_voucher_data.reward_type);
    // await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await shop_voucher_data.discount_amount+'%'); #https://hypefast-it.atlassian.net/browse/SAAS-1003
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await shop_voucher_data.discount_amount);
    await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText(await shop_voucher_data.maximum_discount_price);
    // await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText('IDR'+ await shop_voucher_data.minimum_basket_price); #https://hypefast-it.atlassian.net/browse/SAAS-1095
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await shop_voucher_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateShopVoucherWithDiscountbyFixAmount(shop_voucher_data) {
    // Assert header
    // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await shop_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await shop_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await shop_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await shop_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await shop_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    await expect(this.page.locator(this.waktu_tampil_voucher_txt)).not.toBeVisible();
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await shop_voucher_data.promotion_type);
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await shop_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
    // Assert Pengaturan Reward
    // await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await shop_voucher_data.reward_type); #https://hypefast-it.atlassian.net/browse/SAAS-997
    // await expect(this.page.locator(this.nominal_reward_txt)).toHaveText('IDR'+ await shop_voucher_data.nominal_reward); #https://hypefast-it.atlassian.net/browse/SAAS-1095
    await expect(this.page.locator(this.nominal_reward_txt)).toHaveText(await shop_voucher_data.nominal_reward);
    // await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText('IDR'+ await shop_voucher_data.minimum_basket_price); #https://hypefast-it.atlassian.net/browse/SAAS-1095
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await shop_voucher_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data) {
   // Assert header
   // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
   // Assert rincian dasar
   await this.page.waitForTimeout(3000);
   await expect(this.page.locator(this.toko_online_txt)).toHaveText(await shop_voucher_data.marketplace_name);
   await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await shop_voucher_data.promotion_name);
   await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await shop_voucher_data.voucher_code);
   // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await shop_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
   // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await shop_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
   await expect(this.page.locator(this.waktu_tampil_voucher_txt)).not.toBeVisible();
   await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await shop_voucher_data.promotion_type);
   // Assert Pengaturan Reward
   // await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await shop_voucher_data.voucher_type); #https://hypefast-it.atlassian.net/browse/SAAS-881
   await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await shop_voucher_data.reward_type);
   // await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await shop_voucher_data.discount_amount+'%'); #https://hypefast-it.atlassian.net/browse/SAAS-1003
   await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await shop_voucher_data.discount_amount);
   // await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText('IDR'+ await shop_voucher_data.maximum_discount_price); #https://hypefast-it.atlassian.net/browse/SAAS-1095
   await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText(await shop_voucher_data.maximum_discount_price);
   // await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText('IDR'+ await shop_voucher_data.minimum_basket_price); #https://hypefast-it.atlassian.net/browse/SAAS-1095
   await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await shop_voucher_data.minimum_basket_price);
   await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await shop_voucher_data.usage_quantity);
   await this.page.click(this.lanjutkan_button);
   await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateShopVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data) {
    // Assert header
    // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText('Shopee');
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await shop_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await shop_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await shop_voucher_data.start_time);
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await shop_voucher_data.end_time);
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await shop_voucher_data.promotion_type);
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await shop_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await shop_voucher_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await shop_voucher_data.reward_type);
    // await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await shop_voucher_data.discount_amount+'%'); #https://hypefast-it.atlassian.net/browse/SAAS-1003
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await shop_voucher_data.discount_amount);
    await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText(await shop_voucher_data.maximum_discount_price);
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await shop_voucher_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateShopVoucherWithDisplayVoucherEarly(shop_voucher_data) {
    // Assert header
    // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await shop_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await shop_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await shop_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await shop_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-855
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await shop_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-855
    // await expect(this.page.locator(this.waktu_tampil_voucher_txt)).toHaveText(await shop_voucher_data.promotion_display_voucher_early); #https://hypefast-it.atlassian.net/browse/SAAS-855
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await shop_voucher_data.promotion_type);
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await shop_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await shop_voucher_data.voucher_type);
    // await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await shop_voucher_data.reward_type); #https://hypefast-it.atlassian.net/browse/SAAS-997
    await expect(this.page.locator(this.nominal_reward_txt)).toHaveText(await shop_voucher_data.nominal_reward);
    // await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await shop_voucher_data.minimum_basket_price); #https://hypefast-it.atlassian.net/browse/SAAS-886
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateShopWithGeneralDisplayVoucherPage(shop_voucher_data) {
    // Assert header
    // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await shop_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await shop_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await shop_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await shop_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await shop_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await shop_voucher_data.promotion_type);
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await shop_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await shop_voucher_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await shop_voucher_data.reward_type);
    // await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await shop_voucher_data.discount_amount+'%'); #https://hypefast-it.atlassian.net/browse/SAAS-1003
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await shop_voucher_data.discount_amount);
    await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText(await shop_voucher_data.maximum_discount_price);
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await shop_voucher_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateShopVoucherWithPrivateDisplayVoucherPage(shop_voucher_data) {
    // Assert header
    // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await shop_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await shop_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await shop_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await shop_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await shop_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await shop_voucher_data.promotion_type);
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await shop_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await shop_voucher_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await shop_voucher_data.reward_type);
    // await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await shop_voucher_data.discount_amount+'%'); #https://hypefast-it.atlassian.net/browse/SAAS-1003
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await shop_voucher_data.discount_amount);
    await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText(await shop_voucher_data.maximum_discount_price);
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await shop_voucher_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateShopVoucherWithSpesificChannelDislpayVoucherPage(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau');
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await shop_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await shop_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await shop_voucher_data.voucher_code);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await shop_voucher_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await shop_voucher_data.promotion_end_time);
    await expect(this.page.locator(this.waktu_tampil_voucher_txt)).toHaveText('-');
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await shop_voucher_data.promotion_type);
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await shop_voucher_data.displayVoucherSetting);
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_value_shopee_feed)).toHaveText(await shop_voucher_data.shopee_channel[0]);
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_value_shopee_live)).toHaveText(await shop_voucher_data.shopee_channel[1]);
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await shop_voucher_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await shop_voucher_data.reward_type);
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await shop_voucher_data.discount_amount+'%');
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await shop_voucher_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data, first_product_data, second_product_data) {
    // Assert header
    // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await product_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await product_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await product_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await product_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await product_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await product_voucher_data.promotion_type);
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await product_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await product_voucher_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await product_voucher_data.reward_type);
    // await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await product_voucher_data.discount_amount+'%'); #https://hypefast-it.atlassian.net/browse/SAAS-1003
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await product_voucher_data.discount_amount);
    await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText(await product_voucher_data.maximum_discount_price);
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await product_voucher_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await product_voucher_data.usage_quantity);
    // Assert product list
    await this.verifyProductListOnPreviewPage(first_product_data, second_product_data);
    // Click lanjutkan button
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data, first_product_data, second_product_data) {
    // Assert header
    // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await product_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await product_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await product_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await product_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await product_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await product_voucher_data.promotion_type);
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await product_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await product_voucher_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await product_voucher_data.reward_type);
    // await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await product_voucher_data.discount_amount+'%'); #https://hypefast-it.atlassian.net/browse/SAAS-1003
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await product_voucher_data.discount_amount);
    await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText(await product_voucher_data.maximum_discount_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await product_voucher_data.usage_quantity);
    // Assert product list
    await this.verifyProductListOnPreviewPage(first_product_data, second_product_data);
    // Click lanjutkan button
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateProductVoucherWithDiscountbyFixAmount(product_voucher_data, first_product_data, second_product_data) {
    // Assert header
    // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await product_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await product_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await product_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await product_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await product_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await product_voucher_data.promotion_type);
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await product_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await product_voucher_data.voucher_type);
    // await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await product_voucher_data.reward_type); ##https://hypefast-it.atlassian.net/browse/SAAS-997
    await expect(this.page.locator(this.nominal_reward_txt)).toHaveText(await product_voucher_data.nominal_reward);
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await product_voucher_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await product_voucher_data.usage_quantity);
    // Assert product list
    await this.verifyProductListOnPreviewPage(first_product_data, second_product_data);
    // Click lanjutkan button
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data, first_product_data, second_product_data) {
    // Assert header
   // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
   // Assert rincian dasar
   await this.page.waitForTimeout(3000);
   await expect(this.page.locator(this.toko_online_txt)).toHaveText(await product_voucher_data.marketplace_name);
   await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await product_voucher_data.promotion_name);
   await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await product_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await product_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await product_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
   await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await product_voucher_data.promotion_type);
   // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await product_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
   // Assert Pengaturan Reward
   // await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await product_voucher_data.voucher_type); #https://hypefast-it.atlassian.net/browse/SAAS-881
   await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await product_voucher_data.reward_type);
   // await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await product_voucher_data.discount_amount+'%'); #https://hypefast-it.atlassian.net/browse/SAAS-1003
   await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await product_voucher_data.discount_amount);
   await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText(await product_voucher_data.maximum_discount_price);
   await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await product_voucher_data.minimum_basket_price);
   await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await product_voucher_data.usage_quantity);
   // Assert product list
   await this.verifyProductListOnPreviewPage(first_product_data, second_product_data);
   // Click lanjutkan button
   await this.page.click(this.lanjutkan_button);
   await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateProductVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data, first_product_data, second_product_data) {
    // Assert header
    // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await product_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await product_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await product_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await product_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await product_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await product_voucher_data.promotion_type);
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await product_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
    // Assert Pengaturan Reward
    // await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await product_voucher_data.voucher_type); #https://hypefast-it.atlassian.net/browse/SAAS-881
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await product_voucher_data.reward_type);
    // await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await product_voucher_data.discount_amount+'%'); #https://hypefast-it.atlassian.net/browse/SAAS-1003
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await product_voucher_data.discount_amount);
    await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText(await product_voucher_data.maximum_discount_price);
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await product_voucher_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await product_voucher_data.usage_quantity);
    // Assert product list
    await this.verifyProductListOnPreviewPage(first_product_data, second_product_data);
    // Click lanjutkan button
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateProductVoucherWithDisplayVoucherEarly(product_voucher_data, first_product_data, second_product_data) {
    // Assert header
    // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await product_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await product_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await product_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await product_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-855
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await product_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-855
    // await expect(this.page.locator(this.waktu_tampil_voucher_txt)).toHaveText(await product_voucher_data.promotion_display_voucher_early); #https://hypefast-it.atlassian.net/browse/SAAS-855
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await product_voucher_data.promotion_type);
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await product_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await product_voucher_data.voucher_type);
    // await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await product_voucher_data.reward_type); #https://hypefast-it.atlassian.net/browse/SAAS-997
    await expect(this.page.locator(this.nominal_reward_txt)).toHaveText(await product_voucher_data.nominal_reward);
    // await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await product_voucher_data.minimum_basket_price); #https://hypefast-it.atlassian.net/browse/SAAS-886
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await product_voucher_data.usage_quantity);
    // Assert product list
    await this.verifyProductListOnPreviewPage(first_product_data, second_product_data);
    // Click lanjutkan button
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateProductVoucherWithGeneralDisplayVoucherPage(product_voucher_data, first_product_data, second_product_data) {
    // Assert header
    // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await product_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await product_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await product_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await product_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-855
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await product_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-855
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await product_voucher_data.promotion_type);
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await product_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await product_voucher_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await product_voucher_data.reward_type);
    // await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await product_voucher_data.discount_amount+'%'); #https://hypefast-it.atlassian.net/browse/SAAS-1003
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await product_voucher_data.discount_amount);
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await product_voucher_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await product_voucher_data.usage_quantity);
    // Assert product list
    await this.verifyProductListOnPreviewPage(first_product_data, second_product_data);
    // Click lanjutkan button
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateProductVoucherWithPrivateDisplayVoucherPage(product_voucher_data, first_product_data, second_product_data) {
    // Assert header
    // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await product_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await product_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await product_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await product_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-855
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await product_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-855
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await product_voucher_data.promotion_type);
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await product_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await product_voucher_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await product_voucher_data.reward_type);
    // await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await product_voucher_data.discount_amount+'%'); #https://hypefast-it.atlassian.net/browse/SAAS-1003
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await product_voucher_data.discount_amount);
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await product_voucher_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await product_voucher_data.usage_quantity);
    // Assert product list
    await this.verifyProductListOnPreviewPage(first_product_data, second_product_data);
    // Click lanjutkan button
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyCreateProductVoucherWithSpesificChannelDislpayVoucherPage(product_voucher_data, first_product_data, second_product_data) {
    // Assert header
    await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau');
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await product_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await product_voucher_data.shop_voucher_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await product_voucher_data.voucher_code);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await product_voucher_data.start_time);
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await product_voucher_data.end_time);
    await expect(this.page.locator(this.waktu_tampil_voucher_txt)).toHaveText('-');
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await shop_voucher_data.promotion_type);
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await shop_voucher_data.displayVoucherSetting);
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_value_shopee_feed)).toHaveText(await shop_voucher_data.shopee_channel[0]);
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_value_shopee_live)).toHaveText(await shop_voucher_data.shopee_channel[1]);
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await shop_voucher_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await shop_voucher_data.reward_type);
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText(await shop_voucher_data.discount_amount+'%');
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await shop_voucher_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await shop_voucher_data.usage_quantity);
    // Assert product list
    await this.verifyProductListOnPreviewPage(first_product_data, second_product_data);
    // Click lanjutkan button
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyProductListOnPreviewPage(first_product_data, second_product_data) {
    // Assert first product list
    await this.page.fill(this.cari_nama_produk_field, await first_product_data.product_name)
    await expect(this.page.locator(this.product_list_nama_produk_txt+">> nth=0")).toHaveText(first_product_data.product_name);
    await expect(this.page.locator(this.product_list_harga_produk_txt+">> nth=0")).toHaveText(first_product_data.product_price);
    await expect(this.page.locator(this.product_list_jumlah_stok_txt+">> nth=0")).toHaveText(first_product_data.product_stock);
    await expect(this.page.locator(this.product_list_varian_txt+">> nth=0")).toHaveText(first_product_data.total_variant);
    // Assert second product list
    await this.page.waitForTimeout(3000);
    await this.page.fill(this.cari_nama_produk_field, await second_product_data.product_name)
    await expect(this.page.locator(this.product_list_nama_produk_txt+">> nth=0")).toHaveText(second_product_data.product_name);
    await expect(this.page.locator(this.product_list_harga_produk_txt+">> nth=0")).toHaveText(second_product_data.product_price);
    await expect(this.page.locator(this.product_list_jumlah_stok_txt+">> nth=0")).toHaveText(second_product_data.product_stock);
    await expect(this.page.locator(this.product_list_varian_txt+">> nth=0")).toHaveText(second_product_data.total_variant);
}

async clickSaveAsDraftButton() {
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

async verifyErrorDuplicateVoucherCode(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau');
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await shop_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await shop_voucher_data.promotion_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await shop_voucher_data.voucher_code);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await shop_voucher_data.start_time);
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await shop_voucher_data.end_time);
    await expect(this.page.locator(this.waktu_tampil_voucher_txt)).toHaveText('-');
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await shop_voucher_data.promotion_type);
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await shop_voucher_data.displayVoucherSetting);
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText(await shop_voucher_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await shop_voucher_data.reward_type);
    await expect(this.page.locator(this.nominal_reward_txt)).toHaveText(await shop_voucher_data.nominal_reward);
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await shop_voucher_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_button);
    // Error message or snackbar will be displayed
    await expect(this.page.locator(this.snackbar_voucher_code_telah_digunakan_error)).toBeVisible();
}

async duplicateVoucherCodeError() {
    // Error message or snackbar will be displayed
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.snackbar_voucher_code_telah_digunakan_error)).toBeVisible();
}

async draftDuplicateVoucherCodeError() {
    // Error message or snackbar will be displayed
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.snackbar_voucher_code_telah_digunakan_error)).toBeVisible();
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
    await expect(this.page.locator(this.snackbar_voucher_code_telah_digunakan_error)).toBeVisible();
}

async verifyCreateShopVoucherForEndedStatus(shop_voucher_data) {
    // Assert header
    // await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau'); #https://hypefast-it.atlassian.net/browse/SAAS-840
    // Assert rincian dasar
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toHaveText(await shop_voucher_data.marketplace_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await shop_voucher_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_txt)).toHaveText('[Toko Prefix Username] '+ await shop_voucher_data.voucher_code);
    // await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await shop_voucher_data.promotion_start_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    // await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await shop_voucher_data.promotion_end_time); #https://hypefast-it.atlassian.net/browse/SAAS-860
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText(await shop_voucher_data.promotion_type);
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText(await shop_voucher_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-842
    // Assert Pengaturan Reward
    // await expect(this.page.locator(this.tipe_reward_txt)).toHaveText(await shop_voucher_data.reward_type); #https://hypefast-it.atlassian.net/browse/SAAS-997
    // await expect(this.page.locator(this.nominal_reward_txt)).toHaveText('IDR'+ await shop_voucher_data.nominal_reward); #https://hypefast-it.atlassian.net/browse/SAAS-1095
    await expect(this.page.locator(this.nominal_reward_txt)).toHaveText(await shop_voucher_data.nominal_reward);
    // await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText('IDR'+ await shop_voucher_data.minimum_basket_price); #https://hypefast-it.atlassian.net/browse/SAAS-1095
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText(await shop_voucher_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText(await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_button);
    await this.page.click(this.popup_kembali_ke_daftar_promosi_button);
}

}

module.exports = {VoucherPreviewPage};
