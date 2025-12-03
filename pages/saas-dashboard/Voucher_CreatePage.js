const { expect } = require("@playwright/test");

class Voucher_CreatePage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;

        this.voucher_location_droplist = '[data-testid="melaka-voucher__field__field__promotion-location__dropdown"]';
        this.search_field_in_voucher_droplist = '[data-testid="melaka-voucher__field__field__promotion-location__input__search-field"]'
        this.katalog_options_in_droplist = '[data-testid="melaka-voucher__field__field__promotion-location__field__option__catalog"]'
        this.voucher_location_kasir = '[data-testid="melaka-voucher__field__field__promotion-location__field__option__melaka-cashier"]';
        this.voucher_name = '[data-testid="melaka-voucher__field__info__input-name__text-field"]';
        this.voucher_description = '[data-testid="melaka-voucher__field__info__input-description__text-field"]';
        this.voucher_percentage_radiobutton = '[data-testid="melaka-voucher__field__input-type__input-order__percentage__radio"]';
        this.voucher_percentage_value_field = '[data-testid="melaka-voucher__field__input-type__input-order__value__input-percentage__input"]';
        this.voucher_diskon_order_radiobutton = '[data-testid="melaka-voucher__field__input-type__radio-order"]'
        this.voucher_diskon_produk_radiobutton = '[data-testid="melaka-voucher__field__input-type__radio-product"]'
        this.voucher_diskon_pilih_produk_button = '[data-testid="melaka-voucher__fields__per-product__button__select-product"]'
        this.voucher_diskon_produk_popup_pilih_produk = '[data-testid=""]'
        this.voucher_diskon_produk_search_field = '[data-testid="__input__search"]'
        this.voucher_diskon_produk_select_checkbox = 'xpath= //input[@data-testid="__checkbox__choose-sku-popup-product-checkbox"]'
        this.voucher_diskon_produk_simpan_button = '[data-testid="__button__choose-sku-popup-save"]'
        this.voucher_diskon_produk_diskon_percentage_field = '[data-testid="melaka-voucher__fields__per-product__column__discount__text-field"]'
        this.voucher_diskon_produk_diskon_nominal_field = '[data-testid="melaka-voucher__fields__per-product__column__discount-price__text-field"]'
        this.voucher_nominal_radiobutton = '[data-testid="melaka-voucher__field__input-type__input-order__nominal__radio"]';
        this.voucher_nominal_input_field = '[data-testid="melaka-voucher__field__input-type__input-order__value__input-nominal__input"]';
        this.kode_awal_voucher_code_field = '[data-testid="melaka-voucher__field__settings__input-code-start__text-field"]'
        this.maximun_potongan_voucher_togle = '[data-testid="melaka-voucher__field__input-type__input-order__input-maximum__toggle"]';
        this.potongan_voucher_field = 'xpath=(//*[@data-testid="melaka-voucher__field__input-type__input-order__value__input-nominal__input"])[2]';
        this.callendar_start_date= '[data-testid="melaka-voucher__field__input-duration__input-duration-start__text-field"]';
        this.callendar_start_date_error = '[data-testid="melaka-voucher__field__value__input-duration-start__text-field__error"]';
        this.callendar_end_date= '[data-testid="melaka-voucher__field__input-duration__input-duration-end__text-field"]';
        this.callendar_end_date_error = '[data-testid="melaka-voucher__field__value__input-duration-end__text-field__error"]';
        this.minimum_pembelian_field = '[data-testid="melaka-voucher__field__settings__input-schema-min-amount__text-field"]';
        this.manual_code_serupa_radiobuton = '[data-testid="melaka-voucher__field__settings__input-code-multi-use-manual__radio"]';
        this.manual_unique_code_radiobutton = '[data-testid="melaka-voucher__field__settings__input-code-single-use-manual__radio"]';
        this.otomatis_uniq_code_radiobutton = '[data-testid="melaka-voucher__field__settings__input-code-single-use-auto__radio"]';
        this.voucher_terbatas_radiobutton = '[data-testid="melaka-voucher__field__settings__input-code-limited__radio"]';
        this.voucher_tidak_terbatas_radiobutton = '[data-testid="melaka-voucher__field__settings__input-code-unlimited__radio"]';
        this.quota_voucher_field = '[data-testid="melaka-voucher__field__settings__input-quota__text-field"]';
        this.voucher_code_field = '[data-testid="melaka-voucher__field__settings__input-codes__text-field"]';
        this.kembali_button = '[data-testid="melaka-voucher__field__button__cancel"]';
        this.simpan_button = '[data-testid="melaka-voucher__field__button__submit"]';
        this.error_voucher_duplicate = '[data-testid="melaka-voucher__field__settings__input-codes__text-field__error"]';
        this.error_voucher_duplicate_in_uniq_voucher_vield = '[data-testid="melaka-voucher__field__settings__input-codes__text-field_0__error"]';
        this.code_uniq_voucher_input_field_1 = '[data-testid="melaka-voucher__field__settings__input-codes__text-field_0"]';
        this.code_uniq_voucher_input_field_2 = '[data-testid="melaka-voucher__field__settings__input-codes__text-field_1"]';
        this.code_uniq_voucher_input_field_3 = '[data-testid="melaka-voucher__field__settings__input-codes__text-field_2"]';
        this.error_duplicate_uniq_voucher_code_1 = '[data-testid="melaka-voucher__field__settings__input-codes__text-field_0__error"]';
        this.error_duplicate_uniq_voucher_code_2= '[data-testid="melaka-voucher__field__settings__input-codes__text-field_1__error"]';
        this.error_duplicate_uniq_voucher_code_3= '[data-testid="melaka-voucher__field__settings__input-codes__text-field_2__error"]';
        this.error_snacbar_create_voucher =  '[data-testid="melaka-voucher__snackbar__create-voucher-failed__message"]';
        this.error_nama_voucher_field = '[data-testid="melaka-voucher__field__info__input-name__text-field__error"]';
        this.confirmation_modal_create_voucher = '[data-testid="save-voucher-confirmation-modal"]'
        this.voucher_name_in_modal = '[data-testid="save-voucher-confirmation-modal__voucher-name__text__value"]'
        this.voucher_location_in_modal = '[data-testid="undefined__list-item__voucher-location"]'
        this.voucher_value_in_modal = '[data-testid="save-voucher-confirmation-modal__voucher-value"]'
        this.voucher_quota_in_modal = '[data-testid="save-voucher-confirmation-modal__voucher-quota__text__value"]'
        this.voucher_tipe_in_modal = '[data-testid="save-voucher-confirmation-modal__voucher-type__text__value"]'
        this.voucher_minimum_order_in_modal = '[data-testid="save-voucher-confirmation-modal__voucher-minimum-purchase__text__value"]'
        this.simpan_button_in_modal = '[data-testid="save-voucher-confirmation-modal__button__save"]'
        this.voucher_loyalty_point_toggle = '[data-testid="melaka-voucher__field__settings__loyalty-point__toggle"]'
        this.voucher_loyalty_min_point_field = '[data-testid="melaka-voucher__field__settings__loyalty-point__field__points-required"]'
        this.tipe_voucher_semua_produk = '[data-testid="voucher-product-discount-selection__option--minimum_order_quantity"]'
        this.voucher_percentage_all_products_field = '[data-testid="voucher-all-products-discount-input__input__percentage-discount"]'
        this.voucher_fix_amount_all_products_field = '[data-testid="voucher-all-products-discount-input__input__nominal-discount"]'
    }

    async errorSameNameVoucher(){
        await this.page.waitForTimeout(500);
        var error_nama_voucher_field = await this.page.textContent(this.error_nama_voucher_field);
        console.log(error_nama_voucher_field)
        await expect(this.page.locator(this.error_nama_voucher_field)).toHaveText('Nama Voucher ini telah dipakai di promosi sebelumnya.', { timeout: 5000 });
  
    }

    async failVoucherCreateSnacBarDisplayed(){
        await this.page.waitForTimeout(500);
        var error_snacbar_create_voucher = await this.page.textContent(this.error_snacbar_create_voucher);
        console.log(error_snacbar_create_voucher)
        await expect(this.page.locator(this.error_snacbar_create_voucher)).toHaveText('Pembuatan voucher gagal, silakan coba lagi!', { timeout: 5000 });
    }

    async inputExistingName(voucher_data){
        await this.page.fill(this.voucher_name, voucher_data.existing_name);
        console.log(voucher_data.name);
    }

    async inputThirdVoucherUniqCode(voucher_data, data_create){
        await this.page.click(this.code_uniq_voucher_input_field_3, { timeout: 10000 });
        var code3 = voucher_data.voucher_code_uniq+'3'
        console.log(code3);
        await this.page.fill(this.code_uniq_voucher_input_field_3, code3);
        data_create.third_uniq_voucher = code3;
    }

    async inputScondVoucherUniqCode(voucher_data, data_create){
        await this.page.click(this.code_uniq_voucher_input_field_2, { timeout: 10000 });
        var code2 = voucher_data.voucher_code_uniq+'2'
        console.log(code2);
        await this.page.fill(this.code_uniq_voucher_input_field_2, code2);
        data_create.second_uniq_voucher = code2;
    }

    async inputThirdVoucherUsingAlreadyExist(voucher_data){
        await this.page.click(this.code_uniq_voucher_input_field_3, { timeout: 10000 });
        await this.page.fill(this.code_uniq_voucher_input_field_3, voucher_data.Exis_code);
    }

    async validateVoucherCodeErrorAlreadyExistThirdRow(){
        var error_duplicate_uniq_voucher_code_3 = await this.page.textContent(this.error_duplicate_uniq_voucher_code_3);
        console.log(error_duplicate_uniq_voucher_code_3);
        await expect(this.page.locator(this.error_duplicate_uniq_voucher_code_3)).toHaveText('Kode Voucher ini telah dipakai di promosi sebelumnya.', { timeout: 5000 });
    }

    async inputFirstVoucherUniqCode(voucher_data, data_create){
        await this.page.click(this.code_uniq_voucher_input_field_1, { timeout: 10000 });
        var code1 = voucher_data.voucher_code_uniq+'1'
        console.log(code1);
        await this.page.fill(this.code_uniq_voucher_input_field_1, code1);
        data_create.first_uniq_voucher = code1;
    }

    async inputFirstVoucherUniqCodeduplicate(voucher_data, data_create){
        await this.page.click(this.code_uniq_voucher_input_field_1, { timeout: 10000 });
        var code1 = voucher_data.first_uniq_voucher
        console.log(code1);
        await this.page.fill(this.code_uniq_voucher_input_field_1, code1);
        data_create.first_uniq_voucher = code1;
    }

    async inputSecondVoucherUniqCodeUsingSameWithFirstCode(voucher_data){
        await this.page.click(this.code_uniq_voucher_input_field_2, { timeout: 10000 });
        await this.page.fill(this.code_uniq_voucher_input_field_2, voucher_data.first_uniq_voucher);
    }

    async validateDuplicateVoucherCodeErrorInSecondRow(){
        var error_duplicate_uniq_voucher_code_2 = await this.page.textContent(this.error_duplicate_uniq_voucher_code_2);
        console.log(error_duplicate_uniq_voucher_code_2);
        await expect(this.page.locator(this.error_duplicate_uniq_voucher_code_2)).toHaveText('Kode voucher tidak boleh duplikat', { timeout: 5000 });

    }

    async inputThirdVoucherUniqCodeWithWrongVoucherFormat(voucher_data){
        await this.page.click(this.code_uniq_voucher_input_field_3, { timeout: 10000 });
        await this.page.fill(this.code_uniq_voucher_input_field_3, voucher_data.wrong_voucher_code);
    }

    async validateVoucherCodeErrorUsingSpaceInThirdRow(){
        var error_duplicate_uniq_voucher_code_3 = await this.page.textContent(this.error_duplicate_uniq_voucher_code_3);
        console.log(error_duplicate_uniq_voucher_code_3);
        await expect(this.page.locator(this.error_duplicate_uniq_voucher_code_3)).toHaveText('Kode voucher tidak dapat memakai spasi.', { timeout: 5000 });

    }

    async inputQuotaVoucherUniqCOde(voucher_data, data_create){
        await this.page.click(this.quota_voucher_field, { timeout: 10000 });
        await this.page.fill(this.quota_voucher_field, voucher_data.voucher_quota);
        await this.page.locator(this.quota_voucher_field).press("Enter")
        await this.page.waitForTimeout(1000);
        data_create.voucher_quota = voucher_data.voucher_quota;
    }

    async inputEksistingVoucherCodeInUniqCode(voucher_data){
        await this.page.click(this.code_uniq_voucher_input_field_1, { timeout: 10000 });
        await this.page.fill(this.code_uniq_voucher_input_field_1, voucher_data.voucher_code);
    }

    async choiceMaxPotonganTogle(){
        await this.page.click(this.maximun_potongan_voucher_togle, { timeout: 10000 });
    }

    async validateDuplicateVoucherUniqCodeSection(){
        var error_voucher_duplicate_in_uniq_voucher_vield = await this.page.textContent(this.error_voucher_duplicate_in_uniq_voucher_vield);

        await expect(this.page.locator(this.error_voucher_duplicate_in_uniq_voucher_vield)).toHaveText('Kode Voucher ini telah dipakai di promosi sebelumnya.', { timeout: 5000 });

        console.log(error_voucher_duplicate_in_uniq_voucher_vield);
    }

    async setMaxPotongan(voucher_data, data_create){
        await this.page.fill(this.potongan_voucher_field, voucher_data.Maksimum_potongan);
        data_create.Maksimum_potongan = voucher_data.Maksimum_potongan
    }

    async choiceUnlimitedVoucherQuota(){
        await this.page.click(this.voucher_tidak_terbatas_radiobutton, { timeout: 10000 });
    }

    async choiceUniqCodeManual(){
        await this.page.click(this.manual_unique_code_radiobutton, { timeout: 10000 });
    }
    
    async chooseUniqCodeOtomatis(){
        await this.page.click(this.otomatis_uniq_code_radiobutton, { timeout: 10000 });
    }

    async inputKodeAwalVoucher(voucher_data){
        await this.page.fill(this.kode_awal_voucher_code_field, voucher_data.voucher_code_uniq)
    }

    async choiceVoucherLocation(voucher_data) {
        await this.page.click(this.voucher_location_droplist, { timeout: 10000 });
        if(voucher_data.location = 'kasir')
        {
            await this.page.click(this.voucher_location_kasir, { timeout: 10000 });
            await this.page.click(this.voucher_name, { timeout: 10000 }); // just for close droplist and set in droplist location, will followup to dhoni
        }
        else
        {
            console.log(voucher_data.location);
        }
        await this.page.waitForTimeout(1000);
        var voucherLocation = await this.page.inputValue(this.voucher_location_droplist);
        console.log(voucherLocation);
        await expect(voucherLocation).toEqual('Melaka Kasir', { timeout: 5000 });

        console.log(voucherLocation);
    }

    async inputVoucherName(voucher_data, data_create){
        await this.page.fill(this.voucher_name, voucher_data.name);
        console.log(voucher_data.name);
        data_create.name_voucher = voucher_data.name
        console.log(data_create.name_voucher);
    }

    async inputVoucherDescription(voucher_data, data_create){
        await this.page.fill(this.voucher_description, voucher_data.description);
        data_create.description = voucher_data.description;
    }

    async clickTipeVoucherDiskonOrder(){
        await this.page.click(this.voucher_diskon_order_radiobutton, { timeout: 10000 });
    }

    async clickTipeVoucherDiskonProduk(){
        await this.page.click(this.voucher_diskon_produk_radiobutton, { timeout: 10000 });
    }

    async clickPilihProdukBtn(){
        await this.page.click(this.voucher_diskon_pilih_produk_button, { timeout: 10000 });
    }

    async searchProduct1InPopupPilihProduk(voucher_data){
        await this.page.fill(this.voucher_diskon_produk_search_field, voucher_data.product1)
        await this.page.waitForTimeout(2000);
    }

    async searchProduct2InPopupPilihProduk(voucher_data){
        await this.page.fill(this.voucher_diskon_produk_search_field, voucher_data.product2)
        await this.page.waitForTimeout(2000);
    }

    async selectProductInPopupPilihProduk(){
        await this.page.click(this.voucher_diskon_produk_select_checkbox, { timeout: 10000 });
    }

    async clickSimpanBtnInPopupPilihProduk(){
        await this.page.click(this.voucher_diskon_produk_simpan_button, { timeout: 10000 });
    }

    async inputNominalDiskonPercentageInProduct1(voucher_data){
        await this.page.waitForTimeout(2000);
        await this.page.fill(this.voucher_diskon_produk_diskon_percentage_field, voucher_data.discount_product1)
    }

    async inputNominalDiskonInProduct2(voucher_data){
        await this.page.waitForTimeout(2000);
        await this.page.fill(this.voucher_diskon_produk_diskon_nominal_field+">> nth=1", voucher_data.discount_product2)
    }

    async chooseNominalRadioButton(){
        await this.page.click(this.voucher_nominal_radiobutton, { timeout: 10000 });
    }

    async inputNominalDiskon(voucher_data){
        await this.page.fill(this.voucher_nominal_input_field, voucher_data.value)
    }

    async choicePercentageRadioButton(){
        await this.page.click(this.voucher_percentage_radiobutton, { timeout: 10000 });
    }

    async inputPercentageValue(voucher_data, data_create){
        await this.page.fill(this.voucher_percentage_value_field, voucher_data.value);
        data_create.percentage_value = voucher_data.value
    }

    async getStartDate(voucher_data, data_create){
        var startDate = await this.page.inputValue(this.callendar_start_date);
        voucher_data.start_date = startDate;
        console.log(voucher_data.start_date);
        data_create.start_date = voucher_data.start_date;
    }

    async getEndDate(voucher_data, data_create){
        var endDate = await this.page.inputValue(this.callendar_end_date);
        voucher_data.end_date = endDate;
        console.log(voucher_data.end_date);
        data_create.end_date = voucher_data.end_date;
    }

    async chooseEndDate(voucher_data){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP chooseEndDate-----");
        console.log("=========================================");
        await this.page.fill(this.callendar_end_date, voucher_data.end_date);
        console.log(voucher_data.end_date);
    }

    async inputMinimumPembelian(voucher_data, data_create){
        await this.page.waitForTimeout(2000);
        await this.page.fill(this.minimum_pembelian_field, voucher_data.minimum_pembelian_value);
        data_create.minimum_pembelian = voucher_data.minimum_pembelian_value;
    }

    async clickLoyaltyPointVoucherOn(){
        await this.page.click(this.voucher_loyalty_point_toggle, { timeout: 10000 });
    }

    async inputMinimumPoint(voucher_data){
        await this.page.waitForTimeout(2000);
        await this.page.fill(this.voucher_loyalty_min_point_field, voucher_data.loyalty_min_point);
    }

    async choiceCreateSameCode(){
        await this.page.click(this.manual_code_serupa_radiobuton, { timeout: 10000 });
    }

    async choiceLimitedVoucherQuota(){
        await this.page.click(this.voucher_terbatas_radiobutton, { timeout: 10000 });
    }

    async inputVoucherQuota(voucher_data, data_create){
        await this.page.fill(this.quota_voucher_field, voucher_data.voucher_quota);
        data_create.voucher_quota = voucher_data.voucher_quota
    }

    async inputVoucherCode(voucher_data, data_create){
        await this.page.click(this.voucher_code_field, { timeout: 10000 });
        await this.page.fill(this.voucher_code_field, voucher_data.voucher_code);
        data_create.voucher_code = voucher_data.voucher_code;
    }

    async inputEksistingVoucherCode(voucher_data){
        await this.page.click(this.voucher_code_field, { timeout: 10000 });
        await this.page.fill(this.voucher_code_field, voucher_data.voucher_code);
    }

    async validateDuplicateVoucher(){
        var error_voucher_duplicate = await this.page.textContent(this.error_voucher_duplicate);
        await expect(this.page.locator(this.error_voucher_duplicate)).toHaveText('Kode Voucher ini telah dipakai di promosi sebelumnya.', { timeout: 5000 });
        console.log(error_voucher_duplicate);
    }

    async createVoucher(data_create){
        console.log(data_create.name_voucher);
        console.log(data_create.description);
        console.log(data_create.percentage_value);
        console.log(data_create.start_date);
        console.log(data_create.end_date);
        console.log(data_create.minimum_pembelian);
        console.log(data_create.voucher_quota);
        console.log(data_create.voucher_code);
        console.log(data_create.Maksimum_potongan);
        await this.page.click(this.simpan_button, { timeout: 10000 });
    }

    async chooseCatalogLocation(voucher_data){
        await this.page.click(this.voucher_location_droplist);
        await this.page.waitForTimeout(1000); 
        await this.page.fill(this.search_field_in_voucher_droplist, voucher_data.location);
        await this.page.click(this.katalog_options_in_droplist);
        await this.page.click(this.voucher_location_droplist);
    }

    async validateConfirmationModalCreateVoucher(voucher_data, data_create){
        console.log("-----Popup Confirmation Create Voucher-----")
        await this.page.textContent(this.confirmation_modal_create_voucher);

        var voucher_name_in_modal = await this.page.textContent(this.voucher_name_in_modal);
        console.log("Voucher name = " + voucher_name_in_modal)
        expect(voucher_data.name).toEqual(voucher_name_in_modal);

        var voucher_location_in_modal = await this.page.textContent(this.voucher_location_in_modal);
        console.log("Voucher location = " + voucher_location_in_modal)
        expect(voucher_location_in_modal.toLowerCase()).toContain(voucher_data.location.toLowerCase());

        var voucher_quota_in_modal = await this.page.textContent(this.voucher_quota_in_modal);
        console.log("Voucher quota = " + voucher_quota_in_modal)
        expect(voucher_data.voucher_quota).toEqual(voucher_quota_in_modal);

        var voucher_tipe_in_modal = await this.page.textContent(this.voucher_tipe_in_modal);
        console.log("Voucher tipe = " + voucher_tipe_in_modal)
        expect(voucher_data.tipe_voucher).toEqual(voucher_tipe_in_modal);

        var voucher_minimum_order_in_modal = await this.page.textContent(this.voucher_minimum_order_in_modal);
        var voucher_minimum_order_in_modal_number = voucher_minimum_order_in_modal.replace(/\D/g, '');
        console.log("Voucher minimum order = " + voucher_minimum_order_in_modal_number)
        expect(voucher_data.minimum_pembelian_value).toEqual(voucher_minimum_order_in_modal_number);
    }

    async validateVoucherWithMaxDiskonInPopupKonfirmasi(voucher_data){
        var voucher_value_in_modal = await this.page.textContent(this.voucher_value_in_modal);
        let parts = voucher_value_in_modal.split("maks.");

        let discountText = parts[0].trim();
        let discountText_number = discountText.match(/\d+/)[0]; // Ambil angka persentase

        let amountText = parts[1].trim();
        let amountText_number = amountText.replace(/[^\d]/g, ''); // Ambil angka maksimum diskon

        expect(discountText_number).toEqual(voucher_data.value)
        expect(amountText_number).toEqual(voucher_data.Maksimum_potongan)
        console.log("Voucher Value In Confirmation Popup = "+ voucher_value_in_modal)
    }

    async validateVoucherWithoutMaxDiskonInPopupKonfirmasi(voucher_data){
        var voucher_value_in_modal = await this.page.textContent(this.voucher_value_in_modal);
        var voucher_value_in_modal_number = voucher_value_in_modal.replace(/\D/g, '');
        expect(voucher_data.value).toEqual(voucher_value_in_modal_number);
        console.log("Voucher Value In Confirmation Popup = "+ voucher_value_in_modal_number)
    }

    async validateVoucherDiskonProduk1(voucher_data){
        var voucher_value_in_modal = await this.page.textContent(this.voucher_value_in_modal);
        var voucher_value_in_modal_number = voucher_value_in_modal.replace(/\D/g, '');
        expect(voucher_data.discount_product1).toEqual(voucher_value_in_modal_number);
        console.log("Voucher Diskon Produk 1 In Confirmation Popup = "+ voucher_value_in_modal_number)
    }

    async validateVoucherDiskonProdukInPopupKonfirmasi(voucher_data, data_create){
        for (let i = 1; i <= Object.keys(voucher_data).length; i++) {
            let voucher_key = `discount_product${i}`;

            // Cek apakah key ada dalam voucher_data
            if (voucher_data[voucher_key]) {
                // Ambil nilai voucher yang ada pada popup modal
                let voucher_value_in_modal_selector = `${this.voucher_value_in_modal}:nth-of-type(${i})`;
                var voucher_value_in_modal = await this.page.textContent(voucher_value_in_modal_selector);
                var voucher_value_in_modal_number = voucher_value_in_modal.replace(/\D/g, '');

                expect(voucher_data[voucher_key]).toEqual(voucher_value_in_modal_number);
                console.log(`${voucher_key} In Confirmation Popup: ${voucher_value_in_modal_number}`);

                data_create[voucher_key] = voucher_value_in_modal_number;
            }
        }
    }

    async clickSimpanBtnInCreateVoucherModal(){
        await this.page.click(this.simpan_button_in_modal);
        await this.page.waitForTimeout(2000);
    }

    async chooseSemuaProduk(){
        await this.page.waitForSelector(this.tipe_voucher_semua_produk);
        await this.page.click(this.tipe_voucher_semua_produk);
    }

    async inputNominalDiskonPercentageInSemuaProduk(OrderData){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP inputNominalDiskonPercentageInSemuaProduk In Promo Creation page-----");
        console.log("=========================================");

        await this.page.waitForSelector(this.voucher_percentage_all_products_field);
        const voucherAmountString = OrderData.voucherCodeProductAmountPercentage1.toString();
        await this.page.fill(this.voucher_percentage_all_products_field, voucherAmountString)
    }

    async inputNominalDiskonFixAmountInSemuaProduk(OrderData){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP inputNominalDiskonFixAmountInSemuaProduk In Promo Creation page-----");
        console.log("=========================================");
        
        await this.page.waitForSelector(this.voucher_fix_amount_all_products_field);
        const voucherAmountString = OrderData.voucherCodeProductAmountNominal1.toString();
        await this.page.fill(this.voucher_fix_amount_all_products_field, voucherAmountString)
    }
}
module.exports = {Voucher_CreatePage};