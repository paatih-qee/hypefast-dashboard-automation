const { expect } = require("@playwright/test");
const dateFormater = require('../../helper/dateFormater');

class PriceMonitoring_AddKeywordPage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    // Pelacak Trend Keyword Page
    // --- Add keyword pages --- //
    this.breadcrum_price_monitoring = '[data-testid="breadcrumbs"]';
    // Import Forms
    this.price_monitoring_add_keyword_page_title = '[data-testid="price-monitoring-add-keyword__text__title"]';
    // --- download section
    this.download_template_section_title = '[data-testid="price-monitoring-add-keyword__text__download-section"]';
    this.download_template_button = '[data-testid="price-monitoring-add-keyword__button__download"]';
    this.download_template_inprogress_info = '[data-testid="price-monitoring-add-keyword__text__download_inprogress"]';
    // --- template instructions section
    this.template_instruction_section_title = '[data-testid="price-monitoring-add-keyword__template-instruction__text"]';
    this.template_instructions_collapse_expand_icon = '[data-testid="price-monitoring-add-keyword__template-instruction__button"]';
    this.template_instructions_section = '[data-testid="price-monitoring-add-keyword__list__template-instruction"]';
    this.template_instructions = '[data-testid="price-monitoring-add-keyword__list__template-instruction"] li';
    this.template_instructions_filename = '[data-testid="price-monitoring-add-keyword__template-filename"]';
    // --- upload section
    this.upload_section_title = '[data-testid="price-monitoring-add-keyword__text__upload-sections"]';
    this.upload_button = '[data-testid="price-monitoring-add-keyword__button__upload"]';
    this.upload_term_hint = '[data-testid="price-monitoring-add-keyword__text__upload-terms"]';
    // --- warning notification bar
    this.import_keywords_warning__notification_bar='[data-testid="price-monitoring-add-keyword__warning-notification-bar"]';
    this.import_keywords_warning__notification_bar_title ='[data-testid="price-monitoring-add-keyword__warning-notification-bar__title"]';
    this.import_keywords_warning__notification_bar_content ='[data-testid="price-monitoring-add-keyword__warning-notification-bar__content"]';
    // Buttons
    this.submit_button = '[data-testid="price-monitoring-add-keyword__button__submit"]';
    this.cancel_button = '[data-testid="price-monitoring-add-keyword__button__cancel"]';
    // Snackbars
    this.success_snackbar= 'text="Download template berhasil."';
    this.success_import_snackbar = '[data-testid="price-monitoring-add-keyword__snackbar__success"]';
    this.failed_import_snackbar = '[data-testid="price-monitoring-add-keyword__snackbar__failed__message"]';
}

async validateAddKeywordPriceMonitoringPage(){
    // top of page
    // --- Add keyword pages --- //
    await this.page.waitForSelector(this.price_monitoring_add_keyword_page_title);
    await expect(this.page.locator(this.breadcrum_price_monitoring).nth(0)).toHaveText('Pelacak Trend Keyword');
    await expect(this.page.locator(this.breadcrum_price_monitoring).nth(1)).toHaveText('Tambah Keyword');
    await expect(this.page.locator(this.price_monitoring_add_keyword_page_title)).toHaveText('Tambah Keyword');
    // --- download section
    await expect(this.page.locator(this.download_template_section_title)).toHaveText('Tambahkan Keywordmu pada file template ini:');
    await expect(this.page.locator(this.download_template_button)).toBeVisible();
    // --- template instructions section
    await expect(this.page.locator(this.template_instruction_section_title)).toHaveText('Petunjuk Pengisian Template');
    await expect(this.page.locator(this.template_instructions_collapse_expand_icon)).toBeVisible();
    // --- upload section
    await expect(this.page.locator(this.upload_section_title)).toHaveText('Impor daftar keyword kamu disini.');
    await expect(this.page.locator(this.upload_button)).toBeEnabled();
    await expect(this.page.locator(this.upload_term_hint)).toHaveText('Ketentuan format file hanya .CSV & file berukuran maksimal 5MB.');
    // Buttons
    await expect(this.page.locator(this.submit_button)).toBeDisabled();
    await expect(this.page.locator(this.cancel_button)).toBeEnabled();
}

