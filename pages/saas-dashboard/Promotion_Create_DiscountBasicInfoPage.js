const { expect } = require("@playwright/test");

class DiscountBasicInfoPage {

constructor(page) {
    this.page = page;
    //locators
    this.header_basic_info_txt = '[data-testid="create-discount-basic-info__text__header"]';
    //creation progress step
    this.isi_informasi_promosi_progress_txt = '[data-testid="create-discount-basic-info__text__promotion-progress-information]';
    this.tambahkan_produk_progress_txt = '[data-testid="create-discount-basic-info__text__promotion-progress-add-product]';
    this.pratinjau_progress_txt = '[data-testid="create-discount-basic-info__text__promotion-progress-preview]';
    //basic info section
    this.rincian_dasar_txt = '[data-testid="create-discount-basic-info__text__basic-details"]';
    this.pilih_toko_online_txt = '[data-testid="create-discount-basic-info__text__choose-online-shop"]';
    this.nama_promosi_diskon_txt = '[data-testid="create-discount-basic-info__text__promotion-discount-name"]';
    this.periode_promosi_txt = '[data-testid="create-discount-basic-info__text__promotion-period"]';
    this.nama_promosi_diskon_field = '[data-testid="create-discount-basic-info__field__promotion-discount-name"]';
    this.toko_online_dropdown = '[data-testid="create-discount-basic-info__dropdown__online-shop-name"]';
    this.tokopedia_checklist = '[data-testid="create-discount-basic-info__checklist__tokopedia"]';
    this.shopee_checklist = '[data-testid="create-discount-basic-info__checklist__shopee"]';   
    this.waktu_mulai_field = '[data-testid="create-discount-basic-info__datepicker__start-time"]'; 
    this.waktu_berakhir_field = '[data-testid="create-discount-basic-info__datepicker__end-time"]';
    //locator untuk tanggal dan waktu di date picker 
    //error
    this.pilih_toko_online_error_message = '[data-testid="create-discount-basic-info__text-field__choose-online-shop__error"]';
    this.nama_promosi_diskon_error_message = '[data-testid="create-discount-basic-info__text-field__promotion-discount-name__error"]';
    this.waktu_mulai_error_message = '[data-testid="create-discount-basic-info__text-field__start-time__error"]';
    this.waktu_berakhir_error_message = '[data-testid="create-discount-basic-info__text-field__end-time__error"]';  
    //save button
    this.keluar_simpan_draft_button = '[data-testid="create-discount-basic-info__button__save-as-draft"]';
    this.lanjutkan_button = '[data-testid="create-discount-basic-info__button__continue"]';
}   

async validatePeriodName(){
    //validate empty name, button lanjutkan is disabled
    //validate empty name, button save as draft is disabled
    //input name more than 150 character
    await this.page.fill(this.nama_promosi_diskon_field, 'create promotion discount 123 create promotion discount 123 create promotion discount 123 create promotion discount 123 create promotion discount 123 1');
    const get_nama_diskon = await this.page.inputValue(this.nama_promosi_diskon_field);
    expect(get_nama_diskon.length).toBeLessThan('150');
}

async validateOnlineShopSelection(){
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveValue('Shopee');
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.toko_online_dropdown);
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveValue('Tokopedia');
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveValue('2 toko online terpilih');
}

async validateEmptyOnlineShop(){
    //validate empty start date, button lanjutkan is disabled
    //validate empty start date, button save as draft is disabled
}

async validateDatePeriod(){
    //valiedate error macam2 period
    //validate empty start date, button lanjutkan is disabled
    //validate empty start date, button save as draft is disabled
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '10:00'));
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(2, '08:00'));
    //assert error message for end < start
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '10:00'));
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(181, '12:00'));
    //assert error message for period > 180days
}

async validatePromotionName(){
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    //select start date
    await this.page.click(this.waktu_mulai_field);
    //select End date
    await this.page.click(this.waktu_berakhir_field);
    //validate button lanjutkan is disabled
    //validate button simpan as draft is disabled
    //input npromotion name with >150 karakter
    //validate length name is 150
}

