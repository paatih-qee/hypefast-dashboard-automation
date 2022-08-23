
class PromotionCreateDiscountBasicInfoPage {

constructor(page) {
    this.page = page;
    //locators
    this.header_basic_info_txt = '[data-testid="create-discount-basic-info__text__header"]';
    //creation progress step
    this.isi_informasi_promosi_progress_txt = '[data-testid="create-discount-basic-info__text__promotion-progress-information]';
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

async createBasicInfoShopee() {
    // click toko online selection
    // click shopee checkbox
    // click toko online selection
    // enter discount promotion name
    // click date picker field
    // click start time
    // click end time 
    // click lanjutkan
}

async createBasicInfoTokopedia() {
    // click toko online selection
    // click tokopedia checkbox
    // click toko online selection
    // enter discount promotion name
    // click date picker field
    // click start time
    // click end time 
    // click lanjutkan
}

async createBasicInfoMulti() {
    // click toko online selection
    // click tokopedia checkbox
    // click shopee checkbox
    // click toko online selection
    // enter discount promotion name
    // click date picker field
    // click start time
    // click end time 
    // click lanjutkan
}

async validateBasicInfoDraft() {
    // click toko online selection
    // click tokopedia checkbox
    // click shopee checkbox
    // click toko online selection
    // enter discount promotion name
    // click date picker field
    // click start time
    // click end time 
    // click simpan sebagai draft  
}

}

module.exports = {PromotionCreateDiscountBasicInfoPage};