async validateFileTemplateInstructions(){
    const instructions1 = 'Product Title Keyword: Isi kolom dengan kata kunci pencarian yang akan dipantau secara terus-menerus.';
    const instructions2 = 'Price Rules: Pilih operasi aturan harga yang ingin diterapkan pada kata kunci pencarian, seperti lebih besar dari (">"), lebih kecil dari ("<").';
    const instructions3 = 'Price Amount: Masukkan harga rupiah yang akan menjadi batas peringatan saat harga produk melewati aturan harga yang ditentukan.';
    const instructions4 = 'Discount Rules (opsional): Pilih operasi aturan diskon yang ingin diterapkan pada kata kunci pencarian, seperti lebih besar dari (">"), lebih kecil dari ("<").';
    const instructions5 = 'Discount Percentage (opsional): Tentukan persentase diskon yang akan menjadi batas peringatan saat diskon produk melewati aturan diskon yang ditentukan.';
    const instructions6 = 'Frequency: Tentukan interval waktu isi dengan “d” (daily/harian) atau “w” (weekly/mingguan) untuk memperbarui data dan melihat perubahan harga produk.';
    const instructions7 = 'Shopee: Isi dengan “Y” atau “N” untuk menentukan apakah kata kunci akan dimonitor di platform Shopee.';
    const instructions8 = 'Tokopedia: Isi dengan “Y” atau “N” untuk menentukan apakah kata kunci akan dimonitor di platform Tokopedia.';
    const notification = 'Frekuensi untuk free user akan terganti dengan nilai “w” pada saat mengupload dokumen daftar keyword.';

    await this.validateAddKeywordPriceMonitoringPage();
    await expect(this.page.locator(this.template_instructions_section)).not.toBeVisible();
    await this.page.click(this.template_instructions_collapse_expand_icon);
    await this.page.waitForSelector(this.template_instructions_section);
    await expect(this.page.locator(this.template_instructions).nth(0)).toHaveText(instructions1);
    await expect(this.page.locator(this.template_instructions).nth(1)).toHaveText(instructions2);
    await expect(this.page.locator(this.template_instructions).nth(2)).toHaveText(instructions3);
    await expect(this.page.locator(this.template_instructions).nth(3)).toHaveText(instructions4);
    await expect(this.page.locator(this.template_instructions).nth(4)).toHaveText(instructions5);
    await expect(this.page.locator(this.template_instructions).nth(5)).toHaveText(instructions6+notification);
    await expect(this.page.locator(this.template_instructions).nth(6)).toHaveText(instructions7);
    await expect(this.page.locator(this.template_instructions).nth(7)).toHaveText(instructions8);
    await this.page.click(this.template_instructions_collapse_expand_icon);
    await expect(this.page.locator(this.template_instructions).nth(0)).not.toBeVisible();
}

async validateDownloadTemplateSuccess(){
    // -- click download
    await this.page.waitForSelector(this.download_template_button);
    await this.page.click(this.download_template_button);
    // -- validate snackbar
    await this.page.waitForSelector(this.success_snackbar);
    await expect(this.page.locator(this.success_snackbar)).toHaveText('Download template berhasil.');
}

async uploadFile(path){
    // upload file
    await this.page.locator(this.upload_button).setInputFiles(path);
}

async validateUploadWithValidFile(path,filename){
    await this.uploadFile(path);
    await expect(this.page.locator(this.template_instructions_filename)).toHaveText(filename);
    await this.page.click(this.submit_button);
}

async validateUploadWithInvalidFileExtention(path){
    let filename = 'bannerv2.png';
    let title = 'Ada kesalahan upload dokumen';
    let content = 'Maaf, format file yang kamu pilih tidak dikenali. Mohon gunakan template yang telah disediakan.';
    await this.uploadFile(path);
    await expect(this.page.locator(this.template_instructions_filename)).toHaveText(filename);
    // // --- warning notification bar
    // await this.page.waitForSelector(this.import_keywords_warning__notification_bar);
    // await expect(this.page.locator(this.import_keywords_warning__notification_bar_title)).toHaveText(title);
    // await expect(this.page.locator(this.import_keywords_warning__notification_bar_content)).toHaveText(content);
    // --- warning notification bar
    await this.page.waitForSelector(`text=${title}`);
    await expect(this.page.locator(`text=${title}`)).toHaveText(title);
    await expect(this.page.locator(`text=${content}`)).toHaveText(content);

}

