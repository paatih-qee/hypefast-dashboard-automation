const { expect } = require("@playwright/test");

class VoucherBasicInfoPage {

constructor(page) {
    this.page = page;
    //locators
    this.header_buat_voucher_toko_baru_txt = '[data-testid="create-voucher-basic-info__text__header"]';
    this.isi_informasi_promosi_txt_link = '[data-testid="create-voucher-basic-info__text__isi-informasi-promosi"]';
    // Dropdown list toko online
    this.toko_online_dropdown = '[data-testid="create-voucher-basic-info__dropdown__online-shop"]';
    this.shopee_dropdownlist = '[data-testid="create-voucher-basic-info__dropdown-list__shopee"]';
    this.tokopedia_dropdownlist = '[data-testid="create-voucher-basic-info__dropdown-list__tokopedia"]';
    //locator
    this.nama_voucher_field = '[data-testid="create-voucher-basic-info__field__voucher-name"]';
    this.kode_voucher_field = '[data-testid="create-voucher-basic-info__field__voucher-code"]';
    this.pengaturan_tampilan_voucher_umum_radio_btn = '[data-testid="create-voucher-basic-info__radio-button__general-display-voucher"]';
    this.pengaturan_tampilan_voucher_privat_radio_btn = '[data-testid="create-voucher-basic-info__radio-button__private-display-voucher"]';
    this.pengaturan_tampilan_voucher_channel_spesifik_radio_btn = '[data-testid="create-voucher-basic-info__radio-button__spesific-channel-display-voucher"]';
    this.channel_spesifik_shopee_live_checkbox = '[data-testid="create-voucher-basic-info__checkbox__shopee-live"]';
    this.channel_spesifik_shopee_feed_checkbox = '[data-testid="create-voucher-basic-info__checkbox__shopee-feed"]';
    this.waktu_mulai_datepicker = '[data-testid="create-voucher-basic-info__datepicker__start-time"]';
    this.waktu_berakhir_datepicker = '[data-testid="create-voucher-basic-info__datepicker__end-time"]';
    this.tampilkan_voucher_lebih_awal_radio_button = '[data-testid="create-voucher-basic-info__radio-button__display-voucher-early"]';
    this.tampilkan_voucher_lebih_awal_datepicker = '[data-testid="create-voucher-basic-info__datepicker__display-voucher-early"]';
    this.tipe_voucher_diskon = '[data-testid="create-voucher-basic-info__radio-button__discount"]';
    this.tipe_voucher_cashback_koin = '[data-testid="create-voucher-basic-info__radio-button__coins-cashback"]';
    // Dropdown list tipe diskon
    this.tipe_reward_dropdown = '[data-testid="create-voucher-basic-info__radio-button__reward-type"]';
    this.persentase_dropdown_list = '[data-testid="create-voucher-basic-info__dropdown-list__percentage"]';
    this.jumlah_pasti_dropdown_list = '[data-testid="create-voucher-basic-info__dropdown-list__fix-amount"]';
    this.nominal_reward_field = '[data-testid="create-voucher-basic-info__field__nominal-reward"]';
    this.persentase_diskon_field = '[data-testid="create-voucher-basic-info__field__discount-percentage"]';
    this.atur_diskon_maksimum_radio_btn = '[data-testid="create-voucher-basic-info__radio-button__set-maximum-discount-amount"]';
    this.tanpa_batas_radio_btn = '[data-testid="create-voucher-basic-info__radio-button__no-limit"]';
    this.jumlah_diskon_maksimum_field = '[data-testid="create-voucher-basic-info__field__maximum-discount-amount"]';
    this.minimum_pembelian_field = '[data-testid="create-voucher-basic-info__field__minimum-basket-price"]';
    this.maksimal_pemakaian_voucher_field = '[data-testid="create-voucher-basic-info__field__usage-quantity"]';
    this.lanjutkan_btn = '[data-testid="create-voucher-basic-info__button__continue"]';
    this.keluar_dan_simpan_sebagai_draft_btn = '[data-testid="create-voucher-basic-info__button__save-as-draft"]';
}

async createShopVoucherAndSavetoDraftStatus(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, shop_voucher_data.shop_voucher_name);
    await this.page.fill(this.kode_voucher_field, shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.click(this.waktu_mulai_datepicker);
    // choose end time
    await this.page.click(this.waktu_berakhir_datepicker);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.fill(this.persentase_diskon_field, '15');
    // Choose atur diskon maksimum and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, '10000');
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, '50000');
    await this.page.fill(this.maksimal_pemakaian_voucher_field, '5');
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
}

async createShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, shop_voucher_data.shop_voucher_name);
    await this.page.fill(this.kode_voucher_field, shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.click(this.waktu_mulai_datepicker);
    // choose end time
    await this.page.click(this.waktu_berakhir_datepicker);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.fill(this.persentase_diskon_field, '15');
    // Choose no limit and input the maximum discount field
    await this.page.click(this.atur_diskon_maksimum_radio_btn);
    await this.page.fill(this.jumlah_diskon_maksimum_field, '10000');
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, '50000');
    await this.page.fill(this.maksimal_pemakaian_voucher_field, '5');
    await this.page.click(this.lanjutkan_btn);
}

async createShopVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice() {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, shop_voucher_data.shop_voucher_name);
    await this.page.fill(this.kode_voucher_field, shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.click(this.waktu_mulai_datepicker);
    // choose end time
    await this.page.click(this.waktu_berakhir_datepicker);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.fill(this.persentase_diskon_field, '15');
    // Choose no limit and input the maximum discount field
    await this.page.click(this.tanpa_batas_radio_btn);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, '50000');
    await this.page.fill(this.maksimal_pemakaian_voucher_field, '5');
    await this.page.click(this.lanjutkan_btn);
}

