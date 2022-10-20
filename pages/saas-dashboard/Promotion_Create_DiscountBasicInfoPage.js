const { expect } = require("@playwright/test");

class DiscountBasicInfoPage {

constructor(page) {
    this.page = page;
    //locators
    this.header_basic_info_txt = '[data-testid="create-promotion__text__header"]';
    //creation progress step
    this.isi_informasi_promosi_progress_txt = '[data-testid="create-promotion__text__promotion-progress__step-1"]';
    this.tambahkan_produk_progress_txt = '[data-testid="create-promotion__text__promotion-progress__step-2"]';
    this.pratinjau_progress_txt = '[data-testid="create-promotion__text__promotion-progress__step-3"]';
    //basic info section
    this.rincian_dasar_txt = '[data-testid="create-discount-basic-info__text__basic-details"]';
    this.pilih_toko_online_txt = '[data-testid="create-discount-basic-info__text__choose-online-shop"]';
    this.nama_promosi_diskon_txt = '[data-testid="create-discount-basic-info__text__promotion-discount-name"]';
    this.periode_promosi_txt = '[data-testid="create-discount-basic-info__text__promotion-period"]';
    this.nama_promosi_diskon_field = '[data-testid="create-discount-basic-info__field__promotion-discount-name"]';
    this.toko_online_dropdown = '[data-testid="create-discount-basic-info__dropdown__online-shop-name"]';
    this.tokopedia_checklist = '[data-testid="create-voucher-basic-info__dropdown-list__tokopedia"]';
    this.shopee_checklist = '[data-testid="create-ucher-basic-info__dropdown-list__shopee"]';
    //this.waktu_mulai_field = '[data-testid="create-discount-basic-info__datepicker__start-time"]';
    this.waktu_mulai_field = '[id="create-discount-basic-info__datepicker__start-time"]';
    //this.waktu_berakhir_field = '[data-testid="create-discount-basic-info__datepicker__end-time"]';
    this.waktu_berakhir_field = '[id="create-discount-basic-info__datepicker__end-time"]';
    //locator untuk tanggal dan waktu di date picker
    //error
    this.pilih_toko_online_error_message = '[data-testid="create-discount-basic-info__text-field__choose-online-shop__error"]';
    this.nama_promosi_diskon_error_message = '[data-testid="create-discount-basic-info__field__promotion-discount-name__error"]';
    this.waktu_mulai_error_message = '[data-testid="create-discount-basic-info__datepicker__start-time__error"]';
    this.waktu_berakhir_error_message = '[data-testid="create-discount-basic-info__datepicker__end-time__error"]';
    //save button
    this.keluar_simpan_draft_button = '[data-testid="create-promotion__button__save-as-draft"]';
    this.lanjutkan_button = '[data-testid="create-promotion__button__continue"]';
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

async buttonDraftAndSaveIsDisabled(){
    await expect(this.page.locator(this.keluar_simpan_draft_button)).toBeDisabled();
    await expect(this.page.locator(this.lanjutkan_button)).toBeDisabled();
}

async validateDatePeriod(){
    //valiedate error macam2 period
    await this.buttonDraftAndSaveIsDisabled();
    await this.page.click(this.waktu_mulai_field);
    await this.page.click(this.waktu_berakhir_field);
    await this.page.click(this.nama_promosi_diskon_field)
    await expect(this.page.locator(this.waktu_mulai_error_message)).toHaveText('Wajib diisi.');
    await expect(this.page.locator(this.waktu_berakhir_error_message)).toHaveText('Wajib diisi.');
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '10:00'));
    await expect(this.page.locator(this.waktu_mulai_error_message)).toHaveText('Tidak boleh kurang dari waktu sekarang.');
    //assert error message for end < start
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '10:00'));
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(181, '12:00'));
    //assert error message for period > 180days , cant select the date if more than 180 days
}

async validatePromotionName(){
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    await expect(this.page.locator(this.toko_online_dropdown+">button")).toHaveText('1 toko online terpilih');
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(3, '12:00'));
    await this.buttonDraftAndSaveIsDisabled();
    await expect(this.page.locator(this.keluar_simpan_draft_button)).toBeDisabled();
    await this.page.click(this.nama_promosi_diskon_field);
    await this.page.keyboard.down('Tab');
    await expect(this.page.locator(this.nama_promosi_diskon_error_message)).toHaveText('Wajib diisi.');
    await this.page.fill(this.nama_promosi_diskon_field, 'a#$%bc');
    const get_nama_promosi = await this.page.inputValue(this.nama_promosi_diskon_field);
    expect(get_nama_promosi).toHaveText('abc');
    await this.page.keyboard.down('Tab');
    await expect(this.page.locator(this.nama_promosi_diskon_error_message)).toHaveText('Tidak bisa menggunakan karakter spesial');
    await this.page.fill(this.nama_promosi_diskon_field, 'create promotion discount 123 create promotion discount 123 create promotion discount 123 create promotion discount 123 create promotion discount 123 1');
    const get_nama_diskon = await this.page.inputValue(this.nama_promosi_diskon_field);
    expect(get_nama_diskon.length).toBeLessThan('150');
}