async validateUploadWithInvalidFileSize(path){
    let filename = 'CSV more than 5MB - Sheet1.csv';
    let title = 'Ukuran file terlalu besar!';
    let content = 'File yang diupload melebihi 5mb, gunakan file berukuran maksimal 5MB.';
    await this.uploadFile(path);
    await expect(this.page.locator(this.template_instructions_filename)).toHaveText(filename);
    // // --- warning notification bar
    // await this.page.waitForSelector(this.import_keywords_warning__notification_bar);
    // await expect(this.page.locator(this.import_keywords_warning__notification_bar_title)).toHaveText(title);
    // await expect(this.page.locator(this.import_keywords_warning__notification_bar_content)).toHaveText(content);
    // --- warning notification bar
    await this.page.waitForSelector(`text=${title}`);
    await expect(this.page.locator(`text=${title}`)).toHaveText(title);
    await expect(this.page.locator(`text=${content}`)).toHaveText(content);
}

async validateImportReachDailyLimit(){
    let path = './utils/source-files/reach-limit-keyword.csv';
    let filename = 'reach-limit-keyword.csv';
    let title = 'Melebihi Batas Impor Harian';
    let content = 'Maaf, kamu telah melebihi batas waktu impor file hari ini. Silakan coba lagi besok.';
    await this.uploadFile(path);
    await expect(this.page.locator(this.template_instructions_filename)).toHaveText(filename);
    await expect(this.page.locator(this.submit_button)).toBeEnabled();
    await this.page.click(this.submit_button);
    // --- warning notification bar
    await this.page.waitForSelector(this.import_keywords_warning__notification_bar);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_title)).toHaveText(title);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_content)).toHaveText(content);
}

async validateImportMaxQuotaLimit(){
    let path = './utils/source-files/reach-limit-keyword.csv';
    let filename = 'reach-limit-keyword.csv';
    let title = 'Batas Maksimum Kata Kunci Tercapai';
    let content = 'Maaf, kamu telah mencapai batas maksimum jumlah keyword yang dapat dipantau. Silakan hapus beberapa kata kunci dan coba lagi.';
    await this.uploadFile(path);
    await expect(this.page.locator(this.template_instructions_filename)).toHaveText(filename);
    await expect(this.page.locator(this.submit_button)).toBeEnabled();
    await this.page.click(this.submit_button);
    // // --- warning notification bar
    // await this.page.waitForSelector(this.import_keywords_warning__notification_bar);
    // await expect(this.page.locator(this.import_keywords_warning__notification_bar_title)).toHaveText(title);
    // await expect(this.page.locator(this.import_keywords_warning__notification_bar_content)).toHaveText(content);
    // --- warning notification bar
    await this.page.waitForSelector(`text=${title}`);
    await expect(this.page.locator(`text=${title}`)).toHaveText(title);
    await expect(this.page.locator(`text=${content}`)).toHaveText(content);
}

async validateSnackbarImportSuccess(total_success_keyword, total_keyword){
    let message = 'Tambah '+total_success_keyword+' dari '+total_keyword+' Keyword berhasil';
    await this.page.waitForSelector(this.success_import_snackbar)
    await expect(this.page.locator(this.success_import_snackbar)).toHaveText(await message);
}

async validateUploadWithInvalidFile(){
    let path = './utils/source-files/invalid-keyword.csv';
    let filename = 'invalid-keyword.csv';
    await this.uploadFile(path);
    await expect(this.page.locator(this.template_instructions_filename)).toHaveText(filename);
    try {
        await this.page.click(this.submit_button);
        await this.validateSnackbarImportAllFailed();
    } catch (error) {
        await this.page.click(this.submit_button);
        await this.validateSnackbarImportAllFailed();
        console.log('retry submit');
    }
}

async validateSnackbarImportAllFailed(){
    let message = 'Semua Keyword gagal ditambahkan. Periksa kembali dokumen Kamu';
    await this.page.waitForSelector(this.failed_import_snackbar);
    await expect(this.page.locator(this.failed_import_snackbar)).toHaveText(message);
}
}
module.exports = { PriceMonitoring_AddKeywordPage };