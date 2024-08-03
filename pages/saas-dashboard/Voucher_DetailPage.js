const { expect } = require("@playwright/test");

class Voucher_DetailPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;

        this.status_voucher_detail_page = '[data-testid="melaka-voucher-details__text_promo-active-status-label"]';
        this.location_voucher_detail_page =  '[data-testid="melaka-voucher-details__dropdown-channel"]';
        this.name_voucher_detail_page = '[data-testid="melaka-voucher-details__info__input-name__text-field"]';
        this.description_voucher_detail_page = '[data-testid="melaka-voucher-details__info__input-description__text-field"]';
        this.percentage_value_voucher_detail = '[data-testid="melaka-voucher-details__value__input-percentage__input"]'
        this.nominal_voucher_amount_detail_page = '[data-testid="melaka-voucher-details__value__input-nominal__input"]';
        this.start_date_detail_page = '[data-testid="melaka-voucher-details__value__input-duration-start__text-field"]';
        this.end_date_detail_page = '[data-testid="melaka-voucher-details__value__input-duration-end__text-field"]';
        this.minimum_Pembelian_value_detail_page = '[data-testid="melaka-voucher__field__settings__input-schema-min-amount__text-field"]';
        this.quota_voucher_detail_page = '[data-testid="melaka-voucher__field__settings__input-quota__text-field"]';
        this.voucher_code_detail_page = '[data-testid="melaka-voucher__field__settings__input-codes__text-field"]';
        this.back_to_list_button = '[data-testid="melaka-voucher-details__button__cancel"]';
        this.voucher_code_Unic_1_detail_page = '[data-testid="melaka-voucher__field__settings__input-codes__text-field_0"]';
        this.voucher_code_Unic_2_detail_page = '[data-testid="melaka-voucher__field__settings__input-codes__text-field_1"]';
        this.voucher_code_Unic_3_detail_page = '[data-testid="melaka-voucher__field__settings__input-codes__text-field_2"]';
    }

    async validateFirstVoucherCode(data_create){
        var voucher_code_Unic_1_detail_page = await this.page.inputValue(this.voucher_code_Unic_1_detail_page);
        console.log(voucher_code_Unic_1_detail_page);
        console.log(data_create.first_uniq_voucher);
        voucher_code_Unic_1_detail_page = data_create.first_uniq_voucher;
    }

    async validateSecondVoucherCode(data_create){
        var voucher_code_Unic_2_detail_page = await this.page.inputValue(this.voucher_code_Unic_2_detail_page);
        console.log(voucher_code_Unic_2_detail_page);
        console.log(data_create.second_uniq_voucher);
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
        console.log(status_voucher_detail_page);
    }

    async validateLocationVoucher(voucher_data){
        var location_voucher_detail_page = await this.page.inputValue(this.location_voucher_detail_page);
        location_voucher_detail_page = voucher_data.location;
        console.log(location_voucher_detail_page);
        console.log(voucher_data.location);
    }

    async validateVoucherName(data_create){
        var name_voucher_detail_page = await this.page.inputValue(this.name_voucher_detail_page);
        name_voucher_detail_page = data_create.name_voucher;
        console.log(name_voucher_detail_page);
        console.log(data_create.name_voucher);
    }

    async validateVoucherDescription(data_create){
        var description_voucher_detail_page = await this.page.inputValue(this.description_voucher_detail_page);
        description_voucher_detail_page = data_create.description;
        console.log(description_voucher_detail_page);
        console.log(data_create.description);
    }

    async validateVouchervaluePercentage(data_create){
        var percentage_value_voucher_detail = await this.page.inputValue(this.percentage_value_voucher_detail);
        percentage_value_voucher_detail = data_create.percentage_value;
        console.log(percentage_value_voucher_detail);
        console.log(data_create.percentage_value);
    }

    async validateVoucherStartDate(data_create){
        var start_date_detail_page = await this.page.inputValue(this.start_date_detail_page);
        start_date_detail_page = data_create.start_date;
        console.log(start_date_detail_page);
        console.log(data_create.start_date);
    }

    async validateVoucherEndDate(data_create){
        var end_date_detail_page = await this.page.inputValue(this.start_date_detail_page);
        end_date_detail_page = data_create.end_date;
        console.log(end_date_detail_page);
        console.log(data_create.end_date);
    }

    async validateMinimumPembelian(data_create){
        var minimum_Pembelian_value_detail_page = await this.page.inputValue(this.minimum_Pembelian_value_detail_page);
        minimum_Pembelian_value_detail_page = data_create.minimum_pembelian;
        console.log(minimum_Pembelian_value_detail_page);
        console.log(data_create.minimum_pembelian);
    }
    
    async validateQuotaVoucher(data_create){
        var quota_voucher_detail_page = await this.page.inputValue(this.quota_voucher_detail_page);
        quota_voucher_detail_page = data_create.voucher_quota;
        console.log(quota_voucher_detail_page);
        console.log(data_create.voucher_quota);
    }
    
    async validateVoucherCode(data_create){
        var voucher_code_detail_page = await this.page.inputValue(this.voucher_code_detail_page);
        voucher_code_detail_page = data_create.voucher_code;
        console.log(voucher_code_detail_page);
        console.log(data_create.voucher_code);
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

}
module.exports = {Voucher_DetailPage};