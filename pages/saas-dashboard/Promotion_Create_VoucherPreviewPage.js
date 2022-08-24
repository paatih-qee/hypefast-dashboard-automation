const { expect } = require("@playwright/test");

class VoucherPreviewPage {

constructor(page) {
    this.page = page;
    //locators
    this.header_pratinjau_txt = '[data-testid="create-voucher-preview__text__header"]';
    this.toko_online_txt = '[data-testid="create-voucher-preview__text__online-shop"]';
    this.nama_voucher_txt = '[data-testid="create-voucher-preview__text__voucher-name"]';
    this.waktu_mulai_txt = '[data-testid="create-voucher-preview__text__start-time"]';
    this.waktu_berakhir_txt = '[data-testid="create-voucher-preview__text__end-time"]';
    this.tipe_promosi_txt = '[data-testid="create-voucher-preview__text__promotion-type"]';
    this.kode_voucher_txt = '[data-testid="create-voucher-preview__text__voucher-code"]';
    this.pengaturan_tampilan_voucher_txt = '[data-testid="create-voucher-preview__text__setting-display-voucher"]';
    this.waktu_tampil_voucher_txt = '[data-testid="create-voucher-preview__text__display-voucher-early"]';
    this.tipe_voucher_txt = '[data-testid="create-voucher-preview__text__voucher-type"]';
    this.tipe_reward_txt = '[data-testid="create-voucher-preview__text__reward-type"]';
    this.maksimal_jumlah_diskon_txt = '[data-testid="create-voucher-preview__text__maximum-total-discount"]';
    this.nominal_reward_txt = '[data-testid="create-voucher-preview__text__nominal-reward"]';
    this.persentase_diskon_txt = '[data-testid="create-voucher-preview__text__discount-percentage"]';
    this.minimum_pembelian_txt = '[data-testid="create-voucher-preview__text__minimum-basket-price"]';
    this.kuota_maksimal_txt = '[data-testid="create-voucher-preview__text__usage-quantity"]';
    this.cari_nama_produk_field = '[data-testid="create-voucher-preview__field__search-product-name"]';
    this.product_list_nama_produk_txt = '[data-testid="create-voucher-preview__text__product_name-list"]';
    this.product_list_harga_produk_txt = '[data-testid="create-voucher-preview__text__product_price-list"]';
    this.product_list_jumlah_stok_txt = '[data-testid="create-voucher-preview__text__total-stock-list"]';
    this.product_list_varian_txt = '[data-testid="create-voucher-preview__text__variant-list"]';
    this.previous_arrow = '[data-testid="create-voucher-preview__arrow__previous"]';
    this.next_arrow = '[data-testid="create-voucher-preview__arrow__next"]';
    this.lanjutkan_button = '[data-testid="create-voucher-preview__button__continue"]';
    this.keluar_dan_simpan_sebagai_draft_button = '[data-testid="create-voucher-preview__button__save-as-draft"]';
}

async verifyCreateShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice() {
    // Assert header
    await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau');
    // Assert rincian dasar
    await expect(this.page.locator(this.toko_online_txt)).toHaveText('Shopee');
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_code);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText('start time');
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText('end time');
    await expect(this.page.locator(this.waktu_tampil_voucher_txt)).toHaveText('-');
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText('Voucher Toko');
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText('Umum');
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText('Diskon');
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText('Persentase');
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText('15%');
    await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText('10000');
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText('50000');
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText('5');
}

async verifyCreateShopVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau');
    // Assert rincian dasar
    await expect(this.page.locator(this.toko_online_txt)).toHaveText('Shopee');
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_code);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText('start time');
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText('end time');
    await expect(this.page.locator(this.waktu_tampil_voucher_txt)).toHaveText('-');
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText('Voucher Toko');
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText('Umum');
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText('Diskon');
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText('Persentase');
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText('15%');
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText('50000');
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText('5');
}

async verifyCreateShopVoucherWithDiscountbyFixAmount(voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau');
    // Assert rincian dasar
    await expect(this.page.locator(this.toko_online_txt)).toHaveText('Shopee');
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_code);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText('start time');
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText('end time');
    await expect(this.page.locator(this.waktu_tampil_voucher_txt)).toHaveText('-');
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText('Voucher Toko');
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText('Umum');
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText('Diskon');
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText('Jumlah Pasti');
    await expect(this.page.locator(this.nominal_reward_txt)).toHaveText('10000');
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText('5000');
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText('5');
}

async verifyCreateShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice() {
   // Assert header
   await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau');
   // Assert rincian dasar
   await expect(this.page.locator(this.toko_online_txt)).toHaveText('Shopee');
   await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_name);
   await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_code);
   await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText('start time');
   await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText('end time');
   await expect(this.page.locator(this.waktu_tampil_voucher_txt)).toHaveText('-');
   await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText('Voucher Toko');
   await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText('Umum');
   // Assert Pengaturan Reward
   await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText('Cashback Koin');
   await expect(this.page.locator(this.tipe_reward_txt)).toHaveText('Persentase');
   await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText('15%');
   await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText('10000');
   await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText('50000');
   await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText('5'); 
}

async verifyCreateShopVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice() {
    // Assert header
    await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau');
    // Assert rincian dasar
    await expect(this.page.locator(this.toko_online_txt)).toHaveText('Shopee');
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_code);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText('start time');
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText('end time');
    await expect(this.page.locator(this.waktu_tampil_voucher_txt)).toHaveText('-');
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText('Voucher Toko');
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText('Umum');
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText('Cashback Koin');
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText('Persentase');
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText('15%');
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText('50000');
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText('5');
}

async verifyCreateShopVoucherWithDisplayVoucherEarly(voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau');
    // Assert rincian dasar
    await expect(this.page.locator(this.toko_online_txt)).toHaveText('Shopee');
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_code);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText('start time');
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText('end time');
    await expect(this.page.locator(this.waktu_tampil_voucher_txt)).toHaveText('Waktu tampil voucher');
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText('Voucher Toko');
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText('Umum');
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText('Diskon');
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText('Jumlah Pasti');
    await expect(this.page.locator(this.nominal_reward_txt)).toHaveText('10000');
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText('5000');
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText('5');
}

async verifyCreateShopWithGeneralDisplayVoucherPage(voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau');
    // Assert rincian dasar
    await expect(this.page.locator(this.toko_online_txt)).toHaveText('Shopee');
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_code);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText('start time');
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText('end time');
    await expect(this.page.locator(this.waktu_tampil_voucher_txt)).toHaveText('-');
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText('Voucher Toko');
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText('Umum');
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText('Diskon');
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText('Persentase');
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText('15%');
    // await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText('10000');
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText('50000');
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText('5');
}

async verifyCreateShopVoucherWithPrivateDisplayVoucherPage(voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau');
    // Assert rincian dasar
    await expect(this.page.locator(this.toko_online_txt)).toHaveText('Shopee');
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_code);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText('start time');
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText('end time');
    await expect(this.page.locator(this.waktu_tampil_voucher_txt)).toHaveText('-');
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText('Voucher Toko');
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText('Privat');
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText('Diskon');
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText('Persentase');
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText('15%');
    // await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText('10000');
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText('50000');
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText('5');
}

async verifyCreateShopVoucherWithSpesificChannelDislpayVoucherPage(voucher_data) {
    // Assert header
    await expect(this.page.locator(this.header_pratinjau_txt)).toHaveText('Pratinjau');
    // Assert rincian dasar
    await expect(this.page.locator(this.toko_online_txt)).toHaveText('Shopee');
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_name);
    await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await voucher_data.voucher_code);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText('start time');
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText('end time');
    await expect(this.page.locator(this.waktu_tampil_voucher_txt)).toHaveText('-');
    await expect(this.page.locator(this.tipe_promosi_txt)).toHaveText('Voucher Toko');
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_txt)).toHaveText('Channel Spesifik');
    // Assert Pengaturan Reward
    await expect(this.page.locator(this.tipe_voucher_txt)).toHaveText('Diskon');
    await expect(this.page.locator(this.tipe_reward_txt)).toHaveText('Persentase');
    await expect(this.page.locator(this.persentase_diskon_txt)).toHaveText('15%');
    // await expect(this.page.locator(this.maksimal_jumlah_diskon_txt)).toHaveText('10000');
    await expect(this.page.locator(this.minimum_pembelian_txt)).toHaveText('50000');
    await expect(this.page.locator(this.kuota_maksimal_txt)).toHaveText('5');
}

}

module.exports = {VoucherPreviewPage};
