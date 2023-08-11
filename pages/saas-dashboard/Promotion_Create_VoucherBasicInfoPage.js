const { expect } = require("@playwright/test");

class VoucherBasicInfoPage {

constructor(page) {
    this.page = page;
    //locators
    this.header_buat_voucher_toko_baru_txt = '[data-testid="create-promotion__text__header"]';
    this.isi_informasi_promosi_txt_link = '[data-testid="create-promotion__text__promotion-progress__step-1"]';
    this.tambahkan_produk_progress_txt = '[data-testid="create-promotion__text__promotion-progress__step-2"]';
    this.pratinjau_progress_txt = '[data-testid="create-promotion__text__promotion-progress__step-3"]';
    // Dropdown list toko online
    this.toko_online_label = '[data-testid="create-voucher-basic-info__text__primary-online-shop-label"]';
    this.toko_online_dropdown = '[data-testid="create-voucher-basic-info__dropdown__online-shop"]';
    this.shopee_dropdownlist = '[data-testid="create-voucher-basic-info__dropdown-list__shopee"]';
    this.tokopedia_dropdownlist = '[data-testid="create-voucher-basic-info__dropdown-list__tokopedia"]';
    //locator
    this.nama_voucher_field = '[data-testid="create-voucher-basic-info__field__voucher-name"]';
    this.kode_voucher_field = '[data-testid="create-voucher-basic-info__field__voucher-code"]';
    this.waktu_mulai_datepicker = '[data-testid="create-voucher-basic-info__datepicker__start-time"]';
    this.waktu_berakhir_datepicker = '[data-testid="create-voucher-basic-info__datepicker__end-time"]';
    this.tampilkan_voucher_lebih_awal_radio_button = '[data-testid="create-voucher-basic-info__radio-button__display-voucher-early"]';
    this.tampilkan_voucher_lebih_awal_datepicker = '[data-testid="create-voucher-basic-info__datepicker__display-voucher-early"]';
    this.tipe_voucher_diskon = '[data-testid="create-voucher-basic-info__radio-button__discount"]';
    this.tipe_voucher_cashback_koin = '[data-testid="create-voucher-basic-info__radio-button__voucher-type-coins-cashback"]';
    this.tipe_voucher_cashback_koin_tooltip = '[data-testid="create-voucher-basic-info__radio-button__voucher-type-coins-cashback__tooltip"]';
    this.tipe_voucher_cashback_koin_tooltip_message = '[data-testid="create-voucher-basic-info__radio-button__voucher-type-coins-cashback__tooltip_message"]';
    // Dropdown list tipe diskon
    this.tipe_reward_dropdown = '[data-testid="create-voucher-basic-info__radio-button__reward-type"]';
    this.tipe_reward_dropdown_text = '[data-testid="create-voucher-basic-info__radio-button__reward-type"]>button>span';
    this.persentase_dropdown_list = '[data-testid="create-voucher-basic-info__dropdown-list__percentage"]';
    this.jumlah_pasti_dropdown_list = '[data-testid="create-voucher-basic-info__dropdown-list__fix-amount"]';
    this.nominal_reward_field = '[data-testid="create-voucher-basic-info__field__nominal-reward"]';
    this.persentase_diskon_field = '[data-testid="create-voucher-basic-info__field__discount-percentage"]';
    this.atur_diskon_maksimum_radio_btn = '[data-testid="create-voucher-basic-info__radio-button__set-maximum-discount-amount"]';
    this.tanpa_batas_radio_btn = '[data-testid="create-voucher-basic-info__radio-button__no-limit"]';
    this.jumlah_diskon_maksimum_field = '[data-testid="create-voucher-basic-info__field__maximum-discount-amount"]';
    this.minimum_pembelian_field = '[data-testid="create-voucher-basic-info__field__minimum-basket-price"]';
    this.maksimal_pemakaian_voucher_field = '[data-testid="create-voucher-basic-info__field__usage-quantity"]';
    this.lanjutkan_btn = '[data-testid="create-promotion__button__continue"]';
    this.keluar_dan_simpan_sebagai_draft_btn = '[data-testid="create-promotion__button__save-as-draft"]';
    this.popup_draft_confirmation_lihat_daftar_promosi_button = '[data-testid="create-promotion-draft-confirmation__button__see-list-promotion"]'
    // Error field
    this.toko_online_field_error = '[data-testid="create-voucher-basic-info__dropdown__online-shop__error"]';
    this.nama_voucher_field_error = '[data-testid="create-voucher-basic-info__field__voucher-name__error"]';
    this.kode_voucher_field_error = '[data-testid="create-voucher-basic-info__field__voucher-code__error"]';
    this.waktu_mulai_datepicker_error = '[data-testid="create-voucher-basic-info__datepicker__start-time__error"]';
    this.waktu_berakhir_datepicker_error = '[data-testid="create-voucher-basic-info__datepicker__end-time__error"]';
    this.persentase_diskon_field_error = '[data-testid="create-voucher-basic-info__field__discount-percentage__error"]';
    this.minimum_pembelian_field_error = '[data-testid="create-voucher-basic-info__field__minimum-basket-price__error"]';
    this.maksimal_pemakaian_voucher_field_error = '[data-testid="create-voucher-basic-info__field__usage-quantity__error"]';
    this.tampilkan_voucher_lebih_awal_datepicker_error = '[data-testid="create-voucher-basic-info__datepicker__display-voucher-early__error"]';
    this.jumlah_diskon_maksimum_field_error = '[data-testid="create-voucher-basic-info__field__maximum-discount-amount__error"]';
    this.snackbar_error = '[data-testid="create-voucher-basic-info__snackbar__error"]';
    this.pengaturan_tampilan_voucher_umum_radio_btn = '[data-testid="create-voucher-basic-info__radio-button__general-display-voucher"]';
    this.pengaturan_tampilan_voucher_umum_icon= '[data-testid="create-voucher-basic-info__radio-button__general-display-voucher__tooltip"]';
    this.pengaturan_tampilan_voucher_umum_icon_description= '[data-testid="create-voucher-basic-info__radio-button__general-display-voucher__tooltip__message"]';
    this.pengaturan_tampilan_voucher_privat_radio_btn = '[data-testid="create-voucher-basic-info__radio-button__private-display-voucher"]';
    this.pengaturan_tampilan_voucher_privat_icon= '[data-testid="create-voucher-basic-info__radio-button__private-display-voucher__tooltip"]';
    this.pengaturan_tampilan_voucher_privat_icon_description= '[data-testid="create-voucher-basic-info__radio-button__private-display-voucher__tooltip__message"]';
    this.pengaturan_tampilan_voucher_channel_spesifik_radio_btn = '[data-testid="create-voucher-basic-info__radio-button__spesific-channel-display-voucher"]';
    this.channel_spesifik_shopee_live_checkbox = '[data-testid="create-voucher-basic-info__checkbox__shopee-live"]';
    this.pengaturan_tampilan_voucher_spesifik_channel_shopee_live_icon = '[data-testid="create-voucher-basic-info__checkbox__shopee-live__tooltip"]';
    this.pengaturan_tampilan_voucher_spesifik_channel_shopee_live_description= '[data-testid="create-voucher-basic-info__checkbox__shopee-live__tooltip__message"]';
    this.channel_spesifik_shopee_feed_checkbox = '[data-testid="create-voucher-basic-info__checkbox__shopee-feed"]';
    this.pengaturan_tampilan_voucher_spesifik_channel_shopee_feed_icon = '[data-testid="create-voucher-basic-info__checkbox__shopee-feed__tooltip"]';
    this.pengaturan_tampilan_voucher_spesifik_channel_shopee_feed_description= '[data-testid="create-voucher-basic-info__checkbox__shopee-feed__tooltip__message"]';
    this.tipe_voucher_cashback_koin_radio_btn = '[data-testid="create-voucher-basic-info__radio-button__voucher-type-coins-cashback"]';
    this.tipe_voucher_cashback_koin_icon = '[data-testid="create-voucher-basic-info__radio-button__voucher-type-coins-cashback__tooltip"]';
    this.tipe_voucher_cashback_koin_icon_description = '[data-testid="create-voucher-basic-info__radio-button__voucher-type-coins-cashback__tooltip__message"]';
    this.lihat_pengaturan_khusus_toggle = '[data-testid="create-voucher-basic-info__toggle__see-custom-setting"]'
    this.produk_dalam_promosi_deskripsi = '[data-testid="create-voucher-basic-info__text__product-in-promotion"]'
    this.prefix_code_text = '[data-testid="create-voucher-basic-info__text__prefix-code"]'
}

async createShopVoucherAndSavetoDraftStatus(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(14, 1));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(15, 1));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    shop_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    shop_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.persentase_diskon_field, await shop_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await shop_voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await shop_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await shop_voucher_data.usage_quantity);
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async createProductVoucherAndSavetoDraftStatus(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(14, 1));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(15, 1));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    product_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    product_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.persentase_diskon_field, await product_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await product_voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await product_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await product_voucher_data.usage_quantity);
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async createShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(1, 1));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(2, 1));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    shop_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    shop_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Turn on display voucher early time and turn off 
    await this.turnOnDisplayVoucherEarlyAndTurnOff();
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.persentase_diskon_field, await shop_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await shop_voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await shop_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createShopVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(1, '10:59'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(2, '11:30'));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    shop_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    shop_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.fill(this.persentase_diskon_field, await shop_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.tanpa_batas_radio_btn);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await shop_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createShopVoucherWithDiscountbyFixAmount(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(1, 1));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(2, 1));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    shop_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    shop_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as jumlah pasti
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.jumlah_pasti_dropdown_list);
    await this.page.fill(this.nominal_reward_field, await shop_voucher_data.nominal_reward);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await shop_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(1, 60));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(2, 60));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    shop_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    shop_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_cashback_koin_radio_btn);
    await this.page.fill(this.persentase_diskon_field, await shop_voucher_data.discount_amount);
    // Choose set amount and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await shop_voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await shop_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createShopVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(1, 60));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(2, 60));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    shop_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    shop_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_cashback_koin_radio_btn);
    await this.page.fill(this.persentase_diskon_field, await shop_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.tanpa_batas_radio_btn);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await shop_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createShopVoucherWithDisplayVoucherEarly(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(2, 45));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(3, 60));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    shop_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    shop_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Choose display voucher early time
    await this.page.click(this.tampilkan_voucher_lebih_awal_radio_button);
    await this.page.fill(this.tampilkan_voucher_lebih_awal_datepicker, await this.setDateAndTimeNew(1, 60));
    // Get display voucher early time
    const promotion_display_voucher_early = await this.page.inputValue(this.tampilkan_voucher_lebih_awal_datepicker);
    shop_voucher_data.promotion_display_voucher_early = await this.convertFormatDateForPreviewPage(promotion_display_voucher_early);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as jumlah pasti
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.jumlah_pasti_dropdown_list);
    await this.page.fill(this.nominal_reward_field, await shop_voucher_data.nominal_reward);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await shop_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createShopWithGeneralDisplayVoucherPage(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(1, 60));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(2, 60));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    shop_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    shop_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.persentase_diskon_field, await shop_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await shop_voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    await this.page.waitForTimeout(1000);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await shop_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createShopVoucherWithPrivateDisplayVoucherPage(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_privat_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(1, 60));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(2, 60));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    shop_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    shop_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.persentase_diskon_field, await shop_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await shop_voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    await this.page.waitForTimeout(1000);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await shop_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createShopVoucherWithSpesificChannelDislpayVoucherPage(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_channel_spesifik_radio_btn);
    await this.page.click(this.channel_spesifik_shopee_live_checkbox);
    await this.page.click(this.channel_spesifik_shopee_feed_checkbox);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(3, '12:00'));
    // Get period time value
    await this.page.waitForTimeout(1000);
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time)
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time)
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.fill(this.persentase_diskon_field, await shop_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.tanpa_batas_radio_btn);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await shop_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(1, 60));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(2, 60));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    product_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    product_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Turn on display voucher early time and turn off 
    await this.turnOnDisplayVoucherEarlyAndTurnOff();
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.persentase_diskon_field, await product_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await product_voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await product_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await product_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(1, '10:45'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(2, '10:45'));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    product_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    product_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.persentase_diskon_field, await product_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.tanpa_batas_radio_btn);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await product_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await product_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createProductVoucherWithDiscountbyFixAmount(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(1, 60));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(2, 60));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    product_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    product_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as jumlah pasti
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.jumlah_pasti_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.nominal_reward_field, await product_voucher_data.nominal_reward);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await product_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await product_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(1, 60));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(2, 60));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    product_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    product_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_cashback_koin);
    await this.page.fill(this.persentase_diskon_field, await product_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await product_voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await product_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await product_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createProductVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(1, 60));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(2, 60));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    product_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    product_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_cashback_koin);
    await this.page.fill(this.persentase_diskon_field, await product_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.tanpa_batas_radio_btn);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await product_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await product_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createProductVoucherWithDisplayVoucherEarly(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(2, 45));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(3, 60));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    product_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    product_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Choose display voucher early time
    await this.page.click(this.tampilkan_voucher_lebih_awal_radio_button);
    await this.page.fill(this.tampilkan_voucher_lebih_awal_datepicker, await this.setDateAndTimeNew(1, 60));
    // Get display voucher early time
    const promotion_display_voucher_early = await this.page.inputValue(this.tampilkan_voucher_lebih_awal_datepicker);
    product_voucher_data.promotion_display_voucher_early = await this.convertFormatDateForPreviewPage(promotion_display_voucher_early);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as jumlah pasti
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.jumlah_pasti_dropdown_list);
    await this.page.fill(this.nominal_reward_field, await product_voucher_data.nominal_reward);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await product_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await product_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createProductVoucherWithGeneralDisplayVoucherPage(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(2, 45));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(3, 60));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    product_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    product_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.persentase_diskon_field, await product_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.tanpa_batas_radio_btn);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await product_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await product_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createProductVoucherWithPrivateDisplayVoucherPage(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_privat_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(2, 45));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(3, 60));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    product_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    product_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.persentase_diskon_field, await product_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.tanpa_batas_radio_btn);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await product_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await product_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createProductVoucherWithSpesificChannelDislpayVoucherPage(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_channel_spesifik_radio_btn);
    await this.page.click(this.channel_spesifik_shopee_live_checkbox);
    await this.page.click(this.channel_spesifik_shopee_feed_checkbox);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(3, '12:00'));
    // Get period time value
    await this.page.waitForTimeout(1000);
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.persentase_diskon_field, await product_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.tanpa_batas_radio_btn);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await product_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await product_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async validateErrorCreateVoucherOnBasicInfoPage() {
    // Online shop empty validation
    await this.page.fill(this.nama_voucher_field, 'test');
    await this.page.fill(this.nama_voucher_field, '');
    await expect(this.page.locator(this.nama_voucher_field_error)).toContainText('Wajib diisi.');
    // Voucher code empty validation
    await this.page.fill(this.kode_voucher_field, 'test');
    await this.page.fill(this.kode_voucher_field, '');
    await expect(this.page.locator(this.kode_voucher_field_error)).toContainText('Wajib diisi.');
    // Discount percentage empty validation
    await this.page.fill(this.persentase_diskon_field, '20');
    await this.page.fill(this.persentase_diskon_field, '');
    await expect(this.page.locator(this.persentase_diskon_field_error)).toContainText('Wajib diisi.');
    // Total maximum discount empty validation
    await this.page.fill(this.jumlah_diskon_maksimum_field, '20000');
    await this.page.fill(this.jumlah_diskon_maksimum_field, '');
    // await expect(this.page.locator(this.jumlah_diskon_maksimum_field_error)).toContainText('Wajib diisi.'); #https://hypefast-it.atlassian.net/browse/SAAS-561
    // Turn on toggle lihat pengaturan khusus
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Change default value to empty
    // Minimum basket empty validation
    await this.page.fill(this.minimum_pembelian_field, '');
    await expect(this.page.locator(this.minimum_pembelian_field_error)).toContainText('Wajib diisi angka.');
    await this.page.fill(this.minimum_pembelian_field, '1000.0');
    await expect(this.page.locator(this.minimum_pembelian_field_error)).not.toBeVisible();
    await this.page.fill(this.minimum_pembelian_field, '1000');
    await expect(this.page.locator(this.minimum_pembelian_field_error)).not.toBeVisible();
    // Usage quantity empty validation
    await this.page.fill(this.maksimal_pemakaian_voucher_field, '');
    await expect(this.page.locator(this.maksimal_pemakaian_voucher_field_error)).toContainText('Wajib diisi angka.');
    await this.page.fill(this.maksimal_pemakaian_voucher_field, '10.0');
    await expect(this.page.locator(this.maksimal_pemakaian_voucher_field_error)).not.toBeVisible();
    await this.page.fill(this.maksimal_pemakaian_voucher_field, '100');
    await expect(this.page.locator(this.maksimal_pemakaian_voucher_field_error)).not.toBeVisible();
    // Validate input minimum value discount percentage
    await this.page.fill(this.persentase_diskon_field, '0');
    await expect(this.page.locator(this.persentase_diskon_field_error)).toHaveText('Harap isi antara 1-99%.');
    await this.page.fill(this.persentase_diskon_field, '100');
    await expect(this.page.locator(this.persentase_diskon_field_error)).toHaveText('Harap isi antara 1-99%.');
    // Validate input minimum value usage quantity
    await this.page.fill(this.maksimal_pemakaian_voucher_field, '0');
    await expect(this.page.locator(this.maksimal_pemakaian_voucher_field_error)).toContainText('Masukkan diantara 1 dan 200000.');
    await this.page.fill(this.maksimal_pemakaian_voucher_field, '2000001');
    await expect(this.page.locator(this.maksimal_pemakaian_voucher_field_error)).toContainText('Masukkan diantara 1 dan 200000.');
}