async createShopVoucherWithDiscountbyFixAmount() {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, shop_voucher_data.shop_voucher_name);
    await this.page.fill(this.kode_voucher_field, shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.click(this.waktu_mulai_datepicker);
    // choose end time
    await this.page.click(this.waktu_berakhir_datepicker);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as jumlah pasti
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.jumlah_pasti_dropdown_list);
    await this.page.fill(this.nominal_reward_field, '10000');
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, '50000');
    await this.page.fill(this.maksimal_pemakaian_voucher_field, '5');
    await this.page.click(this.lanjutkan_btn);
}

async createShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice() {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, shop_voucher_data.shop_voucher_name);
    await this.page.fill(this.kode_voucher_field, shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.click(this.waktu_mulai_datepicker);
    // choose end time
    await this.page.click(this.waktu_berakhir_datepicker);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_cashback_koin);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.fill(this.persentase_diskon_field, '15');
    // Choose no limit and input the maximum discount field
    await this.page.click(this.tanpa_batas_radio_btn);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, '50000');
    await this.page.fill(this.maksimal_pemakaian_voucher_field, '5');
    await this.page.click(this.lanjutkan_btn);
}

async createShopVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice() {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, shop_voucher_data.shop_voucher_name);
    await this.page.fill(this.kode_voucher_field, shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.click(this.waktu_mulai_datepicker);
    // choose end time
    await this.page.click(this.waktu_berakhir_datepicker);
    // Input pengaturan reward
    // Choose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_cashback_koin);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.fill(this.persentase_diskon_field, '15');
    // Choose no limit and input the maximum discount field
    await this.page.click(this.tanpa_batas_radio_btn);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, '50000');
    await this.page.fill(this.maksimal_pemakaian_voucher_field, '5');
    await this.page.click(this.lanjutkan_btn);
}

async createShopVoucherWithDisplayVoucherEarly() {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, shop_voucher_data.shop_voucher_name);
    await this.page.fill(this.kode_voucher_field, shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.click(this.waktu_mulai_datepicker);
    // choose end time
    await this.page.click(this.waktu_berakhir_datepicker);
    // Choose display voucher early time
    await this.page.click(this.tampilkan_voucher_lebih_awal_radio_button);
    await this.page.click(this.tampilkan_voucher_lebih_awal_datepicker);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as jumlah pasti
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.jumlah_pasti_dropdown_list);
    await this.page.fill(this.nominal_reward_field, '10000');
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, '50000');
    await this.page.fill(this.maksimal_pemakaian_voucher_field, '5');
    await this.page.click(this.lanjutkan_btn);
}

async createShopWithGeneralDisplayVoucherPage() {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, shop_voucher_data.shop_voucher_name);
    await this.page.fill(this.kode_voucher_field, shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_umum_radio_btn);
    // choose start time
    await this.page.click(this.waktu_mulai_datepicker);
    // choose end time
    await this.page.click(this.waktu_berakhir_datepicker);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.fill(this.persentase_diskon_field, '15');
    // Choose no limit and input the maximum discount field
    await this.page.click(this.tanpa_batas_radio_btn);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, '50000');
    await this.page.fill(this.maksimal_pemakaian_voucher_field, '5');
    await this.page.click(this.lanjutkan_btn);
}

async createShopVoucherWithPrivateDisplayVoucherPage() {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, shop_voucher_data.shop_voucher_name);
    await this.page.fill(this.kode_voucher_field, shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_privat_radio_btn);
    // choose start time
    await this.page.click(this.waktu_mulai_datepicker);
    // choose end time
    await this.page.click(this.waktu_berakhir_datepicker);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.fill(this.persentase_diskon_field, '15');
    // Choose no limit and input the maximum discount field
    await this.page.click(this.tanpa_batas_radio_btn);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, '50000');
    await this.page.fill(this.maksimal_pemakaian_voucher_field, '5');
    await this.page.click(this.lanjutkan_btn);
}

async createShopVoucherWithSpesificChannelDislpayVoucherPage() {
    // Assert header
    await expect(this.page.locator(this.header_buat_voucher_toko_baru_txt)).toHaveText('Buat Voucher Toko Baru');
    // Input rincian dasar
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_dropdownlist);
    await this.page.fill(this.nama_voucher_field, shop_voucher_data.shop_voucher_name);
    await this.page.fill(this.kode_voucher_field, shop_voucher_data.voucher_code);
    await this.page.click(this.pengaturan_tampilan_voucher_channel_spesifik_radio_btn);
    await this.page.click(this.channel_spesifik_shopee_live_checkbox);
    await this.page.click(this.channel_spesifik_shopee_feed_checkbox);
    // choose start time
    await this.page.click(this.waktu_mulai_datepicker);
    // choose end time
    await this.page.click(this.waktu_berakhir_datepicker);
    // Input pengaturan reward
    // Ihoose tipe voucher and choose tipe reward as persentase
    await this.page.click(this.tipe_voucher_diskon);
    await this.page.click(this.tipe_reward_dropdown);
    await this.page.click(this.persentase_dropdown_list);
    await this.page.fill(this.persentase_diskon_field, '15');
    // Choose no limit and input the maximum discount field
    await this.page.click(this.tanpa_batas_radio_btn);
    // Input minimum pembelian and usage quantity
    await this.page.fill(this.minimum_pembelian_field, '50000');
    await this.page.fill(this.maksimal_pemakaian_voucher_field, '5');
    await this.page.click(this.lanjutkan_btn);
}

}

module.exports = {VoucherBasicInfoPage};
