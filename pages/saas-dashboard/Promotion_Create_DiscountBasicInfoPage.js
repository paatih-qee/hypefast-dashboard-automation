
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

async validateErrorBasicInfo() {
    // validate channel selection
    // validate discount promotion name
    // validate discount period
}

async validateOnlineshopSelectio(){
    //click online shop selection
    //click cheklist tokped
    //click online shope selection
    //validate online shop field tokopedia has been selected
    //click online shop selection
    //click tokopedia checklist
    //click shopee checklist
    //click online shop selection
    //validate online shop field shopee has been selected
    //click online shop selection
    //click tokopedia checklist
    //click online shope selection 
    //validate online shop field  tokopedia and shopee has been selected
}

async validateEmptyOnlineShop(){
    //validate empty online shop selection
}

async validateDatePeriod(){
    //valiedate error macam2 period
    //validate empty start
    //validate empty end
    //validate end < start
    //validate start < curent
    //validate >180d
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

async createBasicInfoShopee(discount_promotion_name) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, discount_promotion_name);
    // click date picker field
    // click start time
    // click end time 
}

async createBasicInfoTokopedia(discount_promotion_name) {
    console.log(discount_promotion_name);
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, discount_promotion_name);
    // click date picker field
    // click start time
    // click end time 
}

async createBasicInfoMulti(discount_promotion_name) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.toko_online_dropdown);
    await this.page.fill(this.nama_promosi_diskon_field, discount_promotion_name);
    // click date picker field
    // click start time
    // click end time 
}

async createTokpedThenLanjutkan(discount_data) {
    await this.createBasicInfoTokopedia(await discount_data.discount_promotion_name);
    await this.page.click(this.lanjutkan_button);
}

async createTokpedThenDraft(discount_data) {
    await this.createBasicInfoTokopedia(await discount_data.discount_promotion_name);
    await this.page.click(this.keluar_simpan_draft_button);
}

async createShopeeThenLanjutkan(discount_data) {
    await this.createBasicInfoShopee(await discount_data.discount_promotion_name);
    await this.page.click(this.lanjutkan_button);
}

async createShopeeThenDraft(discount_data) {
    await this.createBasicInfoShopee(await discount_data.discount_promotion_name);
    await this.page.click(this.keluar_simpan_draft_button);
}

async createMultiThenLanjutkan(discount_data) {
    await this.createBasicInfoMulti(await discount_data.discount_promotion_name);
    await this.page.click(this.lanjutkan_button);
}

async createMultiThenDraft(discount_data) {
    await this.createBasicInfoMulti(await discount_data.discount_promotion_name);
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
    //assert channel sellection already chane to shopee
}

async basicInfoChangeShopeeToTokped() {
    //assert channel selection have shopee selected
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.shopee_checklist);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.toko_online_dropdown);
    //assert channel sellection already change to tokped
}

async basicInfoChangeMultiToTokped() {
    //assert channel selection have 2 channel selected
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.tokopedia_checklist);
    await this.page.click(this.toko_online_dropdown);
    //assert channel sellection already change to tokped
}

async validateBasicInfoTokped() {
    // assert promotion name
    // assert period
    // assert online shop selection
}

async validateBasicInfoShopee() {
    // assert promotion name
    // assert period
    // assert online shop selection
}

async validateBasicInfoMulti() {
    // assert promotion name
    // assert period
    // assert online shop selection
}


}

module.exports = {DiscountBasicInfoPage};