async verifyDatePickerValidation() {
    await expect(this.page.locator(this.waktu_berakhir_datepicker)).toBeDisabled();
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(1, 1));
    await expect(this.page.locator(this.waktu_berakhir_datepicker)).toBeEnabled();
    await expect(this.page.locator(this.waktu_berakhir_datepicker_error)).toContainText('Wajib diisi.');
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(2, 1));
    // Clear startdate value
    await this.page.fill(this.waktu_mulai_datepicker, '');
    await expect(this.page.locator(this.waktu_mulai_datepicker_error)).toContainText('Wajib diisi.');
}

async verifyCreateProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Assert rincian dasar
    // Assert online shop
    await this.page.waitForTimeout(3000);
    const get_voucher_online_shop = await this.page.inputValue(this.toko_online_dropdown);
    expect(get_voucher_online_shop).toBe('Shopee');
    // Assert voucher name
    const get_voucher_name = await this.page.inputValue(this.nama_voucher_field);
    expect(get_voucher_name).toBe(await product_voucher_data.product_voucher_name);
    // Assert voucher code
    const get_voucher_code = await this.page.inputValue(this.kode_voucher_field);
    expect(get_voucher_code).toBe(await product_voucher_data.voucher_code);
    // Assert voucher display setting
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_umum_radio_btn)).toHaveAttribute('checked', checked);
    // Assert pengaturan reward
    await expect(this.page.locator(this.tipe_voucher_diskon)).toHaveAttribute('checked', checked);
    // Assert Reward type
    const get_reward_type = await this.page.inputValue(this.tipe_reward_dropdown);
    expect(get_reward_type).toBe('Persentase');
    // Assert discount percentage amount
    const get_discount_percentage_amount = await this.page.inputValue(this.persentase_diskon_field);
    expect(get_discount_percentage_amount).toBe('15');
    // Assert maksimum discount price no limit
    await expect(this.page.locator(this.tanpa_batas_radio_btn)).toHaveAttribute('checked', checked);
    // Assert minimum basket price
    const get_minimum_basket_price = await this.page.inputValue(this.minimum_pembelian_field);
    expect(get_minimum_basket_price).toBe('50000');
    // Assert usage quantity
    const get_usage_quantity = await this.page.inputValue(this.maksimal_pemakaian_voucher_field);
    expect(get_usage_quantity).toBe('5');
}

