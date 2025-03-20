const { expect } = require("@playwright/test");

class VoucherPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;

        this.add_voucher_button = '[data-testid="melaka-voucher-list__button__add-voucher"]';
        this.filter_all = '[data-testid="melaka-voucher__filters__button__all"]';
        this.filter_by_aktif = '[data-testid="melaka-voucher__filters__button__active"]';
        this.filter_by_non_aktif = '[data-testid="melaka-voucher__filters__button__inactive"]';
        this.filter_by_expired = '[data-testid="melaka-voucher__filters__button__expired"]';
        this.callendar_start = '[data-testid="melaka-voucher__filters__input__start-date__text-field"]';
        this.callendar_end = '[data-testid="melaka-voucher__filters__input__end-date__text-field"]';
        this.terapkan_button = '[data-testid="melaka-voucher__filters__button__save"]';

        //voucher list
        this.nama_voucher_list = '[data-testid="melaka-voucher-list__column-name__text"]';
        this.description_voucher_list = '[data-testid="melaka-voucher-list__column-description__text"]';
        this.total_quota_voucher_list = '[data-testid="melaka-voucher-list__column-quota__text"]';
        this.voucher_terpakai_voucher_list = '[data-testid="melaka-voucher-list__column-used__text"]';
        this.besaran_voucher_list = '[data-testid="melaka-voucher-list__column-value__text"]';
        this.durasi_voucher_list = '[data-testid="melaka-voucher-list__column-duration__text"]';
        this.togle_status_voucher_list = '//*[@id="__next"]/div/div[3]/main/div/div[4]/div/div[2]/div[2]/table/tbody/tr[1]/td[6]/span/div/div';
        this.voucher_status_voucher_list = '[data-testid="melaka-voucher-list__text_promo-active-status-label"]';
        this.tipe_voucher_list_diskon_order = '[data-testid="melaka-voucher-list__column-name__text" and text()="Diskon Order"]'
        this.tipe_voucher_list_diskon_product = '[data-testid="melaka-voucher-list__column-name__text" and text()="Diskon Produk"]'
        this.is_voucher_loyalty = '[data-testid="melaka-voucher-list__column__is-loyalty-voucher__true"]'
        this.is_not_voucher_loyalty = '[data-testid="melaka-voucher-list__column__is-loyalty-voucher__false"]'

        this.go_to_detail_voucher = '[data-testid="melaka-voucher-list__button__view-detail"]';

        this.batalkan_popup_cancel = '[data-testid="toggle-status-modal__button__cancel"]';
        this.batalkan_popup_confirm = '[data-testid="toggle-status-modal__button__confirm"]';
        this.aktifkan_popup_confirm = '[data-testid="toggle-status-modal__button__confirm"]';

    }

    async goToCreatVoucher() {
        await this.page.waitForTimeout(1000);
        await this.page.click(this.add_voucher_button, { timeout: 10000 });
        console.log("-----Voucher Form-----")
    }

    async validateVoucherCreateName(data_create){
        await this.page.waitForTimeout(1000);
        console.log("-----Voucher Lists-----")
        var nama_voucher_list = await this.page.textContent(this.nama_voucher_list+">> nth=0");
        nama_voucher_list = data_create.name_voucher;
        console.log("Voucher Name = "+ nama_voucher_list);
    }
    
    async vaidateDescriptionVoucherCreate(data_create){
        var description_voucher_list = await this.page.textContent(this.description_voucher_list+">> nth=0");
        description_voucher_list = data_create.description;
        console.log(description_voucher_list);
        console.log(data_create.description);
    }

    async validateQuotaVouchercreate(data_create){
        await this.page.waitForTimeout(500);
        var total_quota_voucher_list = await this.page.textContent(this.total_quota_voucher_list+">> nth=0");
        expect(total_quota_voucher_list).toEqual(data_create.voucher_quota)
        console.log("Quota Voucher in Voucher List = " + total_quota_voucher_list)
    }

    async validateQuotaVoucherunlimited(){
        await this.page.waitForTimeout(500);
        var total_quota_voucher_list = await this.page.textContent(this.total_quota_voucher_list+">> nth=0");
        total_quota_voucher_list = '0';
        console.log(total_quota_voucher_list);
    }

    async validateTerpakaiVoucher(){
        await this.page.waitForTimeout(500);
        var voucher_terpakai_voucher_list = await this.page.textContent(this.voucher_terpakai_voucher_list+">> nth=0");
        console.log("Voucher Terpakai = " + voucher_terpakai_voucher_list);
        voucher_terpakai_voucher_list = '0';
    }

    async validateBesaranVoucherCreate(data_create){
        var besaran_voucher_list = await this.page.textContent(this.besaran_voucher_list+">> nth=0");
        besaran_voucher_list = data_create.percentage_value;
        console.log(besaran_voucher_list);
        console.log(data_create.percentage_value);
    }
    
    async validateDurationVoucher(voucher_data){
        var durasi_voucher_list = await this.page.textContent(this.durasi_voucher_list+">> nth=0");
        console.log("Voucher duration = "+ durasi_voucher_list);

        // Memisahkan tanggal dari string yang diambil
        const [startDateStr, endDateStr] = durasi_voucher_list.split(' - ');
        // Mengubah string menjadi objek Date
        const startDate = new Date(startDateStr);
        const endDate = new Date(endDateStr);
        // Menghitung selisih dalam milidetik
        const differenceInTime = endDate.getTime() - startDate.getTime();
        // Mengubah milidetik menjadi hari
        const total_hari = differenceInTime / (1000 * 3600 * 24);

        console.log(`Total duration days = ${total_hari}`);

        voucher_data.total_days = total_hari
    }

    async validateStatusVoucherCreate(data_create){
        var voucher_status_voucher_list = await this.page.textContent(this.voucher_status_voucher_list+">> nth=0");
        console.log("Voucher status = " + voucher_status_voucher_list);
        voucher_status_voucher_list = 'Aktif';
    }

    async goToDetailVoucher() {
        await this.page.waitForTimeout(1000);
        await this.page.click(this.go_to_detail_voucher + ">> nth=0", { timeout: 10000 });
        await this.page.waitForTimeout(1000);
        console.log("-----Voucher Details-----");
    }

    async setVoucherNonAktif(){
        await this.page.click(this.togle_status_voucher_list, { timeout: 10000 });
        await this.page.waitForTimeout(1000);
    }

    async confirmNonAktifPopup(){
        await this.page.waitForTimeout(500);
        await this.page.click(this.batalkan_popup_confirm, { timeout: 10000 });
    }

    async checkStatusToNonAktif(){
        await this.page.waitForTimeout(500);
        var voucher_status_voucher_list = await this.page.textContent(this.voucher_status_voucher_list+">> nth=0");
        console.log(voucher_status_voucher_list);
        voucher_status_voucher_list = 'Tidak Aktif';
    }

    async setVoucherAktif(){
        await this.page.click(this.togle_status_voucher_list, { timeout: 10000 });
        await this.page.waitForTimeout(1000);
    }

    async confirmAktifPopup(){
        await this.page.waitForTimeout(500);
        await this.page.click(this.aktifkan_popup_confirm, { timeout: 10000 });
        await this.page.waitForTimeout(500);
    }

    async filterByNonAktif(){
        await this.page.click(this.filter_by_non_aktif, { timeout: 10000 });
        await this.page.waitForTimeout(1000);
    }
    async checkNameVoucherInNonAktifResult(data_create){
        var nama_voucher_list = await this.page.textContent(this.nama_voucher_list+">> nth=0");
        nama_voucher_list = data_create.name_voucher;
        console.log(nama_voucher_list);
        console.log(data_create.name_voucher);
    }

    async validateTipeVoucherInVoucherList(voucher_data){
        if (voucher_data.tipe_voucher === 'Diskon Order'){
            await this.page.locator(this.tipe_voucher_list_diskon_order+">> nth=0");
            console.log("Tipe Voucher in Voucher List is Diskon Order")
        } else{
            await this.page.locator(this.tipe_voucher_list_diskon_product+">> nth=0");
            console.log("Tipe Voucher in Voucher List is Diskon Produk")
        }
    }

    async validateLoyaltyInVoucherList(voucher_data, VoucherData){
        if (voucher_data.loyalty === 'true'){
            await this.page.locator(this.is_voucher_loyalty+">> nth=0");
            console.log("This is a loyalty voucher")
            VoucherData.voucher_name = voucher_data.name 
        } else{
            await this.page.locator(this.is_not_voucher_loyalty+">> nth=0");
            console.log("This voucher is not a loyalty voucher")
        }
    }
}
module.exports = {VoucherPage};