async createBasicInfoShopee(promotion_name, promotion_start_time, promotion_end_time, marketplace_name, promotion_type) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, promotion_name);
    // click date picker field
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(3, '12:00'));
    //get period time value
    promotion_start_time = await this.page.inputValue(this.waktu_mulai_field);
    promotion_end_time = await this.page.inputValue(this.waktu_berakhir_field);
    promotion_type = "Diskon"
    marketplace_name = await this.page.inputValue(this.toko_online_dropdown);
}

async createBasicInfoTokopedia(promotion_name, promotion_start_time, promotion_end_time, marketplace_name, promotion_type) {
    console.log(discount_promotion_name);
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, promotion_name);
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(3, '12:00'));
    //get period value
    promotion_start_time = await this.page.inputValue(this.waktu_mulai_field);
    promotion_end_time = await this.page.inputValue(this.waktu_berakhir_field);
    promotion_type = "Diskon"
    marketplace_name = await this.page.inputValue(this.toko_online_dropdown);
}

async createBasicInfoMulti(promotion_name, promotion_start_time, promotion_end_time, marketplace_name, promotion_type) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, promotion_name);
    // click date picker field
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(3, '12:00'));
    promotion_start_time = await this.page.inputValue(this.waktu_mulai_field);
    promotion_end_time = await this.page.inputValue(this.waktu_berakhir_field);
    promotion_type = "Diskon"
    marketplace_name = await this.page.inputValue(this.toko_online_dropdown);
}

async createTokpedThenLanjutkan(promotion_data) {
    await this.createBasicInfoTokopedia(await promotion_data.promotion_name, await promotion_data.promotion_start_time, await promotion_data.promotion_end_time, await promotion_data.marketplace_name, await promotion_data.promotion_type);
    await this.page.click(this.lanjutkan_button);
}

async createTokpedThenDraft(promotion_data) {
    await this.createBasicInfoTokopedia(await promotion_data.promotion_name, await promotion_data.promotion_start_time, await promotion_data.promotion_end_time, await promotion_data.marketplace_name, await promotion_data.promotion_type);
    await this.page.click(this.keluar_simpan_draft_button);
}

async createShopeeThenLanjutkan(promotion_data) {
    await this.createBasicInfoShopee(await promotion_data.promotion_name, await promotion_data.promotion_start_time, await promotion_data.promotion_end_time, await promotion_data.marketplace_name, await promotion_data.promotion_type);
    await this.page.click(this.lanjutkan_button);
}

async createShopeeThenDraft(promotion_data) {
    await this.createBasicInfoShopee(await promotion_data.promotion_name, await promotion_data.promotion_start_time, await promotion_data.promotion_end_time, await promotion_data.marketplace_name, await promotion_data.promotion_type);
    await this.page.click(this.keluar_simpan_draft_button);
}

async createMultiThenLanjutkan(promotion_data) {
    await this.createBasicInfoMulti(await promotion_data.promotion_name, await promotion_data.promotion_start_time, await promotion_data.promotion_end_time, await promotion_data.marketplace_name, await promotion_data.promotion_type);
    await this.page.click(this.lanjutkan_button);
}

async createMultiThenDraft(promotion_data) {
    await this.createBasicInfoMulti(await promotion_data.promotion_name, await promotion_data.promotion_start_time, await promotion_data.promotion_end_time, await promotion_data.marketplace_name, await promotion_data.promotion_type);
    await this.page.click(this.keluar_simpan_draft_button);
}

async basicInfoClickDraft() {
    await this.page.click(this.keluar_simpan_draft_button);
}

async basicInfoClickLanjutkan() {
    await this.page.click(this.lanjutkan_button);
}

async basicInfoAddProductProgressBar() {
    await this.page.click(this.tambahkan_produk_progress_txt);
}

async basicInfoPreviewProgressbar() {
    await this.page.click(this.pratinjau_progress_txt);
}

async basicInfoChangeTokpedToShopee() {
    //assert channel selection have tokped selected
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveValue('Shopee');
}

async basicInfoChangeShopeeToTokped() {
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveValue('Shopee');
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.toko_online_dropdown);
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveValue('Tokopedia');
}

async basicInfoChangeMultiToTokped() {
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveValue('2 toko online terpilih');
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.toko_online_dropdown);
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveValue('Tokopedia');
}