async verifyMaximumLengthvoucherCode() {
    // Input value maximum length voucher code
    await this.page.fill(this.kode_voucher_field, 'ABCDEF')
    // Assert value maximum length voucher code
    await expect(this.page.locator(this.kode_voucher_field)).toHaveValue("ABCDE");
}

async verifyInputSpecialCharacterAndAlphabetvoucherCode() {
    // Input special character and letter voucher code
    await this.page.fill(this.persentase_diskon_field, '2$#A0')
    // Assert value maximum length voucher code
    await expect(this.page.locator(this.persentase_diskon_field)).toHaveValue("20");
}

async verifyMaxAndMinLengthNumberDiscountPercentageField() {
    // Input minimum value on percentage discount field
    // https://hypefast-it.atlassian.net/browse/SAAS-583
    await this.page.fill(this.persentase_diskon_field, '0')
    await expect(this.page.locator(this.persentase_diskon_field_error)).toContainText('Harap isi antara 1-99%.');
    // Input maximum value on percentage discount field
    await this.page.fill(this.persentase_diskon_field, '100')
    await expect(this.page.locator(this.minimum_pembelian_field_error)).toContainText('Harap isi antara 1-99%.');
}

async verifyInputAlphabetAndSpecialCharacterMaximumDiscountField() {
    // Input special character and letter maximum discount
    // https://hypefast-it.atlassian.net/browse/SAAS-579
    await this.page.fill(this.jumlah_diskon_maksimum_field, '2$#A0')
    // Assert value maximum length voucher code
    await expect(this.page.locator(this.jumlah_diskon_maksimum_field)).toHaveValue("20");
}

