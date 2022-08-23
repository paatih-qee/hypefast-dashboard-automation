const { expect } = require("@playwright/test");

class VoucherPreviewPage {

constructor(page) {
    this.page = page;
    //locators
    this.header_pratinjau_txt = '[data-testid="create-voucher-preview__text__header"]';
    this.toko_online_txt = '[data-testid="create-voucher-preview__text__toko-online"]';
    this.nama_voucher_txt = '[data-testid="create-voucher-preview__text__nama-voucher"]';
    this.waktu_mulai_txt = '[data-testid="create-voucher-preview__text__waktu-mulai"]';
    this.waktu_berakhir_txt = '[data-testid="create-voucher-preview__text__waktu-berakhir"]';
    this.tipe_promosi_txt = '[data-testid="create-voucher-preview__text__tipe-promosi"]';
    this.kode_voucher_txt = '[data-testid="create-voucher-preview__text__kode-voucher"]';
    this.pengaturan_tampilan_voucher_txt = '[data-testid="create-voucher-preview__text__pengaturan-tampilan-voucher"]';
    this.waktu_tampil_voucher_txt = '[data-testid="create-voucher-preview__text__waktu-tampil-voucher"]';
    this.tipe_voucher_txt = '[data-testid="create-voucher-preview__text__tipe-voucher"]';
    this.tipe_reward_txt = '[data-testid="create-voucher-preview__text__tipe-reward"]';
    this.maksimal_jumlah_diskon_txt = '[data-testid="create-voucher-preview__text__maksimal-jumlah-diskon"]';
    this.nominal_reward_txt = '[data-testid="create-voucher-preview__text__nominal-reward"]';
    this.persentase_diskon_txt = '[data-testid="create-voucher-preview__text__persentase-diskon"]';
    this.minimum_pembelian_txt = '[data-testid="create-voucher-preview__text__minimum-pembelian"]';
    this.kuota_maksimal_txt = '[data-testid="create-voucher-preview__text__kuota-maksimal"]';
    this.cari_nama_produk_field = '[data-testid="create-voucher-preview__field__cari-nama-produk"]';
    this.product_list_nama_produk_txt = '[data-testid="create-voucher-preview__text__list_product_name"]';
    this.product_list_harga_produk_txt = '[data-testid="create-voucher-preview__text__list_product_price"]';
    this.product_list_jumlah_stok_txt = '[data-testid="create-voucher-preview__text__jumlah-stok"]';
    this.product_list_varian_txt = '[data-testid="create-voucher-preview__text__varian"]';
    this.previous_arrow = '[data-testid="create-voucher-preview__arrow__previous"]';
    this.next_arrow = '[data-testid="create-voucher-preview__arrow__next"]';
    this.lanjutkan_button = '[data-testid="create-voucher-preview__button__lanjutkan"]';
    this.keluar_dan_simpan_sebagai_draft_button = '[data-testid="create-voucher-preview__button__keluar-dan-simpan-sebagai-draft"]';
}

async VerifyCreateVoucherTokoWithDiscountbyPersentaseAndTanpaBatasMaksimalJumlahDiskon(voucher_data) {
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

async VerifyCreateVoucherTokoWithDiscountbyFixAmount(voucher_data) {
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

}

module.exports = {VoucherPreviewPage};
