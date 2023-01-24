const { expect } = require("@playwright/test");

class DetailPromotion_ProductUnderPromotionPage {

constructor(page) {
    this.page = page;
    this.detail_promotion_title = '[data-testid="detail-promotion__text__title"]';
    this.tab_laporan = '[data-testid="detail-promotion__tab"]';
    this.tab_produk_dalam_promosi = '[data-testid="detail-promotion__tab"]';
    this.section_produk_dalam_promosi_title = '[data-testid="detail-promotion__text__product-under-promotion-title"]';
    this.snackbar_positive = '[data-testid="detail-promotion__snackbar__positive"]';
    this.snackbar_negative = '[data-testid="detail-promotion__snackbar__negative"]';
    this.snackbar_content_txt = '[data-testid="detail-promotion__text__snackbar-content"]';
    // notification bar error
    this.notifikasi_error_bar = '[data-testid="detail-promotion__notification__error"]';
    this.notifikasi_error_title = '[data-testid="detail-promotion__text__content-title"]';
    this.notifikasi_error_stok_txt = '[data-testid="detail-promotion__text__content-stock"]';
    this.notifikasi_error_nominal_txt = '[data-testid="detail-promotion__text__content-nominal"]';
    this.notifikasi_error_link = '[data-testid="detail-promotion__link__list-product"]';
    // notification bar default
    this.notifikasi_default_bar = '[data-testid="detail-promotion__notification__default"]';
    this.notifikasi_default_product_txt = '[data-testid="detail-promotion__text__content-products"]';
    this.notifikasi_default_lihat_lebih_banyak_txt = '[data-testid="detail-promotion__text__content-see-more"]';
    // tab produk dalam promosi
    // voucher toko
    this.section_produk_dalam_promosi_content_lable = 'text="Total Produk"';
    this.section_produk_dalam_promosi_content_text = '[data-testid="detail-promotion__text__product-under-promotion-content-text"]';
    // product list
    this.edit_btn = '[data-testid="detail-promotion_product_list__button__edit"]';
    this.simpan_btn = '[data-testid="detail-promotion_product_list__button__save"]';
    this.reset_btn = '[data-testid="detail-promotion_product_list__button__reset"]';
    this.tambah_product_btn = '[data-testid="detail-promotion__button__add-product"]';
    this.hapus_btn = '[data-testid="detail-promotion__button__delete"]';
    this.search_field = '[data-testid="detail-promotion__field__search"]';
    this.daftar_product_text = '[data-testid="detail-promotion__text__product-list"]';
    this.total_product_text = '[data-testid="detail-promotion__text__total-product"]';
    this.parent_product_checkbox = '[data-testid="detail-promotion__checkbox__parent-product-list"]';
    // product card
    this.product_checkbox = '[data-testid="detail-promotion__checkbox__product"]';
    this.product_nama_txt = '[data-testid="detail-promotion__text__product-name"]';
    this.product_sku_id_txt = '[data-testid="detail-promotion__text__product-sku-id"]';
    this.product_harga_awal_txt = '[data-testid="detail-promotion__text__product-price"]';
    this.product_stok_sku_txt = '[data-testid="detail-promotion__text__product-stock"]';
    this.product_nominal_diskon_txt = '[data-testid="detail-promotion__text__product-discount-amount"]';
    this.product_stok_promosi_txt = '[data-testid="detail-promotion__text__product-promotion-stock"]';
    this.product_batas_transaksi_txt = '[data-testid="detail-promotion__text__product-transaction-limit"]';
    this.product_status_toggle = '[data-testid="detail-promotion__text__product-state"]';
    this.product_hapus_icon = '[data-testid="detail-promotion__text__product-delete-icon"]';
    this.product_jumlah_varian_txt = '[data-testid="detail-promotion__text__product-varian-number"]';
    this.product_varian_expand = '[data-testid="detail-promotion__dropdown__product-varian"]';
    // product varian
    this.product_varian_checkbox  = '[data-testid="detail-promotion__checkbox__product-varian"]';
    this.product_varian_nama_txt = '[data-testid="detail-promotion__text__product-varian-name"]';
    this.product_varian_sku_id_txt = '[data-testid="detail-promotion__text__product-varian-sku-id"]';
    this.product_varian_harga_awal_txt = '[data-testid="detail-promotion__text__product-varian-price"]';
    this.product_varian_stok_sku_txt = '[data-testid="detail-promotion__text__product-varian-stock"]';
    this.product_varian_nominal_diskon_txt = '[data-testid="detail-promotion__text__product-varian-discount-amount"]';
    this.product_varian_stok_promosi_txt = '[data-testid="detail-promotion__text__product-varian-promotion-stock"]';
    this.product_varian_batas_transaksi_txt = '[data-testid="detail-promotion__text__product-varian-transaction-limit"]';
    this.product_varian_status_toggle = '[data-testid="detail-promotion__text__product-varian-state"]';
    this.product_varian_hapus_icon = '[data-testid="detail-promotion__text__product-varian-delete-icon"]';
    //tambahan ngetest
    this.product_variant_stock1 ='//html/body/div/div/div[3]/div[3]/div[1]/div[2]/div/div/div[2]/div/div/div[3]/table/tbody/tr[1]/table/tbody/tr/td[3]/div/div/span';
    this.product_variant_nominal_discount1 = '//html/body/div/div/div[3]/div[3]/div[1]/div[2]/div/div/div[2]/div/div/div[3]/table/tbody/tr[3]/table/tbody/tr/td[4]/div/div/span';
    this.product_variant_stok_promosi1 = '//html/body/div/div/div[3]/div[3]/div[1]/div[2]/div/div/div[2]/div/div/div[3]/table/tbody/tr[3]/table/tbody/tr/td[5]/div/div/span';
    this.product_variant_batas_transaksi1 = '//html/body/div/div/div[3]/div[3]/div[1]/div[2]/div/div/div[2]/div/div/div[3]/table/tbody/tr[3]/table/tbody/tr/td[6]/div/div/span';
    this.product_variant_nominal_discount2 = '//html/body/div/div/div[3]/div[3]/div[1]/div[2]/div/div/div[2]/div/div/div[3]/table/tbody/tr[1]/table/tbody/tr[1]/td[4]/div/div/span';
    this.product_variant_nominal_discount3 = '//html/body/div/div/div[3]/div[3]/div[1]/div[2]/div/div/div[2]/div/div/div[3]/table/tbody/tr[1]/table/tbody/tr[2]/td[4]/div/div/span';
    this.product_variant_stok_promosi2 = '//html/body/div/div/div[3]/div[3]/div[1]/div[2]/div/div/div[2]/div/div/div[3]/table/tbody/tr[1]/table/tbody/tr[1]/td[5]/div/div/span';
    this.product_variant_stok_promosi3 = '//html/body/div/div/div[3]/div[3]/div[1]/div[2]/div/div/div[2]/div/div/div[3]/table/tbody/tr[1]/table/tbody/tr[2]/td[5]/div/div/span';
    this.product_variant_batas_transaksi2 = '//html/body/div/div/div[3]/div[3]/div[1]/div[2]/div/div/div[2]/div/div/div[3]/table/tbody/tr[1]/table/tbody/tr[1]/td[6]/div/div/span';
    this.product_variant_batas_transaksi3 = '//html/body/div/div/div[3]/div[3]/div[1]/div[2]/div/div/div[2]/div/div/div[3]/table/tbody/tr[1]/table/tbody/tr[2]/td[6]/div/div/span';
    // edit product varian
    this.product_varian_nominal_diskon_field = '[data-testid="detail-promotion__field__product-varian-discount-amount"]';
    this.product_varian_stok_promosi_field = '[data-testid="detail-promotion__field__product-varian-promotion-stock"]';
    this.product_varian_batas_transaksi_field = '[data-testid="detail-promotion__field__product-varian-transaction-limit"]';
    // footer
    this.total_produk_ditampilkan_txt = '[data-testid="detail-promotion__text__total-product-displayed"]';
    this.nomor_pagination = '[data-testid="detail-promotion__pagination__pagination-number"]';
    this.back_pagination = '[data-testid="detail-promotion__pagination__pagination-back"]';
    this.next_pagination = '[data-testid="detail-promotion__pagination__pagination-next"]';
    // popup confirmation update sekaligus
    this.popup_update_sekaligus_title_text = '[data-testid="bulk-changes-popup__text__title"]';
    this.popup_update_sekaligus_subtitle_text = '[data-testid="bulk-changes-popup__text__subtitle"]';
    this.popup_update_sekaligus_nominal_diskon_radio = '[data-testid="bulk-changes-popup__radio-button__nominal-discount"]';
    this.popup_update_sekaligus_persentase_diskon_radio = '[data-testid="bulk-changes-popup__radio-button__percentage-discount"]';
    this.popup_update_sekaligus_nominal_diskon_field = '[data-testid="bulk-changes-popup__field__nominal-discount"]';
    this.popup_update_sekaligus_percentage_diskon_field = '[data-testid="bulk-changes-popup__field__percentage-discount"]';
    this.popup_update_sekaligus_stok_promosi_field = '[data-testid="bulk-changes-popup__field__promotion-stock"]';
    this.popup_update_sekaligus_hanya_shopee_text = '[data-testid="bulk-changes-popup__text__only-shopee"]';
    this.popup_update_sekaligus_batas_transaksi_field= '[data-testid="bulk-changes-popup__field__limit-transaction"]';
    this.popup_update_sekaligus_nominal_diskon_error_text = '[data-testid="bulk-changes-popup__nominal-discount__error"]';
    this.popup_update_sekaligus_percentage_diskon_error_text = '[data-testid="bulk-changes-popup__percentage-discount__error"]';
    this.popup_update_sekaligus_stok_promosi_error_text = '[data-testid="bulk-changes-popup__stock-promotion__error"]';
    this.popup_update_sekaligus_batas_transaksi_error_text = '[data-testid="bulk-changes-popup__limit-transaction__error"]';
    this.popup_update_sekaligus_info_text = '[data-testid="bulk-changes-popup__text__info-bulk-update"]';
    this.popup_update_sekaligus_batal_button = '[data-testid="bulk-changes-popup__button__cancel"]';
    this.popup_update_sekaligus_terapkan_button = '[data-testid="bulk-changes-popup__button__implement"]';
    // popup confirmation hapus SKU
    this.popup_hapus_sku_title_text = '[data-testid="delete-sku-popup__text__title"]';
    this.popup_hapus_sku_content_text = '[data-testid="delete-sku-popup__text__content"]';
    this.popup_hapus_sku_warning_notification = '[data-testid="delete-sku-popup__notification-bar__warning"]';
    this.popup_hapus_sku_warning_notification_content = '[data-testid="delete-sku-popup__text__warning-content"]';
    this.popup_hapus_sku_hapus_button = '[data-testid="delete-sku-popup__button__delete-sku"]';
    this.popup_hapus_sku_batalkan_button = '[data-testid="delete-sku-popup__button__cancel"]';
    // popup confirmation tambah product gagal
    this.popup_gagal_tambah_title_text = '[data-testid="failed-add-product-popup__text__title"]';
    this.popup_gagal_tambah_content_text = '[data-testid="failed-add-product-popup__text__content"]';
    this.popup_gagal_tambah_warning_notification = '[data-testid="failed-add-product-popup__notification-bar__warning"]';
    this.popup_gagal_tambah_warning_notification_content = '[data-testid="failed-add-product-popup__text__warning-content"]';
    this.popup_gagal_tambah_kembali_button = '[data-testid="failed-add-product-popup__button__back"]';
}

// --- View Detail Produk Dalam Promosi --- //
async clickTabProdukDalamPromosi() {
    await this.page.click(this.tab_produk_dalam_promosi+">> nth=1");
    await this.page.click(this.tab_produk_dalam_promosi+">> nth=1");
}

async verifyDetailProdukDalamPromosiVoucherToko() {
    // Open tab produk dalam promosi
    await this.clickTabProdukDalamPromosi();
    // View detail produk dalam promosi voucher toko
    await expect(this.page.locator(this.detail_promotion_title)).toContainText("Detail Promosi");
    await expect(this.page.locator(this.tab_laporan+">> nth=0")).toContainText("Laporan");
    await expect(this.page.locator(this.tab_produk_dalam_promosi+">> nth=1")).toContainText("Produk Dalam Promosi");
    await expect(this.page.locator(this.section_produk_dalam_promosi_content_lable)).toContainText("Total Produk");
    await expect(this.page.locator(this.section_produk_dalam_promosi_content_text)).toContainText("Semua produk dalam toko sudah termasuk dalam promosi.");
}

async verifyDetailProdukDalamPromosiVoucherProductOrDiscount(total_product) {
    // View detail produk dalam promosi voucher product
    await expect(this.page.locator(this.detail_promotion_title)).toContainText("Detail Promosi");
    await expect(this.page.locator(this.tab_laporan+">> nth=0")).toContainText("Laporan");
    await expect(this.page.locator(this.tab_produk_dalam_promosi+">> nth=1")).toContainText("Produk Dalam Promosi");
    await expect(this.page.locator(this.section_produk_dalam_promosi_title)).toContainText("Produk Dalam Promosi");
    await expect(this.page.locator(this.search_field)).toBeVisible();
    // await expect(this.page.locator(this.edit_btn)).toBeVisible(); #deprioritized after mvp released
    // await expect(this.page.locator(this.hapus_btn)).toBeVisible(); #deprioritized after mvp released
    await expect(this.page.locator(this.daftar_product_text)).toContainText("Daftar Produk");
    await expect(this.page.locator(this.total_product_text)).toContainText("Total Produk: " + total_product);
}

async verifyProductInVoucherList(...products) {
    // Open tab produk dalam promosi
    await this.clickTabProdukDalamPromosi();
    // verify detail produk dalam promosi page
    await this.page.locator(this.product_nama_txt).first().waitFor();
    let productNumbers = await this.page.locator(this.product_nama_txt).count();
    await this.verifyDetailProdukDalamPromosiVoucherProductOrDiscount(productNumbers);
    // get product name in list
    let product_names = await this.getProductNameInList();
    // verify products
    for (let x = 0; x < products.length; x++)  {
        let index = product_names.indexOf(await products[x].product_name);
        // Custom string product price
        const product_price_original = await products[x].product_price
        const split_product_price_original = product_price_original.split("-");
        const product_price = parseFloat(split_product_price_original[0].replace(/[Rp .]/g, ''))+' - '+parseFloat(split_product_price_original[0].replace(/[Rp .]/g, ''))
        // Assert data product
        await expect(this.page.locator(this.product_nama_txt).nth(index)).toHaveText(await products[x].product_name);
        await expect(this.page.locator(this.product_sku_id_txt).nth(index)).toHaveText(await products[x].product_sku.replace('SKU:',''));
        await expect(this.page.locator(this.product_harga_awal_txt).nth(index)).toHaveText(product_price);
        await expect(this.page.locator(this.product_stok_sku_txt).nth(index)).toHaveText(await products[x].product_stock);
    }
}

async getProductNameInList(){
    let product_names = [];
    await this.page.locator(this.product_nama_txt).first().waitFor();
    let productNumbers = await this.page.locator(this.product_nama_txt).count();
    // get product name in list
    for (let i = 0; i < productNumbers; i++)  {
        product_names.push(await this.page.locator(this.product_nama_txt).nth(i).textContent());
    }
    return product_names
}

async getProductVarianNameInList(){
    let product_varian_names = [];
    // get product varian name in list
    let productVarianNumbers = await this.page.locator(this.product_varian_nama_txt).count();
    for (let i = 0; i < productVarianNumbers; i++)  {
        product_varian_names.push(await this.page.locator(this.product_varian_nama_txt).nth(i).textContent());
    }
    return product_varian_names
}

async expandAllProductWithVarian(){
    // expand product with varian in list
    let productWithVarian = await this.page.locator(this.product_varian_expand).count();
    for (let i = 0; i < productWithVarian; i++)  {
        await this.page.click(this.product_varian_expand);
    }
}

async verifyProductFailed(product, total_failed_product, total_product) {
    await expect(this.page.locator(this.notifikasi_default_bar)).toHaveValue(total_failed_product + "  dari " + total_product + " gagal dimasukkan dalam promo") ;
    await expect(this.page.locator(this.notifikasi_default_product_txt)).toHaveValue("Failed " + product.product_name + "(" + product.product_sku + ")");
}

async verifyVariantDiscount(product1, product2, product3, varian1_product1, varian1_product2, varian1_product3, varian2_product3){
    await this.clickTabProdukDalamPromosi();
    await this.page.click(this.product_varian_expand+">> nth=0");
    await expect(this.page.locator(this.product_varian_nama_txt+">> nth=0")).toContainText(await varian1_product3.product_name);
    await expect(this.page.locator(this.product_varian_sku_id_txt+">> nth=0")).toContainText(await varian1_product3.product_sku);
    await expect(this.page.locator(this.product_variant_nominal_discount2)).toContainText(await varian1_product3.product_nominal_discount);
    await expect(this.page.locator(this.product_variant_stok_promosi2)).toContainText(await varian1_product3.product_promotion_stock);
    await expect(this.page.locator(this.product_variant_batas_transaksi2)).toContainText(await varian1_product3.product_limit_transaction);
    await expect(this.page.locator(this.product_varian_nama_txt+">> nth=1")).toContainText(await varian2_product3.product_name);
    await expect(this.page.locator(this.product_varian_sku_id_txt+">> nth=1")).toContainText(await varian2_product3.product_sku);
    await expect(this.page.locator(this.product_variant_nominal_discount3)).toContainText(await varian2_product3.product_nominal_discount);
    await expect(this.page.locator(this.product_variant_stok_promosi3)).toContainText(await varian2_product3.product_promotion_stock);
    await expect(this.page.locator(this.product_variant_batas_transaksi3)).toContainText(await varian2_product3.product_limit_transaction);
    await this.page.click(this.product_varian_expand+">> nth=0");
    await this.page.click(this.product_varian_expand+">> nth=1");
    await this.page.click(this.product_varian_expand+">> nth=1");
    await this.page.click(this.product_varian_expand+">> nth=2");
    await expect(this.page.locator(this.product_varian_nama_txt)).toContainText(await varian1_product1.product_name);
    await expect(this.page.locator(this.product_varian_sku_id_txt)).toContainText(await varian1_product1.product_sku);
    await expect(this.page.locator(this.product_variant_nominal_discount1)).toContainText(await varian1_product1.product_nominal_discount);
    await expect(this.page.locator(this.product_variant_stok_promosi1)).toContainText(await varian1_product1.product_promotion_stock);
    await expect(this.page.locator(this.product_variant_batas_transaksi1)).toContainText(await varian1_product1.product_limit_transaction);
    await this.page.click(this.product_varian_expand+">> nth=2");
    
}

async verifyProductDicountInList(...products) {
    // Open tab produk dalam promosi
    await this.clickTabProdukDalamPromosi();
    // verify detail produk dalam promosi page
    await this.page.locator(this.product_nama_txt).first().waitFor();
    let productNumbers = await this.page.locator(this.product_nama_txt).count();
    await this.verifyDetailProdukDalamPromosiVoucherProductOrDiscount(productNumbers);
    // get product name in list
    let product_names = await this.getProductNameInList();
    // expand product with varian in list
    await this.expandAllProductWithVarian();
    // get product varian name in list
    let product_varian_names = await this.getProductVarianNameInList();
    // verify products
    for (let x = 0; x < products.length; x++)  {
        let index = product_names.indexOf(await products[x].product_name);
        let total_varian = await products[x].product_variant;
        if (total_varian == 1) {
            // verify product without varian
            await expect(this.page.locator(this.product_nama_txt).nth(index)).toContainText(await products[x].product_name);
            await expect(this.page.locator(this.product_sku_id_txt).nth(index)).toContainText(await products[x].product_sku);
            const createNormalPrice = await products[x].product_price.replace(/\D/g, "");
            const detailNormalPrice = this.page.locator(this.product_harga_awal_txt).nth(index).textContent;
            expect(await createNormalPrice).toContain(await detailNormalPrice.toString().replace(/\D/g, ""));
            //await expect(this.page.locator(this.product_harga_awal_txt).nth(index)).toContainText(await products[x].product_price);
            await expect(this.page.locator(this.product_stok_sku_txt).nth(index)).toContainText(await products[x].product_stock);
            //await expect(this.page.locator(this.product_nominal_diskon_txt).nth(index)).toContainText(await products[x].product_nominal_discount); //not expanded
            //await expect(this.page.locator(this.product_stok_promosi_txt).nth(index)).toContainText(await products[x].product_promotion_stock); // not expanded
            //await expect(this.page.locator(this.product_batas_transaksi_txt).nth(index)).toContainText(await products[x].product_limit_transaction); //not expanded
        }
        else {
            // verify product
            await expect(this.page.locator(this.product_nama_txt).nth(index)).toContainText(await products[x].product_name);
            //await expect(this.page.locator(this.product_sku_id_txt).nth(index)).toContainText(await products[x].product_sku);
            //await expect(this.page.locator(this.product_harga_awal_txt).nth(index)).toContainText(await products[x].product_price);
            await expect(this.page.locator(this.product_stok_sku_txt).nth(index)).toContainText(await products[x].product_stock);
            await expect(this.page.locator(this.product_jumlah_varian_txt).nth(index)).toContainText('0/'+total_varian);
            // verify products variant
            for (let i = 0; i < total_varian; i++)  {
                let indexVar = product_varian_names.indexOf(await products[x].varian1_product[i].product_name);
                console.log("indexvar "+indexVar);
                // verify product with varian
                await expect(this.page.locator(this.product_varian_nama_txt).nth(indexVar)).toContainText(await products[x].product_variant_list[i].product_name);
                await expect(this.page.locator(this.product_varian_sku_id_txt).nth(indexVar)).toContainText(await products[x].product_variant_list[i].product_sku);
                await expect(this.page.locator(this.product_varian_harga_awal_txt).nth(indexVar)).toContainText(await products[x].product_variant_list[i].product_price);
                await expect(this.page.locator(this.product_varian_stok_sku_txt).nth(indexVar)).toContainText(await products[x].product_variant_list[i].product_stock);
                await expect(this.page.locator(this.product_varian_nominal_diskon_txt).nth(indexVar)).toContainText(await products[x].product_variant_list[i].product_nominal_discount);
                await expect(this.page.locator(this.product_varian_stok_promosi_txt).nth(indexVar)).toContainText(await products[x].product_variant_list[i].product_promotion_stock);
                await expect(this.page.locator(this.product_varian_batas_transaksi_txt).nth(indexVar)).toContainText(await products[x].product_variant_list[i].product_limit_transaction);
                await expect(this.page.locator(this.product_varian_status_toggle).nth(indexVar)).toContainText(await products[x].product_variant_list[i].product_status);
            }
        }
    }
}
}

module.exports = {DetailPromotion_ProductUnderPromotionPage};