async verifyInputMinimumBasketPriceLessThanFixAmountField() {
    // Select fix amount discount type
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.jumlah_pasti_dropdown_list);
    await this.page.fill(this.nominal_reward_field, '10000');
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // get default and verify default minimum basket price value
    await expect(this.page.locator(this.minimum_pembelian_field)).toHaveValue("10001");
    // Turn off see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // get default and verify default minimum basket price value
    await expect(this.page.locator(this.minimum_pembelian_field)).toHaveValue("10001");
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, '5000');
    await expect(this.page.locator(this.minimum_pembelian_field_error)).toContainText('Harus lebih dari nominal diskon.');
}

async verifyInputMinumumOfMaximumDiscountPrice() {
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.jumlah_diskon_maksimum_field, '0');
    await expect(this.page.locator(this.jumlah_diskon_maksimum_field_error)).toContainText('Wajib diisi.')
}

async verifyInputMaximumOfMaximumDiscountPriceMoreThanMaximumDiscountPrice() {
    // Validate discount by percentage and input Minimum Pembelian > Maksimum Diskon
    // https://hypefast-it.atlassian.net/browse/SAAS-562
    await this.page.fill(this.persentase_diskon_field, '20');
    await this.page.fill(this.jumlah_diskon_maksimum_field, '10000');
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // get default and verify default minimum basket price value
    await expect(this.page.locator(this.minimum_pembelian_field)).toHaveValue("10001");
    // Input value for negative case
    await this.page.fill(this.minimum_pembelian_field, '130000');
    await expect(this.page.locator(this.minimum_pembelian_field_error)).toContainText('Pengguna tidak dapat menggunakan diskon sepenuhnya, mohon atur seperti langkah berikut:Kurangi min. pembelian menjadi Rp 50.000Kurangi persentase diskon menjadi 7%Tingkatkan maks. diskon menjadi Rp 26.000');
}

async verifyInputMaximumLengthVoucherName() {
    // Input 99 length voucher name
    await this.page.fill(this.nama_voucher_field, 'Create promotion create promotion create promotion create promotion create promotion create 123456789');
    await expect(this.page.locator(this.nama_voucher_field_error)).toContainText('Maks. 40 karakter.');
}

async verifySaveAsDraftButtonDisableWhenOnlineShopAndVoucherNameIsEmpty() {
    await expect(this.page.locator(this.keluar_dan_simpan_sebagai_draft_btn)).toBeDisabled();
}

async verifyTooltipOnSettingDisplayVoucher() {
    // Verify general setting display voucher tooltip
    await this.page.click(this.pengaturan_tampilan_voucher_umum_icon);
    expect(this.page.locator(this.pengaturan_tampilan_voucher_umum_icon_description)).toContainText('Voucher ditampilkan untuk semua pengunjung tokomu.');
    // Verify private setting display voucher tooltip
    await this.page.click(this.pengaturan_tampilan_voucher_privat_icon);
    expect(this.page.locator(this.pengaturan_tampilan_voucher_privat_icon_description)).toContainText('Voucher tidak ditampilkan di toko, hanya dibagikan melalui kode voucher.');
    // Verify coins cashback tooltip
    await this.page.click(this.tipe_voucher_cashback_koin_icon);
    expect(this.page.locator(this.tipe_voucher_cashback_koin_icon_description)).toContainText('Pembeli yang menggunakan voucher Koin Cashback akan mendapatkan Koin Shopee. Biaya koin akan ditanggung oleh Penjual.');
}

async verifyPrefixCode() {
    await expect(this.page.locator(this.prefix_code_text)).toBeVisible();
}