async createBasicInfoTokopedia1(discount_data) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, await discount_data.discount_promotion_name);
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(3, '12:00'));
    //get period value
    discount_data.start_time = await this.page.inputValue(this.waktu_mulai_field);
    discount_data.end_time = await this.page.inputValue(this.waktu_berakhir_field);
    await this.page.click(this.lanjutkan_button);
}

async createBasicInfoTokopedia2(discount_data2) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, await discount_data2.discount_promotion_name2);
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(3, '12:00'));
    //get period value
    discount_data2.start_time2 = await this.page.inputValue(this.waktu_mulai_field);
    discount_data2.end_time2 = await this.page.inputValue(this.waktu_berakhir_field);
    await this.page.click(this.lanjutkan_button);
}

async createBasicInfoShopee1(discount_data) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, await discount_data.discount_promotion_name);
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(3, '12:00'));
    //get period value
    discount_data.start_time = await this.page.inputValue(this.waktu_mulai_field);
    discount_data.end_time = await this.page.inputValue(this.waktu_berakhir_field);
    await this.page.click(this.lanjutkan_button);
}

async createBasicInfoShopee2(discount_data2) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, await discount_data2.discount_promotion_name2);
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(3, '12:00'));
    //get period value
    discount_data2.start_time2 = await this.page.inputValue(this.waktu_mulai_field);
    discount_data2.end_time2 = await this.page.inputValue(this.waktu_berakhir_field);
    await this.page.click(this.lanjutkan_button);
}

async createBasicInfoMulti1(discount_data) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, await discount_data.discount_promotion_name);
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(3, '12:00'));
    //get period value
    discount_data.start_time = await this.page.inputValue(this.waktu_mulai_field);
    discount_data.end_time = await this.page.inputValue(this.waktu_berakhir_field);
    await this.page.click(this.lanjutkan_button);
}

async createBasicInfoMulti2(discount_data2) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, await discount_data2.discount_promotion_name2);
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(3, '12:00'));
    //get period value
    discount_data2.start_time2 = await this.page.inputValue(this.waktu_mulai_field);
    discount_data2.end_time2 = await this.page.inputValue(this.waktu_berakhir_field);
    await this.page.click(this.lanjutkan_button);
}

async validateBasicInfoTokped(discount_data) {
    await expect(this.page.locator(this.nama_promosi_diskon_field)).toHaveValue(await discount_data.discount_promotion_name);
    await expect(this.page.locator(this.waktu_mulai_field)).toHaveValue(await discount_data.start_time);
    await expect(this.page.locator(this.waktu_berakhir_field)).toHaveValue(await discount_data.end_time);
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveValue('Tokopedia');
}

async validateBasicInfoShopee(discount_data) {
    await expect(this.page.locator(this.nama_promosi_diskon_field)).toHaveValue(await discount_data.discount_promotion_name);
    await expect(this.page.locator(this.waktu_mulai_field)).toHaveValue(await discount_data.start_time);
    await expect(this.page.locator(this.waktu_berakhir_field)).toHaveValue(await discount_data.end_time);
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveValue('Shopee');
}

async validateBasicInfoMulti() {
    await expect(this.page.locator(this.nama_promosi_diskon_field)).toHaveValue(await discount_data.discount_promotion_name);
    await expect(this.page.locator(this.waktu_mulai_field)).toHaveValue(await discount_data.start_time);
    await expect(this.page.locator(this.waktu_berakhir_field)).toHaveValue(await discount_data.end_time);
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveValue('2 toko online terpilih');
}

async setDateAndTime(date, time='') {
    // set date
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun","Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const start_date = new Date();
    start_date.setDate(start_date.getDate() + date);
    const dd = String(start_date.getDate()).padStart(1, '0');
    const mm = String(start_date.getMonth() + 1).padStart(1, '0');
    const month_name = monthNames[start_date.getMonth()];
    const yyyy = start_date.getFullYear();
    const set_date = `${dd} ${month_name} ${yyyy}`;
    // set time
    const set_time = time == "" ? "" : ` - ${time}`;
    // set date and time format
    const set_date_time = `${set_date}${set_time}`;
    return set_date_time
}

}

module.exports = {DiscountBasicInfoPage};