async createTokpedThenLanjutkan(promotion_data) {
    await this.createBasicInfoTokopedia(promotion_data);
    await this.page.click(this.lanjutkan_button);
}

async createTokpedThenDraft(promotion_data) {
    await this.createBasicInfoTokopedia(promotion_data);
    await this.page.click(this.keluar_simpan_draft_button);
}

async createShopeeThenLanjutkan(promotion_data) {
    await this.createBasicInfoShopee(promotion_data);
    await this.page.click(this.lanjutkan_button);
}

async createShopeeThenDraft(promotion_data) {
    await this.createBasicInfoShopee(promotion_data);
    await this.page.click(this.keluar_simpan_draft_button);
}

async createMultiThenLanjutkan(promotion_data) {
    await this.createBasicInfoMulti(promotion_data);
    await this.page.click(this.lanjutkan_button);
}

async createMultiThenDraft(promotion_data) {
    await this.createBasicInfoMulti(promotion_data);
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

async createBasicInfoTokopedia(promotion_data) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, await promotion_data.promotion_name);
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(3, '12:00'));
    //get period value
    promotion_data.promotion_start_time = await this.page.inputValue(this.waktu_mulai_field);
    promotion_data.promotion_end_time = await this.page.inputValue(this.waktu_berakhir_field);
}

async createBasicInfoTokopediaForFilterValidate(promotion_data) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, await promotion_data.promotion_name);
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(170, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(171, '12:00'));
    //get period value
    promotion_data.promotion_start_time = await this.page.inputValue(this.waktu_mulai_field);
    promotion_data.promotion_end_time = await this.page.inputValue(this.waktu_berakhir_field);
    await this.page.click(this.lanjutkan_button);
}

async createBasicInfoShopee(promotion_data) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, await promotion_data.promotion_name);
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(3, '12:00'));
    //get period value
    promotion_data.promotion_start_time = await this.page.inputValue(this.waktu_mulai_field);
    promotion_data.promotion_end_time = await this.page.inputValue(this.waktu_berakhir_field);
}

async createBasicInfoShopeeDiffDate(promotion_data) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, await promotion_data.promotion_name);
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(12, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(13, '12:00'));
    //get period value
    promotion_data.promotion_start_time = await this.page.inputValue(this.waktu_mulai_field);
    promotion_data.promotion_end_time = await this.page.inputValue(this.waktu_berakhir_field);
    await this.page.click(this.lanjutkan_button);
}

async createBasicInfoMulti(promotion_data) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, await promotion_data.promotion_name);
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(3, '12:00'));
    //get period value
    promotion_data.promotion_start_time = await this.page.inputValue(this.waktu_mulai_field);
    promotion_data.promotion_end_time = await this.page.inputValue(this.waktu_berakhir_field);
    await this.page.click(this.lanjutkan_button);
}

async validateBasicInfoTokped(promotion_data) {
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.nama_promosi_diskon_field)).toHaveValue(await promotion_data.promotion_name);
    await expect(this.page.locator(this.waktu_mulai_field)).toHaveValue(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_field)).toHaveValue(await promotion_data.promotion_end_time);
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveValue('Tokopedia');
}

async validateBasicInfoShopee(promotion_data) {
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.nama_promosi_diskon_field)).toHaveValue(await promotion_data.promotion_name);
    await expect(this.page.locator(this.waktu_mulai_field)).toHaveValue(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_field)).toHaveValue(await promotion_data.promotion_end_time);
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveValue('Shopee');
}

async validateBasicInfoMulti() {
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.nama_promosi_diskon_field)).toHaveValue(await promotion_data.promotion_name);
    await expect(this.page.locator(this.waktu_mulai_field)).toHaveValue(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_field)).toHaveValue(await promotion_data.promotion_end_time);
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveValue('2 toko online terpilih');
}

async createForEndedBasicInfoTokopedia(promotion_data) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, await promotion_data.promotion_name);
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(0, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(1, '12:00'));
    //get period value
    promotion_data.promotion_start_time = await this.page.inputValue(this.waktu_mulai_field);
    promotion_data.promotion_end_time = await this.page.inputValue(this.waktu_berakhir_field);
    await this.page.click(this.lanjutkan_button);
}

async createForEndedBasicInfoShopee(promotion_data) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, await promotion_data.promotion_name);
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(0, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(1, '12:00'));
    //get period value
    promotion_data.promotion_start_time = await this.page.inputValue(this.waktu_mulai_field);
    promotion_data.promotion_end_time = await this.page.inputValue(this.waktu_berakhir_field);
    await this.page.click(this.lanjutkan_button);
}