async createShopVoucherForEndedStatus(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(0, 30));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(3, 40));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    shop_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    shop_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as jumlah pasti
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.jumlah_pasti_dropdown_list);
    await this.page.fill(this.nominal_reward_field, await shop_voucher_data.nominal_reward);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await shop_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await shop_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createDraftShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(1, '10:45'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(2, '10:50'));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    shop_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    shop_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.persentase_diskon_field, await shop_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await shop_voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await shop_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await shop_voucher_data.usage_quantity);
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async fillHalfMandatoryFieldAndSaveAsDraftShopVoucher(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(1, '10:45'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(2, '10:50'));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    shop_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    shop_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Click save as draft button
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async createDraftVoucherDuplicateVoucherCode(voucher_data) {
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(1, '10:45'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(2, '10:50'));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as jumlah pasti
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.jumlah_pasti_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.nominal_reward_field, await voucher_data.nominal_reward);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await voucher_data.usage_quantity);
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async createDraftShopVoucherWithDiscountbyFixAmount(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(1, '10:45'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(2, '10:50'));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    shop_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    shop_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as jumlah pasti
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.jumlah_pasti_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.nominal_reward_field, await shop_voucher_data.nominal_reward);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await shop_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await shop_voucher_data.usage_quantity);
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async createDraftShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(1, '10:45'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(2, '10:50'));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    shop_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    shop_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_cashback_koin_radio_btn);
    await this.page.fill(this.persentase_diskon_field, await shop_voucher_data.discount_amount);
    // Choose set amount and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await shop_voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await shop_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await shop_voucher_data.usage_quantity);
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async createVoucherDraftByFillingInHalfTheRequiredData(voucher_data) {
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_voucher_field, await voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await voucher_data.voucher_code);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(1, '10:45'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(2, '10:50'));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async createDraftVoucherForVerifyErrrorBackdate(shop_voucher_data) {
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    // await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(0, 5));
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(0, 7));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(0, 100));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    shop_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    shop_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    shop_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    shop_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_cashback_koin);
    await this.page.fill(this.persentase_diskon_field, await shop_voucher_data.discount_amount);
    // Choose set amount and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await shop_voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await shop_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await shop_voucher_data.usage_quantity);
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async createDraftProductVoucherWithDiscountbyFixAmount(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(1, '10:45'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(2, '10:50'));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    product_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    product_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as jumlah pasti
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.jumlah_pasti_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.nominal_reward_field, await product_voucher_data.nominal_reward);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await product_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await product_voucher_data.usage_quantity);
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async createProductVoucherDraftWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(1, '10:45'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(2, '10:50'));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    product_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    product_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.persentase_diskon_field, await product_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await product_voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await product_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await product_voucher_data.usage_quantity);
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async verifyFillHalfMandatoryFieldAndFillAllMandatoryFieldProductVoucher(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(1, '10:45'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(2, '10:50'));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    product_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    product_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Click save as draft button
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async createDraftWithEmptyPeriodTimeThenSaveAsDraft(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // Click save as draft button
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async createDraftProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(1, '10:45'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(2, '10:50'));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    product_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    product_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_cashback_koin);
    await this.page.fill(this.persentase_diskon_field, await product_voucher_data.discount_amount);
    // Choose set amount and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await product_voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await product_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await product_voucher_data.usage_quantity);
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async createDraftProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPriceAndClickLanjutkan(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(1, '10:45'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(2, '10:50'));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    product_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    product_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_cashback_koin);
    await this.page.fill(this.persentase_diskon_field, await product_voucher_data.discount_amount);
    // Choose set amount and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await product_voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await product_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await product_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async createDraftProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Produk Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, await product_voucher_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await product_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(1, '10:45'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(2, '10:50'));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    product_voucher_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    product_voucher_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    product_voucher_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    product_voucher_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.persentase_diskon_field, await product_voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await product_voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await product_voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await product_voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async verifyDataCreateDraftVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(voucher_data) {
    // Assert online shop
    await this.page.waitForTimeout(3000);
    await this.page.click(this.toko_online_dropdown);
    expect(this.shopee_dropdownlist).toBeTruthy();
    await this.page.click(this.toko_online_dropdown);
    // Assert voucher name
    const get_voucher_name_value = await this.page.inputValue(this.nama_voucher_field);
    expect(get_voucher_name_value).toBe(await voucher_data.promotion_name);
    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.kode_voucher_field);
    expect(get_voucher_code_value).toBe(await voucher_data.voucher_code);
    // Assert display general voucher setting is active
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_umum_radio_btn)).toBeChecked();
    // Assert start and end date
    let default_start_date = await this.setDateAndTime(1, '10:45');
    let default_end_date = await this.setDateAndTime(2, '10:50');
    const get_start_time_value = await this.page.inputValue(this.waktu_mulai_datepicker);
    const get_end_time_value = await this.page.inputValue(this.waktu_berakhir_datepicker);
    expect(get_start_time_value).toBe(default_start_date);
    expect(get_end_time_value).toBe(default_end_date);
    // Assert voucher type
    await expect(this.page.locator(this.tipe_voucher_diskon)).toBeChecked();
    // Assert reward type
    await expect(this.page.locator(this.tipe_reward_dropdown_text+">>nth=0")).toHaveText(await voucher_data.reward_type);
    // Assert discount percentage
    const get_discount_percentage_value = await this.page.inputValue(this.persentase_diskon_field);
    expect(get_discount_percentage_value).toBe(await voucher_data.discount_amount);
    // Assert maximal total discount va
    const get_total_maximum_discount_value = await this.page.inputValue(this.jumlah_diskon_maksimum_field);
    expect(get_total_maximum_discount_value).toBe(await voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Assert minumum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_pembelian_field);
    expect(get_minimum_basket_price_value).toBe(await voucher_data.minimum_basket_price);
    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.maksimal_pemakaian_voucher_field);
    expect(get_usage_quantity_value).toBe(await voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async verifyFillHalfMandatoryFieldAndFillAllMandatoryField(voucher_data) {
    // Assert online shop
    await this.page.waitForTimeout(3000);
    await this.page.click(this.toko_online_dropdown);
    expect(this.shopee_dropdownlist).toBeTruthy();
    await this.page.click(this.toko_online_dropdown);
    // Assert voucher name
    const get_voucher_name_value = await this.page.inputValue(this.nama_voucher_field);
    expect(get_voucher_name_value).toBe(await voucher_data.promotion_name);
    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.kode_voucher_field);
    expect(get_voucher_code_value).toBe(await voucher_data.voucher_code);
    // Assert display general voucher setting is active
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_umum_radio_btn)).toBeChecked();
    // Assert start and end date
    let default_start_date = await this.setDateAndTime(1, '10:45');
    let default_end_date = await this.setDateAndTime(2, '10:50');
    const get_start_time_value = await this.page.inputValue(this.waktu_mulai_datepicker);
    const get_end_time_value = await this.page.inputValue(this.waktu_berakhir_datepicker);
    expect(get_start_time_value).toBe(default_start_date);
    expect(get_end_time_value).toBe(default_end_date);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.persentase_diskon_field, await voucher_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await voucher_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async verifyCreateDraftWithEmptyPeriodTimeThenSaveAsDraft(voucher_data) {
    // Assert online shop
    await this.page.waitForTimeout(3000);
    await this.page.click(this.toko_online_dropdown);
    expect(this.shopee_dropdownlist).toBeTruthy();
    await this.page.click(this.toko_online_dropdown);
    // Assert voucher name
    const get_voucher_name_value = await this.page.inputValue(this.nama_voucher_field);
    expect(get_voucher_name_value).toBe(await voucher_data.promotion_name);
    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.kode_voucher_field);
    expect(get_voucher_code_value).toBe(await voucher_data.voucher_code);
    // Assert display general voucher setting is active
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_umum_radio_btn)).toBeChecked();
    // Click save as draft button
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async verifyDataCreateDraftVoucherWithDiscountbyFixAmount(voucher_data) {
    // Assert online shop
    await this.page.waitForTimeout(3000);
    await this.page.click(this.toko_online_dropdown);
    expect(this.shopee_dropdownlist).toBeTruthy();
    await this.page.click(this.toko_online_dropdown);
    // Assert voucher name
    const get_voucher_name_value = await this.page.inputValue(this.nama_voucher_field);
    expect(get_voucher_name_value).toBe(await voucher_data.promotion_name);
    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.kode_voucher_field);
    expect(get_voucher_code_value).toBe(await voucher_data.voucher_code);
    // Assert display general voucher setting is active
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_umum_radio_btn)).toBeChecked();
    // Assert start and end date
    let default_start_date = await this.setDateAndTime(1, '10:45');
    let default_end_date = await this.setDateAndTime(2, '10:50');
    const get_start_time_value = await this.page.inputValue(this.waktu_mulai_datepicker);
    const get_end_time_value = await this.page.inputValue(this.waktu_berakhir_datepicker);
    expect(get_start_time_value).toBe(default_start_date);
    expect(get_end_time_value).toBe(default_end_date);
    // Assert voucher type
    await expect(this.page.locator(this.tipe_voucher_diskon)).toBeChecked();
    // Assert reward type
    await expect(this.page.locator(this.tipe_reward_dropdown_text+">>nth=0")).toHaveText(await voucher_data.reward_type);
    // Assert nominal reward
    const get_nominal_reward_value = await this.page.inputValue(this.nominal_reward_field);
    expect(get_nominal_reward_value).toBe(voucher_data.nominal_reward);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Assert minumum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_pembelian_field);
    expect(get_minimum_basket_price_value).toBe(voucher_data.minimum_basket_price);
    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.maksimal_pemakaian_voucher_field);
    expect(get_usage_quantity_value).toBe(voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async verifyDataCreateDraftVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(voucher_data) {
    // Assert online shop
    await this.page.waitForTimeout(3000);
    await this.page.click(this.toko_online_dropdown);
    expect(this.shopee_dropdownlist).toBeTruthy();
    await this.page.click(this.toko_online_dropdown);
    // Assert voucher name
    const get_voucher_name_value = await this.page.inputValue(this.nama_voucher_field);
    expect(get_voucher_name_value).toBe(await voucher_data.promotion_name);
    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.kode_voucher_field);
    expect(get_voucher_code_value).toBe(await voucher_data.voucher_code);
    // Assert display general voucher setting is active
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_umum_radio_btn)).toBeChecked();
    // Assert start and end date
    let default_start_date = await this.setDateAndTime(1, '10:45');
    let default_end_date = await this.setDateAndTime(2, '10:50');
    const get_start_time_value = await this.page.inputValue(this.waktu_mulai_datepicker);
    const get_end_time_value = await this.page.inputValue(this.waktu_berakhir_datepicker);
    expect(get_start_time_value).toBe(default_start_date);
    expect(get_end_time_value).toBe(default_end_date);
    // Assert voucher type
    await expect(this.page.locator(this.tipe_voucher_cashback_koin)).toBeChecked();
    // Assert reward type
    // Assert discount percentage
    const get_discount_percentage_value = await this.page.inputValue(this.persentase_diskon_field);
    expect(get_discount_percentage_value).toBe(voucher_data.discount_amount);
    // Assert maximal total discount va
    await expect(this.page.locator(this.atur_diskon_maksimum_radio_btn)).toBeChecked();
    const get_total_maximum_discount_value = await this.page.inputValue(this.jumlah_diskon_maksimum_field);
    expect(get_total_maximum_discount_value).toBe(voucher_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Assert minumum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_pembelian_field);
    expect(get_minimum_basket_price_value).toBe(voucher_data.minimum_basket_price);
    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.maksimal_pemakaian_voucher_field);
    expect(get_usage_quantity_value).toBe(voucher_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async verifyErrorCreateVoucherDraftByFillingInHalfTheRequiredData(voucher_data) {
    // Assert online shop
    await this.page.waitForTimeout(3000);
    await this.page.click(this.toko_online_dropdown);
    expect(this.shopee_dropdownlist).toBeTruthy();
    await this.page.click(this.toko_online_dropdown);
    // Assert voucher name
    const get_voucher_name_value = await this.page.inputValue(this.nama_voucher_field);
    expect(get_voucher_name_value).toBe(await voucher_data.promotion_name);
    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.kode_voucher_field);
    expect(get_voucher_code_value).toBe(await voucher_data.voucher_code);
    // Assert display general voucher setting is active
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_umum_radio_btn)).toBeChecked();
    // Assert start and end date
    let default_start_date = await this.setDateAndTime(1, '10:45');
    let default_end_date = await this.setDateAndTime(2, '10:50');
    const get_start_time_value = await this.page.inputValue(this.waktu_mulai_datepicker);
    const get_end_time_value = await this.page.inputValue(this.waktu_berakhir_datepicker);
    expect(get_start_time_value).toBe(default_start_date);
    expect(get_end_time_value).toBe(default_end_date);
    // Assert voucher type
    await expect(this.page.locator(this.tipe_voucher_diskon)).toBeChecked();
    // Assert reward type
    await expect(this.page.locator(this.tipe_reward_dropdown_text+">>nth=0")).toHaveText(await voucher_data.reward_type);
    // Assert discount percentage
    const get_discount_percentage_value = await this.page.inputValue(this.persentase_diskon_field);
    expect(get_discount_percentage_value).toBe('');
    // Assert maximal total discount va
    const get_total_maximum_discount_value = await this.page.inputValue(this.jumlah_diskon_maksimum_field);
    expect(get_total_maximum_discount_value).toBe('');
    await this.page.fill(this.jumlah_diskon_maksimum_field, '1000');
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Assert minumum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_pembelian_field);
    expect(get_minimum_basket_price_value).toBe('1001');
    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.maksimal_pemakaian_voucher_field);
    expect(get_usage_quantity_value).toBe('100');
    await expect(this.page.locator(this.lanjutkan_btn)).toBeDisabled();
}

