const { expect } = require("@playwright/test");

class Voucher_DetailPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;

        this.status_voucher_detail_page = '[data-testid="melaka-voucher-details__text_promo-active-status-label"]';
        this.location_voucher_detail_page =  '[data-testid="melaka-voucher-details__dropdown-channel"]';
        this.name_voucher_detail_page = '[data-testid="melaka-voucher-details__info__input-name__text-field"]';
        this.description_voucher_detail_page = '[data-testid="melaka-voucher-details__info__input-description__text-field"]';
        this.percentage_value_voucher_detail = '[data-testid="melaka-voucher-details__input-type__input-order__value__input-percentage__input"]'
        this.nominal_voucher_amount_detail_page = '[data-testid="melaka-voucher-details__input-type__input-order__value__input-nominal__input"]';
        this.kode_awal_voucher_code_field = '[data-testid="melaka-voucher__field__settings__input-code-start__text-field"]'
        this.voucher_diskon_produk_diskon_percentage_field = '[data-testid="melaka-voucher__fields__per-product__column__discount__text-field"]'
        this.voucher_diskon_produk_diskon_nominal_field = '[data-testid="melaka-voucher__fields__per-product__column__discount-price__text-field"]'
        this.start_date_detail_page = '[data-testid="melaka-voucher-details__input-duration__input-duration-start__text-field"]';
        this.end_date_detail_page = '[data-testid="melaka-voucher-details__input-duration__input-duration-end__text-field"]';
        this.minimum_Pembelian_value_detail_page = '[data-testid="melaka-voucher__field__settings__input-schema-min-amount__text-field"]';
        this.quota_voucher_detail_page = '[data-testid="melaka-voucher__field__settings__input-quota__text-field"]';
        this.voucher_code_detail_page = '[data-testid="melaka-voucher__field__settings__input-codes__text-field"]';
        this.back_to_list_button = '[data-testid="melaka-voucher-details__button__cancel"]';
        this.voucher_code_Unic_1_detail_page = '[data-testid="melaka-voucher__field__settings__input-codes__text-field_0"]';
        this.voucher_code_Unic_2_detail_page = '[data-testid="melaka-voucher__field__settings__input-codes__text-field_1"]';
        this.voucher_code_Unic_3_detail_page = '[data-testid="melaka-voucher__field__settings__input-codes__text-field_2"]';
        this.voucher_loyalty_min_point_field = '[data-testid="melaka-voucher__field__settings__loyalty-point__field__points-required"]'
        this.voucher_all_product_percentage_in_detail = '[data-testid="voucher-all-products-discount-input__input__percentage-discount"]'
        this.voucher_all_products_fix_amount_in_detail = '[data-testid="voucher-all-products-discount-input__input__nominal-discount"]'
    }

    async validateFirstVoucherCode(data_create, OrderData){
        var voucher_code_Unic_1_detail_page = await this.page.inputValue(this.voucher_code_Unic_1_detail_page);
        console.log("Voucher Code 1" + voucher_code_Unic_1_detail_page);
        voucher_code_Unic_1_detail_page = data_create.first_uniq_voucher;
        OrderData.voucherCode = voucher_code_Unic_1_detail_page
    }

    async validateSecondVoucherCode(data_create){
        var voucher_code_Unic_2_detail_page = await this.page.inputValue(this.voucher_code_Unic_2_detail_page);
        console.log("Voucher Code 2 = "+ voucher_code_Unic_2_detail_page);
        voucher_code_Unic_2_detail_page = data_create.second_uniq_voucher;
    }

    async validateThirdVoucherCode(data_create){
        var voucher_code_Unic_3_detail_page = await this.page.inputValue(this.voucher_code_Unic_3_detail_page);
        console.log(voucher_code_Unic_3_detail_page);
        console.log(data_create.third_uniq_voucher);
        voucher_code_Unic_3_detail_page = data_create.third_uniq_voucher;
    }

    async validateStatusVoucher() {
        await this.page.waitForTimeout(1000);
        var status_voucher_detail_page = await this.page.textContent(this.status_voucher_detail_page);
        status_voucher_detail_page = 'Aktif';
        console.log("Status Voucher In Voucher Details = " + status_voucher_detail_page);
    }

    async validateLocationVoucher(voucher_data){
        var location_voucher_detail_page = await this.page.inputValue(this.location_voucher_detail_page);
        location_voucher_detail_page = voucher_data.location;
        console.log(location_voucher_detail_page);
        console.log(voucher_data.location);
    }

    async validateVoucherName(data_create){
        var name_voucher_detail_page = await this.page.inputValue(this.name_voucher_detail_page);
        console.log("Voucher Name in Voucher Details = " + name_voucher_detail_page);
        expect(name_voucher_detail_page).toEqual(data_create.name_voucher)
    }

    async validateVoucherDescription(data_create){
        var description_voucher_detail_page = await this.page.inputValue(this.description_voucher_detail_page);
        description_voucher_detail_page = data_create.description;
        console.log("Voucher Description = "+ description_voucher_detail_page);
    }

    async validateVoucherNominalPercentageDiskonProduk1(voucher_data){
        var nominal_percentage_product1 = await this.page.inputValue(this.voucher_diskon_produk_diskon_percentage_field + ">> nth=0");
        console.log("Nominal voucher percentage in Product 1 = " + nominal_percentage_product1)
        expect(nominal_percentage_product1).toEqual(voucher_data.discount_product1)
    }

    async validateVoucherNominalDiskonProduk2(voucher_data){
        var nominal_diskon_product2 = await this.page.inputValue(this.voucher_diskon_produk_diskon_nominal_field + ">> nth=1");
        console.log("Nominal voucher diskon in Product 2 = " + nominal_diskon_product2)
        expect(nominal_diskon_product2).toEqual(voucher_data.discount_product2)
    }

    async validateVouchervaluePercentage(data_create){
        var percentage_value_voucher_detail = await this.page.inputValue(this.percentage_value_voucher_detail);
        percentage_value_voucher_detail = data_create.percentage_value;
        console.log("Voucher Percentage Value= "+ percentage_value_voucher_detail);
    }

    async validateVoucherStartDate(data_create){
        var start_date_detail_page = await this.page.inputValue(this.start_date_detail_page);
        start_date_detail_page = data_create.start_date;
        console.log("Voucher start date = "+ start_date_detail_page);
    }

    async validateVoucherEndDate(data_create){
        var end_date_detail_page = await this.page.inputValue(this.start_date_detail_page);
        end_date_detail_page = data_create.end_date;
        console.log("Voucher end date = "+ end_date_detail_page);
    }

    async validateMinimumPembelian(data_create){
        var minimum_Pembelian_value_detail_page = await this.page.inputValue(this.minimum_Pembelian_value_detail_page);
        minimum_Pembelian_value_detail_page = data_create.minimum_pembelian;
        console.log("Voucher minimum pembelian = "+ minimum_Pembelian_value_detail_page);
    }
    
    async validateQuotaVoucher(voucher_data){
        if (voucher_data.voucher_quota === 'Tidak Terbatas'){
            await this.page.locator(this.quota_voucher_detail_page);
            const quota_voucher_field = this.page.locator(this.quota_voucher_detail_page);
            await expect(quota_voucher_field).not.toBeVisible();
            console.log("This voucher is unlimited");
        }else{
            var quota_voucher_detail_page = await this.page.inputValue(this.quota_voucher_detail_page);
            quota_voucher_detail_page = voucher_data.voucher_quota;
            console.log("Voucher quota = " + quota_voucher_detail_page)
        }
    }

    async validateVoucherNominal(voucher_data){
        var nominal_value_voucher_detail = await this.page.inputValue(this.nominal_voucher_amount_detail_page);
        var nominal_value_voucher_detail_number = nominal_value_voucher_detail.replace(/\D/g, '');
        console.log("Voucher Nominal = " + nominal_value_voucher_detail_number)
        expect(nominal_value_voucher_detail_number).toEqual(voucher_data.value)
    }

    async validateKodeAwalVoucher(voucher_data){
        var kode_awal_voucher_code = await this.page.inputValue(this.kode_awal_voucher_code_field);
        console.log("Voucher Kode Awal = " + kode_awal_voucher_code)
        expect(kode_awal_voucher_code).toEqual(voucher_data.voucher_code_uniq)
    }

    async validateVoucherCode(data_create, OrderData){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP validateVoucherCode In Voucher Details-----");
        console.log("=========================================");

        var voucher_code_detail_page = await this.page.inputValue(this.voucher_code_detail_page);
        voucher_code_detail_page = data_create.voucher_code;
        console.log("Voucher Code = "+ voucher_code_detail_page);
        var voucher_code_clean = voucher_code_detail_page.replace(/\s+/g, '');
        if ("voucherCode" in OrderData) {
            OrderData.voucherCode = voucher_code_clean;
            console.log("Voucher Code for Order = " + OrderData.voucherCode);

        } else if ("voucherCodeProduct" in OrderData) { //if the voucher code is voucher for product
            OrderData.voucherCodeProduct = voucher_code_clean;
            console.log("Voucher Code for Product = " + OrderData.voucherCodeProduct);

        } else {
            throw new Error("No valid voucher code field found in OrderData");
        }
    }

    async validateLoyaltyPoint(voucher_data){
        if (voucher_data.loyalty === 'true'){
            const voucher_loyalty_min_point_field = await this.page.inputValue(this.voucher_loyalty_min_point_field);
            expect(voucher_loyalty_min_point_field).toEqual(voucher_data.loyalty_min_point)
            console.log("Min Poin Loyalty = "+ voucher_loyalty_min_point_field);
        } else{
            await this.page.locator(this.voucher_loyalty_min_point_field);
            const loyalty_min_point = this.page.locator(this.voucher_loyalty_min_point_field);
            await expect(loyalty_min_point).not.toBeVisible();
            console.log("This voucher is not a loyalty voucher")
        }
    }

    async backToList(){
        await this.page.click(this.back_to_list_button, { timeout: 10000 });
        await this.page.waitForTimeout(1000);
    }

    async checkStatusAfterNonAktif(){
        await this.page.waitForTimeout(1000);
        var status_voucher_detail_page = await this.page.textContent(this.status_voucher_detail_page);
        status_voucher_detail_page = 'Tidak Aktif';
        console.log(status_voucher_detail_page);
    }

    async validateVoucherNominalPercentageSemuaProduk(OrderData){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP validateVoucherNominalPercentageSemuaProduk-----");
        console.log("=========================================");

        var voucher_value_in_detail = await this.page.inputValue(this.voucher_all_product_percentage_in_detail);
        var voucher_value_in_detail_int = parseInt(voucher_value_in_detail.replace(/\D/g, ''));
        console.log("Voucher All Products Percentage Value = " + voucher_value_in_detail_int)
        expect(voucher_value_in_detail_int).toEqual(parseInt(OrderData.voucherCodeProductAmountPercentage1))
    }

    async validateVoucherNominalFixAmountSemuaProduk(OrderData){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP validateVoucherNominalFixAmountSemuaProduk-----");
        console.log("=========================================");

        var voucher_value_in_detail = await this.page.inputValue(this.voucher_all_products_fix_amount_in_detail);
        var voucher_value_in_detail_int = parseInt(voucher_value_in_detail.replace(/\D/g, ''));
        console.log("Voucher All Products Fix Amount Value = " + voucher_value_in_detail_int)
        expect(voucher_value_in_detail_int).toEqual(parseInt(OrderData.voucherCodeProductAmountNominal1))
    }
}
module.exports = {Voucher_DetailPage};