async createForEndedBasicInfoMulti(promotion_data) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, await promotion_data.promotion_name);
    // choose start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(0, '09:00'));
    // choose end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(1, '12:00'));
    //get period value
    promotion_data.promotion_start_time = await this.page.inputValue(this.waktu_mulai_field);
    promotion_data.promotion_end_time = await this.page.inputValue(this.waktu_berakhir_field);
    await this.page.click(this.lanjutkan_button);
}

async createBasicInfoEmptyPeriod(promotion_data) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, await promotion_data.promotion_name);
    await expect(this.page.locator(this.lanjutkan_button)).toBeDisabled();
    await this.page.click(this.keluar_simpan_draft_button);
}

async validateBasicInfoEmptyPeriod(promotion_data) {
    await this.page.waitForTimeout(3000); 
    await expect(this.page.locator(this.nama_promosi_diskon_field)).toHaveValue(await promotion_data.promotion_name);
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveValue('Tokopedia');
    await expect(this.page.locator(this.waktu_mulai_field)).toHaveValue("");
    await expect(this.page.locator(this.waktu_berakhir_field)).toHaveValue("");
    await this.page.click(this.keluar_simpan_draft_button);
}

async setDateAndTime(date, time='') {
    // set date
    const start_date = new Date();
    start_date.setDate(start_date.getDate() + date);
    const dd = String(start_date.getDate()).padStart(1, '0');
    const mm = String(start_date.getMonth() + 1).padStart(2, '0');
    const yyyy = start_date.getFullYear();
    const set_date = `${yyyy}-${mm}-${dd}`;
    // set time
    const set_time = time == "" ? "" : `T${time}`;
    // set date and time format
    const set_date_time = `${set_date}${set_time}`;
    return set_date_time
}

async setDateAndTimeNew(date, time='') {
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
    const set_time = time == "" ? "" : ` - ${await this.setTime(time)}`;
    // set date and time format
    const set_date_time = `${set_date}${set_time}`;
    return set_date_time
}

async setTime(minutes) {
    var currentTime = new Date();
    var Time = currentTime.setTime(currentTime.getTime() + (60000 * minutes));
    var date = new Date(Time);
    var hours = date.getHours();
    var minutes = "0" + date.getMinutes();
    var seconds = "0" + date.getSeconds();
    var formattedTime = hours + ':' + minutes.substr(-2);
    return formattedTime
}

// - Duplicated Cases - //
async verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data) {
    // define default datetime
    let default_start_date = await this.setDateAndTimeNew(0);
    let default_end_date = await this.setDateAndTimeNew(0, 30);
    // verify detail discount
    await expect(this.page.locator('this.toko_online_value')).toContainText(await promotion_data.marketplace_name);
    await expect(this.page.locator('this.nama_diskon_value')).toContainText(await promotion_data.promotion_name);
    await expect(this.page.locator('this.status_promosi_value')).toContainText(default_start_date);
    await expect(this.page.locator('this.status_promosi_value')).toContainText(default_end_date);
}

async changeDuplicatedPrefilledDiscountBasicInfoValue(new_promotion_data) {
    // change marketplace
    let marketplace = new_promotion_data.marketplace_name == 'Tokopedia' ? this.tokopedia_checklist : this.shopee_checklist
    await this.page.click(this.toko_online_dropdown);
    await this.page.locator(this.tokopedia_checklist).uncheck({ force: true })
    await this.page.locator(this.shopee_checklist).uncheck({ force: true });
    await this.page.locator(marketplace).check({ force: true });
    // change promotion name
    await this.page.fill(this.nama_promosi_diskon_field, await new_promotion_data.promotion_name);
    // change start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(2, '09:00'));
    // change end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(3, '12:00'));
    //get new period value
    new_promotion_data.promotion_start_time = await this.page.inputValue(this.waktu_mulai_field);
    new_promotion_data.promotion_end_time = await this.page.inputValue(this.waktu_berakhir_field);
    await this.page.click(this.lanjutkan_button);
}

async changeDuplicatedPrefilledDiscountDateToOverlaped(new_promotion_data) {
    // change promotion name
    await this.page.fill(this.nama_promosi_diskon_field, await new_promotion_data.promotion_name);
    // change start time
    await this.page.fill(this.waktu_mulai_field, await this.setDateAndTime(0));
    // change end time
    await this.page.fill(this.waktu_berakhir_field, await this.setDateAndTime(1));
    //get new period value
    new_promotion_data.promotion_start_time = await this.page.inputValue(this.waktu_mulai_field);
    new_promotion_data.promotion_end_time = await this.page.inputValue(this.waktu_berakhir_field);
    await this.page.click(this.lanjutkan_button);
}

}

module.exports = {DiscountBasicInfoPage};