async verifyBackdateErrorPeriodTime() {
    await expect(this.page.locator(this.waktu_mulai_datepicker_error)).toContainText('Tidak boleh kurang dari waktu sekarang.');
}

async verifyOnlineShopDropdownlistValue() {
    await this.page.click(this.toko_online_dropdown);
    await expect(this.page.locator(this.shopee_dropdownlist)).toBeEnabled();
    await expect(this.page.locator(this.tokopedia_dropdownlist)).toBeDisabled();
}

async verifyDefaultDisplaySettingWhenSetDisplayVoucherEarly(shop_voucher_data) {
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_voucher_field, await shop_voucher_data.shop_voucher_name);
    await this.page.fill(this.kode_voucher_field, await shop_voucher_data.voucher_code);
    // await this.page.click(this.pengaturan_tampilan_voucher_privat_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTime(3, '12:00'));
    // Get period time value
    await this.page.waitForTimeout(3000);
    shop_voucher_data.start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    shop_voucher_data.end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Choose display voucher early time
    await this.page.click(this.tampilkan_voucher_lebih_awal_radio_button);
    await this.page.fill(this.tampilkan_voucher_lebih_awal_datepicker, await this.setDateAndTime(1, '09:00'));
    // Verify default display setting is umum
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_umum_radio_btn).isChecked()).toBeTruthy();
}

async setDateAndTime(date, time='') {
    // set date
    const start_date = new Date();
    start_date.setDate(start_date.getDate() + date);
    const dd = String(start_date.getDate()).padStart(2, '0');
    const mm = String(start_date.getMonth() + 1).padStart(2, '0');
    const yyyy = start_date.getFullYear();
    const set_date = `${yyyy}-${mm}-${dd}`;
    // set time
    const set_time = time == "" ? "" : `T${time}`;
    // set date and time format
    const set_date_time = `${set_date}${set_time}`;
    return set_date_time
}

async setDateAndTimeNew(date, time='') {
    // set date
    const start_date = new Date();
    start_date.setDate(start_date.getDate() + date);
    const dd = String(start_date.getDate()).padStart(2, '0');
    const mm = String(start_date.getMonth() + 1).padStart(2, '0');
    const yyyy = start_date.getFullYear();
    const set_date = `${yyyy}-${mm}-${dd}`;
    // set time
    const set_time = time == "" ? "" : `T${await this.setTime(time)}`;
    // set date and time format
    const set_date_time = `${set_date}${set_time}`;
    return set_date_time
}

async convertFormatDateForPreviewPage(ori_date_and_time) {
    // Convert date
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sept", "Okt", "Nov", "Des"];
    const split_ori_date_and_time = ori_date_and_time.split("T");
    const date = split_ori_date_and_time[0];
    const split_date = date.split("-");
    const month_name = monthNames[(split_date[1]) - 1];
    var date_only = split_date[2];
    date_only = date_only[0] == '0' ? date_only[1] : date_only;
    const set_date = `${date_only} ${month_name} ${split_date[0]}`;
    // Convert time
    const ori_time = split_ori_date_and_time[1];
    const set_time = ori_time.replace(":", ".");
    // Combine convert date and time
    const set_date_time = `${set_date} - ${set_time}`;
    return set_date_time
}

