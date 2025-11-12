const { expect } = require("@playwright/test");

class PromosiMelaka_CreatePage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;

        this.tambah_promosi_baru = '[data-testid="store-promo-page__button__create-promo"]';
        this.nama_promosi_field = '[data-testid="melaka-promo__field__promotion-name"]';
        this.lokasi_promosi_droplist = '[data-testid="melaka-promo__field__promotion-location"]';
        this.search_field_in_promosi_droplist = '[data-testid="melaka-promo__field__promotion-location__input__search-field"]';  
        this.promo_pos_radio_btn = '[data-testid="melaka-promo__field__radio__promotion-location__melaka-pos"]';
        this.start_date_durasi_promosi = '[data-testid="melaka-promo__field__duration__input-start-date__text-field"]';
        this.end_date_durasi_promosi = '[data-testid="melaka-promo__field__duration__input-end-date__text-field"]';
        this.semua_hari_checkbox = '[data-testid="melaka-promo__field__duration__input-days__all__checkbox"]';
        this.senin_checkbox = '[data-testid="melaka-promo__field__duration__input-days__mon__checkbox"]';
        this.selasa_checkbox = '[data-testid="melaka-promo__field__duration__input-days__tue__checkbox"]';
        this.rabu_checkbox = '[data-testid="melaka-promo__field__duration__input-days__wed__checkbox"]';
        this.kamis_checkbox = '[data-testid="melaka-promo__field__duration__input-days__thu__checkbox"]';
        this.jumat_checkbox = '[data-testid="melaka-promo__field__duration__input-days__fri__checkbox"]';
        this.sabtu_checkbox = '[data-testid="melaka-promo__field__duration__input-days__sat__checkbox"]';
        this.minggu_checkbox = '[data-testid="melaka-promo__field__duration__input-days__sun__checkbox"]';
        this.jam_mulai_text_field = '[data-testid="melaka-promo__field__duration__input-start-time__text-field"]';
        this.jam_berakhir_text_field = '[data-testid="melaka-promo__field__duration__input-end-time__text-field"]';
        this.aturan_promosi_droplist = '[data-testid="melaka-promo__field__promotion-rule"]';
        this.promosi_perproduk = '[data-testid="melaka-promo__option__per-product-discount"]';
        this.jumlah_pembelian_barang_minimum = '[data-testid="melaka-promo__option__minimum-order-quantity"]';
        this.nominal_pembelian_minimum = '[data-testid="melaka-promo__option__minimum-order-sales-amount"]';
        this.pembelian_prduk_khusus = '[data-testid="melaka-promo__option__minimum-product-order-quantity"]';
        this.promo_pembayaran = '[data-testid="melaka-promo__option__payment-method"]';
        this.pilih_product_button_in_promosi_perproduct = '[data-testid="melaka-promo__fields__per-product__button__select-product"]';
        this.download_template_in_promosi_perproduct = '[data-testid="melaka-promo__fields__per-product__button__download-template"]';
        this.import_product_in_promosi_perproduct = '[data-testid="melaka-promo__fields__per-product__button__import-product"]';
        this.radio_button_aktivasi_promo_otomatis = '[data-testid="melaka-promo__radio__promotion-activation"]';
        this.radio_button_aktivasi_promo_manual = '[data-testid="melaka-promo__radio__promotion-activation"]';

        this.search_in_popup_pilih_sku_produk = '[data-testid="__input__search"]';
        this.pilih_semua_produk_in_popup_pilih_sku_produk = '[data-testid="__checkbox__choose-sku-popup-choose-all"]';
        this.jumlah_sku_terpilih_in_popup_pilih_sku_produk = '[data-testid="__text__choose-sku-popup-selected-sku-counter"]';
        this.kembali_button_in_popup_pilih_sku_produk = '[data-testid="__button__choose-sku-popup-back"]';
        this.pilih_dan_simpan_button_in_popup_pilih_sku_produk = '[data-testid="__button__choose-sku-popup-save"]';
        this.checkbox_poduct_list_in_popup_pilih_sku_produk = '[data-testid="__checkbox__choose-sku-popup-product-checkbox"]';
        

        this.checkbox_product_list_in_promosi_perproduct = '[data-testid="melaka-promo__fields__per-product__column__checkbox"]';
        this.sku_product_list_in_promosi_perproduct = '[data-testid="melaka-promo__fields__per-product__column__sku__text"]';
        this.product_name_list_in_promosi_perproduct ='[data-testid="melaka-promo__fields__per-product__column__name__text"]';
        this.harga_product_list_in_promosi_perproduct = '[data-testid="melaka-promo__fields__per-product__column__price__text"]';
        this.diskon_persen_field_list_in_promosi_perproduct = '[data-testid="melaka-promo__fields__per-product__column__discount__text-field"]';
        this.diskon_nominal_field_list_in_promosi_perproduct = '[data-testid="melaka-promo__fields__per-product__column__discount-price__text-field"]';

        this.radio_button_aktifasi_auto = '[data-testid="melaka-promo__radio__promotion-activation-automatic"]';
        this.radio_button_aktifasi_manual = '[data-testid="melaka-promo__radio__promotion-activation-manual"]';

        this.delete_product_in_list_in_promosi_perproduct = '[data-testid="melaka-promo__fields__per-product__button__select-product"]';
        this.kembali_button_delete_product_popup_in_list_in_promosi_perproduct = '[]';
        this.confirm_delete_button_delete_product_popup_in_list_in_promosi_perproduct = '[]';
        
        this.kembali_button = '[data-testid="melaka-promo__button__back-action"]';
        this.simpan_button = '[data-testid="melaka-promo__button__save-action"]';
        this.produc_name_in_list_popup_add_produt = '[data-testid="__text__choose-sku-popup-product-name"]';
        this.harga_product_in_list_popup_add_produt = '[data-testid="__text__choose-sku-popup-product-price"]';
        this.sku_product_in_list_popup_add_produt = '[data-testid="__text__choose-sku-popup-product-sku"]';
        this.stock_product_in_list_popup_add_produt = '[data-testid="__text__choose-sku-popup-product-total-stock"]';

        this.duplicate_product_error = '[data-testid="melaka-promo__fields__per-product__error__product-is-have-promo-related"]'
        this.confirm_delete_product_popup = 'xpath=/html/body/div[2]/div/div/div/div/div[2]/div[2]/div[2]/button[2]/span'
        this.calendar_endate_icon = 'xpath=/html/body/div/div/div[3]/main/div/div[4]/div/form/div[1]/div[3]/div[2]/div[2]/div/div[1]/div[2]/div/div/div/button'
    
        this.katalog_options_in_droplist = '[data-testid="melaka-promo__field__promotion-location__field__option__catalog"]'
        this.promosi_ongkir = '[data-testid="melaka-promo__option__shipping-discount"]'
        this.promosi_nominal_pembelian_minimum = '[data-testid="melaka-promo__option__minimum-order-sales-amount"]'
        this.promosi_pembelian_khusus = '[data-testid="melaka-promo__option__minimum-product-order-quantity"]'
        this.promosi_pembayaran = '[data-testid="melaka-promo__option__payment-method"]'
        this.promosi_jumlah_pembelian_barang_minimum = '[data-testid="melaka-promo__option__minimum-order-quantity"]'
        this.promosi_choose_nominal_discount = '[data-testid="melaka-promo__radio__promo-reward-type__fixed-amount"]'
        this.promosi_nominal_discount_field = '[data-testid="melaka-promo__input__nominal-discount"]'
        this.promosi_minimum_order_amount_field = '[data-testid="melaka-promo__input__min-order-amount"]'
        this.promosi_max_discount_field = '[data-testid="melaka-promo__input__max-discount"]'
        this.min_nominal_order_shipping_field = '[data-testid="shipment-discount__input__minimum-order"]'
        this.max_discount_shipping_field = '[data-testid="shipment-discount__input__max-discount"]'
        this.popup_konfirmasi_create_promotion = '[data-testid="melaka-vocher__confirmation-modal"]'
        this.popup_konfirmasi_promo_name = '[data-testid="melaka-vocher__confirmation-modal__promotion-name__text__value"]'
        this.popup_konfirmasi_promo_location = '[data-testid="melaka-vocher__confirmation-modal__promotion_location__text__location-value-0"]'
        this.popup_konfirmasi_promo_location_pos = '[data-testid="melaka-vocher__confirmation-modal__promotion-location__text__value"]'
        this.popup_konfirmasi_promo_rules = '[data-testid="melaka-vocher__confirmation-modal__promotion-rule__text__value"]'
        this.popup_konfirmasi_promo_aktivasi = '[data-testid="melaka-vocher__confirmation-modal__promotion-activation__text__value"]'
        this.popup_konfirmasi_promo_min_order = '[data-testid="melaka-vocher__confirmation-modal__promotion-order-nominal__text__value"]'
        this.popup_konfirmasi_promo_max_disc = '[data-testid="melaka-vocher__confirmation-modal__promotion-shipping-discount__text__value"]'
        this.popup_konfirmasi_simpan_btn = 'xpath=//*[@data-testid="melaka-vocher__confirmation-modal"]//button/span[text()="Simpan"]'
        this.popup_konfirmasi_min_order_schema = '[data-testid="melaka-vocher__confirmation-modal__promotion-minimum-purchase__text__value"]'
        this.semua_produk_button = '[data-testid="melaka-promo__option--minimum_order_quantity"]'
        this.percentage_value_semua_produk_field = '[data-testid="discount-all-products-inputs__input__percentage-discount"]'
        this.fix_amount_value_semua_produk_field = '[data-testid="discount-all-products-inputs__input__nominal-discount"]'
    }

    async setEndDate(){
        await this.page.click(this.calendar_endate_icon, { timeout: 10000 });
        await this.page.keyboard.press('1'); // Simulates pressing the "Enter" key
        await this.page.keyboard.press('1'); // Simulates pressing the "Enter" key
        await this.page.keyboard.press('1'); // Simulates pressing the "Enter" key
        await this.page.keyboard.press('1'); // Simulates pressing the "Enter" key
        await this.page.keyboard.press('2'); // Simulates pressing the "Enter" key
        await this.page.keyboard.press('2'); // Simulates pressing the "Enter" key
        await this.page.keyboard.press('2'); // Simulates pressing the "Enter" key
        await this.page.keyboard.press('2'); // Simulates pressing the "Enter" key
        await this.page.keyboard.press('2'); // Simulates pressing the "Enter" key
        await this.page.click(this.calendar_endate_icon, { timeout: 10000 });

        await this.page.keyboard.press('1'); // Simulates pressing the "Enter" key
        await this.page.keyboard.press('1'); // Simulates pressing the "Enter" key
        await this.page.keyboard.press('1'); // Simulates pressing the "Enter" key
        await this.page.keyboard.press('1'); // Simulates pressing the "Enter" key



    }

    async checkErrorDuplicateProductPromotion (){
        await this.page.waitForTimeout(1000);
        var error_duplicate = await this.page.textContent(this.duplicate_product_error);
        console.log(error_duplicate)
        await expect(this.page.locator(this.duplicate_product_error)).toHaveText('Produk sudah digunakan di promosi lainnya, silakan hapus produk & pilih produk lainnya.');
    }

    async deleteScondProduct(){
        await this.page.click(this.checkbox_product_list_in_promosi_perproduct+'>> nth=1', { timeout: 10000 });   
        await this.page.waitForTimeout(2000);     
        await this.page.click(this.pilih_product_button_in_promosi_perproduct+'>> nth=1', { timeout: 10000 });
        await this.page.click(this.confirm_delete_product_popup, { timeout: 10000 });

        
    }

    async setPromoProduct1UsingPercent(promotion_data){
        await this.page.click(this.diskon_persen_field_list_in_promosi_perproduct+'>> nth=0', { timeout: 10000 });        
        await this.page.fill(this.diskon_persen_field_list_in_promosi_perproduct+'>> nth=0', promotion_data.percent);
    }
    async setPromoProduct2UsingNominal(promotion_data){
        await this.page.click(this.diskon_nominal_field_list_in_promosi_perproduct+'>> nth=1', { timeout: 10000 });        
        await this.page.fill(this.diskon_nominal_field_list_in_promosi_perproduct+'>> nth=1', promotion_data.nominal);
    }
    async clickAktifasiManualRadioButton(){
        await this.page.click(this.radio_button_aktifasi_manual, { timeout: 10000 });        
    }
    async clickAktifasiOtomatisRadioButton(){
        await this.page.click(this.radio_button_aktifasi_auto, { timeout: 10000 }); 
    }
    async clickSimpanButton(){
        await this.page.click(this.simpan_button, { timeout: 10000 });
    }

    async inputPromotionname(promotion_data, promotion_create_data){
        await this.page.fill(this.nama_promosi_field, promotion_data.name);
        console.log(promotion_data.name);
        promotion_create_data.name = promotion_data.name;
        
    }

    async pilihChannelPromotionDroplist(){
        await this.page.click(this.lokasi_promosi_droplist);
        await this.page.waitForTimeout(5000);
    }

    async searchChannelInDroplistChannel(promotion_data){
        await this.page.fill(this.search_field_in_promosi_droplist, promotion_data.channel);
    }

    async selectMelakaKasirInRadioBtn(){
        await this.page.click(this.promo_pos_radio_btn, { timeout: 10000 });
    }

    async selectCatalogInDroplist(){
        await this.page.click(this.katalog_options_in_droplist, { timeout: 10000 });
        await this.page.click(this.lokasi_promosi_droplist, { timeout: 10000 });
    }

    async getStartDate(promotion_create_data){
        var createDate = await this.page.inputValue(this.start_date_durasi_promosi);
        console.log(createDate);
        promotion_create_data.start_date = createDate
        console.log(promotion_create_data.start_date);
    }

    async getEndDate(promotion_create_data){
        var endDate = await this.page.inputValue(this.end_date_durasi_promosi);
        console.log(endDate);
        promotion_create_data.end_date = endDate
        console.log(promotion_create_data.end_date);
    }
    async selectPilihSemuaHariCheckbox(){
        await this.page.click(this.semua_hari_checkbox, { timeout: 10000 });
    }
    async getStartTime(promotion_create_data){
        var start_time = await this.page.inputValue(this.jam_mulai_text_field);
        console.log(start_time);
        promotion_create_data.start_time = start_time
        console.log(promotion_create_data.start_time);
    }
    async getEndTime(promotion_create_data){
        var end_time = await this.page.inputValue(this.jam_berakhir_text_field);
        console.log(end_time);
        promotion_create_data.end_time = end_time
        console.log(promotion_create_data.end_time);
    }
    
    async ClickPilihProductButton(){
        await this.page.click(this.pilih_product_button_in_promosi_perproduct, { timeout: 10000 });
    }

    async searchProduct1InPopupProduct(promotion_data){
        await this.page.waitForTimeout(500);
        await this.page.fill(this.nama_promosi_field, promotion_data.product1);
        await this.page.waitForTimeout(1000);
        var ProductName =  await this.page.textContent(this.produc_name_in_list_popup_add_produt);
        console.log(ProductName);
        await this.page.waitForTimeout(3000);
        await expect(this.page.locator(this.produc_name_in_list_popup_add_produt)).toHaveText(promotion_data.product1, { timeout: 5000 });
    }

    async searchProduct2InPopupProduct(promotion_data){
        await this.page.waitForTimeout(500);

        const currentValue = await this.page.inputValue(this.nama_promosi_field);

        // Clear the text field using backspace key presses
        for (let i = 0; i < currentValue.length; i++) 
        {
        await this.page.keyboard.press('Backspace');
        }

        await this.page.fill(this.nama_promosi_field, promotion_data.product2);
        await this.page.waitForTimeout(3000);
        await expect(this.page.locator(this.produc_name_in_list_popup_add_produt)).toHaveText(promotion_data.product2, { timeout: 5000 });
    }

    async getInfoProduct1(create_data){
        await this.page.waitForTimeout(500);
        var harga_product_1 = await this.page.textContent(this.harga_product_in_list_popup_add_produt);
        var sku_product_1 = await this.page.textContent(this.sku_product_in_list_popup_add_produt);
        var stock_product_1 = await this.page.textContent(this.stock_product_in_list_popup_add_produt);

        create_data.harga_product_1 = harga_product_1
        create_data.sku_product_1 = sku_product_1
        create_data.stock_product_1 = stock_product_1
    }
    async getInfoProduct2(create_data){
        await this.page.waitForTimeout(500);
        var harga_product_2 = await this.page.textContent(this.harga_product_in_list_popup_add_produt);
        var sku_product_2 = await this.page.textContent(this.sku_product_in_list_popup_add_produt);
        var stock_product_2 = await this.page.textContent(this.stock_product_in_list_popup_add_produt);

        create_data.harga_product_2 = harga_product_2
        create_data.sku_product_2 = sku_product_2
        create_data.stock_product_2 = stock_product_2
    }

    async selectProduct(){
        await this.page.waitForTimeout(500);
        await this.page.click(this.checkbox_poduct_list_in_popup_pilih_sku_produk, { timeout: 10000 });
    }
    async clickPilihDanSimpanInPopupAddProduct(){
        await this.page.waitForTimeout(500);
        await this.page.click(this.pilih_dan_simpan_button_in_popup_pilih_sku_produk, { timeout: 10000 });
    }

    async selectPromotionRule(promotion_create_data){
        await this.page.click(this.aturan_promosi_droplist, { timeout: 10000 });

        if (promotion_create_data.promotion_rules === 'Nominal Pembelian Minimum') {
            await this.page.click(this.promosi_nominal_pembelian_minimum, { timeout: 10000 });
        } 
        if (promotion_create_data.promotion_rules === 'Promo Ongkos Kirim') {
            await this.page.click(this.promosi_ongkir, { timeout: 10000 });
        } 
        if (promotion_create_data.promotion_rules === 'Pembelian Produk Khusus') {
            await this.page.click(this.promosi_pembelian_khusus, { timeout: 10000 });
        }  
        if (promotion_create_data.promotion_rules === 'Promo Pembayaran') {
            await this.page.click(this.promosi_pembayaran, { timeout: 10000 });
        }  
        if (promotion_create_data.promotion_rules === 'Jumlah Pembelian Barang Minimum') {
            await this.page.click(this.promosi_jumlah_pembelian_barang_minimum, { timeout: 10000 });
        } 
        if (promotion_create_data.promotion_rules === 'Promosi Per Produk') {
            await this.page.click(this.promosi_perproduk, { timeout: 10000 });
        } 

        console.log("Promosi Rules = " + promotion_create_data.promotion_rules);
    }

    async chooseNominalDiscount(){
        await this.page.click(this.promosi_choose_nominal_discount)
    }

    async inputNominalDiscount(promotion_create_data){
        await this.page.fill(this.promosi_nominal_discount_field, promotion_create_data.discount_value);
    }

    async inputMinPembelian(promotion_create_data){
        await this.page.fill(this.promosi_minimum_order_amount_field, promotion_create_data.min_nominal_order_schema);
    }

    async inputMinNominalOrderShipping(promotion_create_data){
        await this.page.fill(this.min_nominal_order_shipping_field, promotion_create_data.min_nominal_order);
        console.log("Min nominal order: "+promotion_create_data.min_nominal_order);
        
    }

    async inputMaxDiscountShipping(promotion_create_data) {
        await this.page.fill(this.max_discount_shipping_field, promotion_create_data.max_discount);
        console.log("Min nominal order: "+promotion_create_data.min_nominal_order);
    }

    async validatePopupKonfirmastiCreatePromotion(promotion_create_data, promotion_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP validatePopupKonfirmastiCreatePromotion-----");
        console.log("=========================================");
        
        await this.page.waitForTimeout(2000);

        await this.page.textContent(this.popup_konfirmasi_create_promotion);

        var popup_konfirmasi_promo_name = await this.page.textContent(this.popup_konfirmasi_promo_name);
        expect(promotion_create_data.name).toEqual(popup_konfirmasi_promo_name);

        if(promotion_data.channel === 'Melaka kasir'){
            var popup_konfirmasi_promo_location_pos = await this.page.textContent(this.popup_konfirmasi_promo_location_pos);
            expect(popup_konfirmasi_promo_location_pos).toContain(promotion_data.channel);
        }else{
            var popup_konfirmasi_promo_location = await this.page.textContent(this.popup_konfirmasi_promo_location);
            expect(popup_konfirmasi_promo_location).toContain(promotion_data.channel);
        }
        
        var popup_konfirmasi_promo_rules = await this.page.textContent(this.popup_konfirmasi_promo_rules);
        expect(promotion_create_data.promotion_rules).toEqual(popup_konfirmasi_promo_rules);

        var popup_konfirmasi_promo_aktivasi = await this.page.textContent(this.popup_konfirmasi_promo_aktivasi);
        expect(promotion_create_data.aktivasi_promosi).toEqual(popup_konfirmasi_promo_aktivasi);
        
        if (promotion_create_data.hasOwnProperty('min_nominal_order') && promotion_create_data.min_nominal_order){
            var popup_konfirmasi_promo_min_order = await this.page.textContent(this.popup_konfirmasi_promo_min_order);
            var popup_konfirmasi_promo_min_order_number = popup_konfirmasi_promo_min_order.replace(/[^\d]/g, '');
            expect(promotion_create_data.min_nominal_order).toEqual(popup_konfirmasi_promo_min_order_number);
        }
        if (promotion_create_data.hasOwnProperty('min_nominal_order_schema') && promotion_create_data.min_nominal_order_schema){
            var popup_konfirmasi_promo_min_order_schema = await this.page.textContent(this.popup_konfirmasi_min_order_schema);
            var popup_konfirmasi_promo_min_order_schema_number = popup_konfirmasi_promo_min_order_schema.replace(/[^\d]/g, '');
            expect(promotion_create_data.min_nominal_order_schema).toEqual(popup_konfirmasi_promo_min_order_schema_number);
        }
        else{
            console.log("Promotion tidak memiliki value min_nominal_order");
        }

        if (promotion_create_data.hasOwnProperty('max_discount') && promotion_create_data.max_discount){
            var popup_konfirmasi_promo_max_disc = await this.page.textContent(this.popup_konfirmasi_promo_max_disc);
            var popup_konfirmasi_promo_max_disc_number = popup_konfirmasi_promo_max_disc.replace(/[^\d]/g, '');
            expect(promotion_create_data.max_discount).toEqual(popup_konfirmasi_promo_max_disc_number);
        }
        if (promotion_create_data.hasOwnProperty('max_discount_schema') && promotion_create_data.max_discount_schema){
            var popup_konfirmasi_promo_max_disc_schema = await this.page.textContent(this.popup_konfirmasi_max_disc_schema);
            var popup_konfirmasi_promo_max_disc_schema_number = popup_konfirmasi_promo_max_disc_schema.replace(/[^\d]/g, '');
            expect(promotion_create_data.max_discount_schema).toEqual(popup_konfirmasi_promo_max_disc_schema_number);
        }
        else{
            console.log("Promotion tidak memiliki value max_discount");
        }
    }

    async clickSimpanButtonOnPopupKonfirmasi(){
        await this.page.click(this.popup_konfirmasi_simpan_btn);
    }

    async chooseSemuaProduk(){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP chooseSemuaProduk In Promo Creation page-----");
        console.log("=========================================");

        await this.page.waitForTimeout(1000);
        await this.page.click(this.semua_produk_button, { timeout: 10000 });
    }

    async inputPercentageValueInSemuaProduk(promotion_data){
        await this.page.waitForTimeout(2000);
        await this.page.fill(this.percentage_value_semua_produk_field, promotion_data.percent);
    }

    async inputFixAmountValueInSemuaProduk(promotion_data){
        await this.page.waitForTimeout(2000);
        await this.page.fill(this.fix_amount_value_semua_produk_field, promotion_data.nominal);
    }

    async validateErrorDuplicateActivePromotion(){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP validateErrorDuplicateActivePromotion-----");
        console.log("=========================================");

        //error ini muncul ketika monca membuat promosi product di catalog yang sama dan periode yang sama dengan promosi product yang masih aktif    
        await this.page.waitForTimeout(1000);
        const errorMessage = 'Promosi tidak dapat disimpan karena ada promo produk yg aktif di katalog yg sama.';
        const snackbar = this.page.locator(`text=${errorMessage}`);

        const isVisible = await snackbar.isVisible();
        if (isVisible) {
            console.log('Snackbar muncul:', errorMessage);
            await expect(snackbar).toHaveText(errorMessage);
        } else {
            throw new Error('Snackbar tidak muncul');
        }
    }
}
module.exports = {PromosiMelaka_CreatePage};