async convertFormatDateForPromotionListPage(ori_date_and_time) {
    // Convert date
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sept", "Okt", "Nov", "Des"];
    const split_ori_date_and_time = ori_date_and_time.split("T");
    const ori_date = split_ori_date_and_time[0];
    const split_date = ori_date.split("-");
    const month_name = monthNames[(split_date[1]) - 1];
    let date
    if (split_date[2] < 10){
        date = split_date[2].replace('0','');
    } else {
        date = split_date[2];
    }
    const set_date = `${date} ${month_name} ${split_date[0]}`;
    return set_date
}

async setTime(minutes) {
    var currentTime = new Date();
    var Time = currentTime.setTime(currentTime.getTime() + (60000 * minutes));
    var date = new Date(Time);
    var get_hours = date.getHours();
    let hours
    if (get_hours < 10){
        hours = "0" + date.getHours();
    } else {
        hours = date.getHours();
    }
    var minutes = "0" + date.getMinutes();
    var seconds = "0" + date.getSeconds();
    var formattedTime = hours + ':' + minutes.substr(-2);
    return formattedTime
}

// - Duplicated Cases - //
async verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data) {
    // Turn on see custom setting toggle
    await this.page.click(this.lihat_pengaturan_khusus_toggle);
    // Get all data in basic info page
    const get_voucher_name = await this.page.inputValue(this.nama_voucher_field);
    const get_kode_voucher_value = await this.page.inputValue(this.kode_voucher_field);
    const get_start_date_value = await this.page.inputValue(this.waktu_mulai_datepicker);
    const get_end_date_value = await this.page.inputValue(this.waktu_berakhir_datepicker);
    const get_minimum_pembelian_value = await this.page.inputValue(this.minimum_pembelian_field);
    const get_maksimal_pemakaian_voucher_value = await this.page.inputValue(this.maksimal_pemakaian_voucher_field);
    // Assert prefilled value - basic info page
    // Assert prefilled online shop
    await this.page.click(this.toko_online_dropdown);
    expect(this.shopee_dropdownlist).toBeTruthy();
    await this.page.click(this.toko_online_dropdown);
    // Assert prefilled voucher name
    await expect(get_voucher_name).toBe(await promotion_data.promotion_name);
    // Assert prefilled voucher code
    await expect(get_kode_voucher_value).toBe('');
    // Assert prefilled value - display setting
    await this.checkDisplaySettingPrefilledValue(await promotion_data);
    // Assert prefilled value - datetime
    await expect(get_start_date_value).toBe('');
    await expect(get_end_date_value).toBe('');
    // Assert prefilled value - pengaturan reward
    await this.checkVoucherSettingBasedOnType(await promotion_data);
    // Assert prefilled value - minimum basket price
    await expect(get_minimum_pembelian_value).toBe(await promotion_data.minimum_basket_price);
    // Assert prefilled value - usage quantity
    await expect(get_maksimal_pemakaian_voucher_value).toBe(await promotion_data.usage_quantity);
}

async changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data) {
    // Assert header
    await this.page.fill(this.nama_voucher_field, await new_promotion_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await new_promotion_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(1, 1));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(2, 1));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    new_promotion_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    new_promotion_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    new_promotion_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    new_promotion_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as jumlah pasti
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.jumlah_pasti_dropdown_list);
    await this.page.fill(this.nominal_reward_field, await new_promotion_data.nominal_reward);
    // Turn on see custom setting toggle
    await this.turnOnToggleCustomSetting();
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await new_promotion_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await new_promotion_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async turnOnToggleCustomSetting() {
    for (let x = 0; x < 10; x++)  {
        await this.page.click(this.lihat_pengaturan_khusus_toggle);
        await this.page.waitForTimeout(1000);
        const minimum_purchase = await this.page.locator(this.minimum_pembelian_field).isVisible();
        if (minimum_purchase == true) { break; }
    }
}

async changeDuplicatedPrefilledVoucherBasicInfoValueDiscountPercentage(new_promotion_data) {
    // Input rincian dasar
    await this.page.fill(this.nama_voucher_field, await new_promotion_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await new_promotion_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(1, 1));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(2, 1));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    new_promotion_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    new_promotion_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    new_promotion_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    new_promotion_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.fill(this.persentase_diskon_field, await new_promotion_data.discount_amount);
    // Choose no limit and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await new_promotion_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.turnOnToggleCustomSetting();
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await new_promotion_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await new_promotion_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async changeDuplicatedPrefilledVoucherBasicInfoValueCoinCashbackPercentage(new_promotion_data) {
    await this.page.fill(this.nama_voucher_field, await new_promotion_data.promotion_name);
    await this.page.fill(this.kode_voucher_field, await new_promotion_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDateAndTimeNew(0, 45));
    // choose end time
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDateAndTimeNew(1, 60));
    // Get period time value
    const promotion_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    const promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    // Convert format for preview page
    new_promotion_data.promotion_start_time = await this.convertFormatDateForPreviewPage(promotion_start_time);
    new_promotion_data.promotion_end_time = await this.convertFormatDateForPreviewPage(promotion_end_time);
    // Convert format for promotion list
    new_promotion_data.promotion_list_start_time = await this.convertFormatDateForPromotionListPage(promotion_start_time);
    new_promotion_data.promotion_list_end_time = await this.convertFormatDateForPromotionListPage(promotion_end_time);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_cashback_koin_radio_btn);
    await this.page.fill(this.persentase_diskon_field, await new_promotion_data.discount_amount);
    // Choose set amount and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, await new_promotion_data.maximum_discount_price);
    // Turn on see custom setting toggle
    await this.turnOnToggleCustomSetting();
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, await new_promotion_data.minimum_basket_price);
    await this.page.fill(this.maksimal_pemakaian_voucher_field, await new_promotion_data.usage_quantity);
    await this.page.click(this.lanjutkan_btn);
}

async turnOnDisplayVoucherEarlyAndTurnOff() {
    // Turn on display voucher early time and turn off 
    await this.page.click(this.tampilkan_voucher_lebih_awal_radio_button);
    await this.page.fill(this.tampilkan_voucher_lebih_awal_datepicker, await this.setDateAndTimeNew(0, 60));
    await this.page.click(this.tampilkan_voucher_lebih_awal_radio_button);
    await this.page.click(this.tampilkan_voucher_lebih_awal_radio_button);
    await this.page.click(this.tampilkan_voucher_lebih_awal_radio_button);
}

async checkVoucherSettingBasedOnType(promotion_data){
    if (promotion_data.voucher_type == 'Diskon'){
        // Assert prefilled value - voucher type
        await expect(this.page.locator(this.tipe_voucher_diskon).isChecked()).toBeTruthy();
        // Assert prefilled value - reward type
        await expect(this.page.locator(this.tipe_reward_dropdown_text+">>nth=0")).toHaveText(promotion_data.reward_type);
        // check reward nominal
        await this.checkVoucherSettingBasedOnReward(promotion_data);
        await this.checkVoucherSettingBasedOnMaximumDiscount(promotion_data)
    } else if (promotion_data.voucher_type == 'Cashback Coin') {
        await expect(this.page.locator(this.tipe_voucher_cashback_koin).isChecked()).toBeTruthy();
        const get_jumlah_diskon_maksimum_value = await this.page.inputValue(this.jumlah_diskon_maksimum_field);
        await expect(get_jumlah_diskon_maksimum_value).toContainText(await promotion_data.maximum_discount_price);
    } else {
        console.error('voucher type not found');
    }
}

async checkVoucherSettingBasedOnReward(promotion_data){
    if (promotion_data.reward_type == 'Persentase'){
        const get_discount_percentage_value = await this.page.inputValue(this.persentase_diskon_field);
        await expect(get_discount_percentage_value).toBe(promotion_data.discount_amount);
    } else if (promotion_data.reward_type == 'Jumlah Pasti') {
        const get_discount_nominal_value = await this.page.inputValue(this.nominal_reward_field);
        await expect(get_discount_nominal_value).toBe(promotion_data.nominal_reward);
    } else {
        console.error('voucher reward not found');
    }
}

async checkVoucherSettingBasedOnMaximumDiscount(promotion_data){
    if (promotion_data.maximum_discount_price == 'Tanpa Batas'){
        await expect(this.page.locator(this.tanpa_batas_radio_btn).isChecked()).toBeTruthy();
    }  else if (promotion_data.maximum_discount_price != '' ) {
        const get_jumlah_diskon_maksimum_value = await this.page.inputValue(this.jumlah_diskon_maksimum_field);
        await expect(this.page.locator(this.atur_diskon_maksimum_radio_btn).isChecked()).toBeTruthy();
        await expect(get_jumlah_diskon_maksimum_value).toBe(promotion_data.maximum_discount_price);
    }
}

async checkDisplaySettingPrefilledValue(promotion_data){
    switch (promotion_data.displayVoucherSetting) {
        case 'Umum':
            await expect(this.page.locator(this.pengaturan_tampilan_voucher_umum_radio_btn).isChecked()).toBeTruthy();
            break;
        case 'Privat':
            await expect(this.page.locator(this.pengaturan_tampilan_voucher_privat_radio_btn).isChecked()).toBeTruthy();
            break;
        case 'Channel Spesifik':
            await expect(this.page.locator(this.pengaturan_tampilan_voucher_channel_spesifik_radio_btn).isChecked()).toBeTruthy();
            await this.checkShopeeChannelPrefilledValue(promotion_data)
    }
}

async verifyPrefilledDataCreateShopVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(promotion_data) {
    // define default datetime
    let default_start_date = await this.setDateAndTime(1, '10:59');
    let default_end_date = await this.setDateAndTime(2, '11:30');
    // get basic Info
    await this.page.waitForTimeout(3000);
    const get_voucher_name = await this.page.inputValue(this.nama_voucher_field);
    const get_kode_voucher_value = await this.page.inputValue(this.kode_voucher_field);
    const get_start_date_value = await this.page.inputValue(this.waktu_mulai_datepicker);
    const get_end_date_value = await this.page.inputValue(this.waktu_berakhir_datepicker);
    const get_minimum_pembelian_value = await this.page.inputValue(this.minimum_pembelian_field);
    const get_maksimal_pemakaian_voucher_value = await this.page.inputValue(this.maksimal_pemakaian_voucher_field);
    // assert prefilled value - basic info
    await expect(get_voucher_name).toBe(await promotion_data.promotion_name);
    await expect(get_kode_voucher_value).toBe(await promotion_data.voucher_code);
    // assert prefilled value - display setting
    await this.checkDisplaySettingPrefilledValue(await promotion_data.displayVoucherSetting);
    // assert prefilled value - datetime
    await expect(get_start_date_value).toBe(default_start_date);
    await expect(get_end_date_value).toBe(default_end_date);
    // assert prefilled value - pengaturan reward
    await this.checkVoucherSettingBasedOnType(promotion_data.voucher_type);
    await expect(get_minimum_pembelian_value).toBe(await promotion_data.minimum_basket_price);
    await expect(get_maksimal_pemakaian_voucher_value).toBe(await promotion_data.usage_quantity);
}

async verifyPrefilledDataCreateProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(promotion_data) {
    // define default datetime
    let default_start_date = await this.setDateAndTime(1, '10:45');
    let default_end_date = await this.setDateAndTime(2, '10:45');
    // get basic Info
    await this.page.waitForTimeout(3000);
    const get_voucher_name = await this.page.inputValue(this.nama_voucher_field);
    const get_kode_voucher_value = await this.page.inputValue(this.kode_voucher_field);
    const get_start_date_value = await this.page.inputValue(this.waktu_mulai_datepicker);
    const get_end_date_value = await this.page.inputValue(this.waktu_berakhir_datepicker);
    const get_minimum_pembelian_value = await this.page.inputValue(this.minimum_pembelian_field);
    const get_maksimal_pemakaian_voucher_value = await this.page.inputValue(this.maksimal_pemakaian_voucher_field);
    // assert prefilled value - basic info
    await expect(get_voucher_name).toBe(await promotion_data.promotion_name);
    await expect(get_kode_voucher_value).toBe(await promotion_data.voucher_code);
    // assert prefilled value - display setting
    await this.checkDisplaySettingPrefilledValue(await promotion_data.displayVoucherSetting);
    // assert prefilled value - datetime
    await expect(get_start_date_value).toBe(default_start_date);
    await expect(get_end_date_value).toBe(default_end_date);
    // assert prefilled value - pengaturan reward
    await this.checkVoucherSettingBasedOnType(promotion_data.voucher_type);
    await expect(get_minimum_pembelian_value).toBe(await promotion_data.minimum_basket_price);
    await expect(get_maksimal_pemakaian_voucher_value).toBe(await promotion_data.usage_quantity);
}

async checkShopeeChannelPrefilledValue(promotion_data){
    await this.page.waitForTimeout(3000);
    channel = await promotion_data.shopee_channel
    if (channel.length == 2){
        await expect(this.page.locator(this.channel_spesifik_shopee_live_checkbox).isChecked()).toBeTruthy();
        await expect(this.page.locator(this.channel_spesifik_shopee_feed_checkbox).isChecked()).toBeTruthy();
    } else if (channel == 'Shopee Live'){
        await expect(this.page.locator(this.channel_spesifik_shopee_live_checkbox).isChecked()).toBeTruthy();
    } else if (channel == 'Shopee Feed'){
        await expect(this.page.locator(this.channel_spesifik_shopee_feed_checkbox).isChecked()).toBeTruthy();
    }
}
async validatePrimaryAccountShoplabel () {
    // Assert online shop label on voucher basic info page
    await this.page.locator(this.toko_online_label).first().waitFor();
    await expect(this.page.locator(this.toko_online_label)).toHaveText('Pilih Toko Online');
}
}

module.exports = {VoucherBasicInfoPage};
