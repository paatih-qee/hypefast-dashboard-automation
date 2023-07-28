const { expect } = require("@playwright/test");

class CustomerAnalysis_ImportPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
    // page title
    this.customer_analysis_import_page_title = '[data-testid="customer-analysis_import__title"]';
    // import section title
    this.customer_analysis_import_section_title = '[data-testid="customer-analysis_import__section__title"]';
    this.customer_analysis_import_section_subtitle = '[data-testid="customer-analysis_import__section__subtitle"]';
    // chips marketplace option
    this.chips_tokopedia = '[data-testid="customer-analysis_import__tokopedia__chips"]';
    this.chips_shopee = '[data-testid="customer-analysis_import__shopee__chips"]';
    this.chips_tiktok = '[data-testid="customer-analysis_import__tiktok__chips"]';
    this.chips_melaka_market = '[data-testid="customer-analysis_import__melaka-market__chips"]';
    this.chips_shopify = '[data-testid="customer-analysis_import__shopify__chips"]';
    this.chips_offline = '[data-testid="customer-analysis_import__offline__chips"]';
    // instructions get file template
    this.get_template_instructions_tokopedia = '[data-testid="customer-analysis_import__tokopedia__instructions"]';
    this.get_template_instructions_shopee = '[data-testid="customer-analysis_import__shopee__instructions"]';
    this.get_template_instructions_tiktok = '[data-testid="customer-analysis_import__tiktok__instructions"]';
    this.get_template_instructions_melaka_market = '[data-testid="customer-analysis_import__melaka-market__instructions"]';
    this.get_template_instructions_shopify = '[data-testid="customer-analysis_import__shopify__instructions"]';
    this.get_template_instructions_offline = '[data-testid="customer-analysis_import__offline__instructions"]';
    this.download_template_offline = '[data-testid="customer-analysis_import__download__button"]';
    // import order data section
    this.import_section_title = '[data-testid="customer-analysis_import__import-order__title"]';
    this.import_section_content = '[data-testid="customer-analysis_import__import-order__title"] ~ span > ul > li';
    this.upload_button = '[data-testid="customer-analysis_import__upload__button"]';
    this.filename_text = '[data-testid="customer-analysis_import__filename__text"]';
    // --- warning notification bar
    this.import_keywords_warning__notification_bar='[data-testid="customer-analysis_import__warning-notification-bar"]';
    this.import_keywords_warning__notification_bar_title ='[data-testid="customer-analysis_import__warning-notification-bar__title"]';
    this.import_keywords_warning__notification_bar_content ='[data-testid="customer-analysis_import__warning-notification-bar__content"]';
    // Buttons
    this.submit_button = '[data-testid="customer-analysis_import__button__submit"]';
    this.cancel_button = '[data-testid="customer-analysis_import__button__cancel"]';
    // Snackbars
    this.success_snackbar = '[data-testid="customer-analysis_import__snackbar__success"]';
    this.failed_snackbar = '[data-testid="customer-analysis_import__snackbar__failed"]';
}

async validateImportPage(){
    // page title
    await this.page.waitForSelector(this.customer_analysis_import_page_title);
    await expect(this.page.locator(this.customer_analysis_import_page_title)).toHaveText('Impor Data Order');
    // import section title
    await expect(this.page.locator(this.customer_analysis_import_section_title)).toHaveText('Isi Data Order');
    await expect(this.page.locator(this.customer_analysis_import_section_subtitle)).toHaveText('Langkah Mendapatkan Dokumen');
}

async chooseMarketplace(marketplace){
    switch (marketplace){
        case ('shopee'):
            await this.page.waitForSelector(this.chips_shopee);
            await this.page.click(this.chips_shopee);
            break;
        case ('tokopedia'):
            await this.page.waitForSelector(this.chips_tokopedia);
            await this.page.click(this.chips_tokopedia);
            break;
        case ('tiktok'):
            await this.page.waitForSelector(this.chips_tiktok);
            await this.page.click(this.chips_tiktok);
            break;
        case ('shopify'):
            await this.page.waitForSelector(this.chips_shopify);
            await this.page.click(this.chips_shopify);
            break;
        case ('offline'):
            await this.page.waitForSelector(this.chips_offline);
            await this.page.click(this.chips_offline);
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, shopify or offline');
    }
}

async validateSelectedMarketplace(marketplace){
    switch (marketplace){
        case ('shopee'):
            await this.page.waitForSelector(this.chips_shopee)
            await expect(this.page.locator(this.chips_shopee)).toHaveText('Shopee');
            await expect(this.page.locator(this.chips_shopee)).toHaveAttribute('aria-current','true');
            break;
        case ('tokopedia'):
            await this.page.waitForSelector(this.chips_tokopedia)
            await expect(this.page.locator(this.chips_tokopedia)).toHaveText('Tokopedia');
            await expect(this.page.locator(this.chips_tokopedia)).toHaveAttribute('aria-current','true');
            break;
        case ('tiktok'):
            await this.page.waitForSelector(this.chips_tiktok)
            await expect(this.page.locator(this.chips_tiktok)).toHaveText('TikTok');
            await expect(this.page.locator(this.chips_tiktok)).toHaveAttribute('aria-current','true');
            break;
        case ('shopify'):
            await this.page.waitForSelector(this.chips_shopify)
            await expect(this.page.locator(this.chips_shopify)).toHaveText('Shopify');
            await expect(this.page.locator(this.chips_shopify)).toHaveAttribute('aria-current','true');
            break;
        case ('offline'):
            await this.page.waitForSelector(this.chips_offline)
            await expect(this.page.locator(this.chips_offline)).toHaveText('Offline');
            await expect(this.page.locator(this.chips_offline)).toHaveAttribute('aria-current','true');
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, shopify or offline');
    }
}

async validateInstruction(marketplace){
    await this.validateSelectedMarketplace(marketplace);
    switch (marketplace){
        case ('shopee'):
            await this.validateShopeeInstruction();
            break;
        case ('tokopedia'):
            await this.validateTokopediaInstruction();
            break;
        case ('tiktok'):
            await this.validateTikTokInstruction();
            break;
        case ('shopify'):
            await this.validateShopifyInstruction();
            break;
        case ('offline'):
            await this.validateOfflineInstruction();
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, shopify or offline');
    }
}

async validateShopeeInstruction(){
    const instructions_title = 'Langkah - langkah mendownload laporan transaksi dari toko online Shopee';
    const instructions_1 = 'Ke Shopee Seller Center.';
    const instructions_2 = 'Pilih menu Pesanan Saya.';
    const instructions_3 = 'Sebelum diexport, perhatikan batas Waktu Pesanan Dibuat.';
    const instructions_4 = 'Lalu plih Download.';

    await expect(this.page.locator(this.get_template_instructions_shopee + ' > span')).toContainText(instructions_title);
    await expect(this.page.locator(this.get_template_instructions_shopee + ' > ol > li').nth(0)).toContainText(instructions_1);
    await expect(this.page.locator(this.get_template_instructions_shopee + ' > ol > li').nth(1)).toContainText(instructions_2);
    await expect(this.page.locator(this.get_template_instructions_shopee + ' > ol > li').nth(2)).toContainText(instructions_3);
    await expect(this.page.locator(this.get_template_instructions_shopee + ' > ol > li').nth(3)).toContainText(instructions_4);
}

async validateTokopediaInstruction(){
    const instructions_title = 'Langkah - langkah mendownload laporan transaksi dari toko online Tokopedia';
    const instructions_1 = 'Ke Tokopedia Seller Center.';
    const instructions_2 = 'Pilih menu Pesanan Saya.';
    const instructions_3 = 'Sebelum diexport, perhatikan batas Waktu Pesanan Dibuat.';
    const instructions_4 = 'Lalu plih Download.';

    await expect(this.page.locator(this.get_template_instructions_tokopedia + ' > span')).toContainText(instructions_title);
    await expect(this.page.locator(this.get_template_instructions_tokopedia + ' > ol > li').nth(0)).toContainText(instructions_1);
    await expect(this.page.locator(this.get_template_instructions_tokopedia + ' > ol > li').nth(1)).toContainText(instructions_2);
    await expect(this.page.locator(this.get_template_instructions_tokopedia + ' > ol > li').nth(2)).toContainText(instructions_3);
    await expect(this.page.locator(this.get_template_instructions_tokopedia + ' > ol > li').nth(3)).toContainText(instructions_4);
}

async validateTikTokInstruction(){
    const instructions_title = 'Langkah - langkah mendownload laporan dari TikTok Seller Center:';
    const instructions_1 = 'Ke TikTok Seller Center.';
    const instructions_2 = 'Pilih menu Pesanan Saya.';
    const instructions_3 = 'Sebelum diexport, perhatikan batas Waktu Pesanan Dibuat.';
    const instructions_4 = 'Lalu Pilih Download.';

    await expect(this.page.locator(this.get_template_instructions_tiktok + ' > span')).toContainText(instructions_title);
    await expect(this.page.locator(this.get_template_instructions_tiktok + ' > ol > li').nth(0)).toContainText(instructions_1);
    await expect(this.page.locator(this.get_template_instructions_tiktok + ' > ol > li').nth(1)).toContainText(instructions_2);
    await expect(this.page.locator(this.get_template_instructions_tiktok + ' > ol > li').nth(2)).toContainText(instructions_3);
    await expect(this.page.locator(this.get_template_instructions_tiktok + ' > ol > li').nth(3)).toContainText(instructions_4);
}

async validateShopifyInstruction(){
    const instructions_title = 'Langkah - langkah mendownload laporan transaksi dari Shopify.';
    const instructions_1 = 'Masuk ke Shopify Dashboard';
    const instructions_2 = 'Pilih menu Order, lalu export.';
    const instructions_3 = 'Sebelum diexport, perhatikan batas Waktu Pesanan. ';
    const instructions_4 = 'Lalu Pilih Download.';

    await expect(this.page.locator(this.get_template_instructions_shopify + ' > span')).toContainText(instructions_title);
    await expect(this.page.locator(this.get_template_instructions_shopify + ' > ol > li').nth(0)).toContainText(instructions_1);
    await expect(this.page.locator(this.get_template_instructions_shopify + ' > ol > li').nth(1)).toContainText(instructions_2);
    await expect(this.page.locator(this.get_template_instructions_shopify + ' > ol > li').nth(2)).toContainText(instructions_3);
    await expect(this.page.locator(this.get_template_instructions_shopify + ' > ol > li').nth(3)).toContainText(instructions_4);
}

async validateOfflineInstruction(){
    const instructions_title = 'Langkah - langkah mendownload laporan dari Melaka';
    const instructions_1 = 'Download template yang kami sediakan dalam bentuk dokumen CSV.';
    const instructions_2 = 'Sesuaikan isi dokumen CSV dengan kebutuhanmu.';
    const instructions_3 = 'Pilih kategori yang sesuai dari daftar yang ada di lembar ke-2 dokumen CSV.';
    const instructions_4 = 'Upload dokumen CSV yang sudah disesuaikan melalui tombol upload dokumen.';

    await expect(this.page.locator(this.get_template_instructions_offline + ' > span')).toContainText(instructions_title);
    await expect(this.page.locator(this.get_template_instructions_offline + ' > ol > li').nth(0)).toContainText(instructions_1);
    await expect(this.page.locator(this.get_template_instructions_offline + ' > ol > li').nth(1)).toContainText(instructions_2);
    await expect(this.page.locator(this.get_template_instructions_offline + ' > ol > li').nth(2)).toContainText(instructions_3);
    await expect(this.page.locator(this.get_template_instructions_offline + ' > ol > li').nth(3)).toContainText(instructions_4);
    await expect(this.page.locator(this.download_template_offline)).toHaveText('Download Template');
    await expect(this.page.locator(this.download_template_offline)).toBeEnabled();
}

async validateUploadSection(){
    const content1 = 'Pilih salah satu laporan pesanan toko online Kamu untuk melihat Analisa Pelanggan.';
    const content2 = 'Pastikan kamu memilih data milik tokomu sendiri';
    // import order data section
    await this.page.waitForSelector(this.import_section_title);
    await expect(this.page.locator(this.import_section_title)).toHaveText('Impor Data Order');
    await expect(this.page.locator(this.import_section_content).nth(0)).toHaveText(content1);
    await expect(this.page.locator(this.import_section_content).nth(1)).toHaveText(content2);
    await expect(this.page.locator('//*[contains(text(),"Hanya dapat impor dokumen .xlsx dengan 100 data pertama dan status pesanan selesai.")]')).toBeVisible();
    await expect(this.page.locator(this.upload_button)).toBeEnabled();
}

async uploadOrderEntriesFile(marketplace){
    let filePath = '';
    let filename = '';
    switch (marketplace){
        case ('shopee'):
            filePath = '/path/to/shopee.xlsx';
            filename = '';
            break;
        case ('tokopedia'):
            filePath = '/path/to/tokopedia.xlsx';
            filename = '';
            break;
        case ('tiktok'):
            filePath = '/path/to/tiktok.csv';
            filename = '';
            break;
        case ('shopify'):
            filePath = '/path/to/shopify.csv';
            filename = '';
            break;
        case ('offline'):
            filePath = '/path/to/offline.csv';
            filename = '';
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, shopify or offline');
    }
    // Locate the file input element and set the file path to upload
    await this.page.locator(this.upload_button).setInputFiles(filePath);
    await expect(this.page.locator(this.filename_text)).toContainText(filename);
    await this.page.click(this.upload_button);
}

async uploadFile(path){
    // upload file
    await this.page.locator(this.upload_button).setInputFiles(path);
}

async validateUploadWithInvalidValue(path,filename){
    let title = 'Ada kesalahan impor dokumen';
    let content = 'Kesalahan pada baris ke 1 kolom Kategori. Silakan periksa kembali dokumen Kamu.';
    await this.uploadFile(path);

    await expect(this.page.locator(this.filename_text)).toHaveText(filename);
    await this.clickSimpan();
    // --- warning notification bar
    await this.page.waitForSelector(this.import_keywords_warning__notification_bar);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_title)).toHaveText(title);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_content)).toHaveText(content);
}

async validateUploadWithInvalidFormat(path,filename){
    let title = 'Ups, format isi dokumen salah!';
    let content = 'Dapatkan template dengan mengikuti langkah - langkah dalam mendownload laporan. Jika masalah masih berlanjut, mohon hubungi admin untuk mendapatkan bantuan.';
    await this.uploadFile(path);

    await expect(this.page.locator(this.filename_text)).toHaveText(filename);
    await this.clickSimpan();
    // --- warning notification bar
    await this.page.waitForSelector(this.import_keywords_warning__notification_bar);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_title)).toHaveText(title);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_content)).toHaveText(content);
}

async validateUploadWithInvalidFileExtention(path){
    let filename = 'bannerv2.png';
    let title = 'Ada kesalahan impor dokumen';
    let content = 'Mohon impor dokumen menggunakan ekstensi .csv atau .xlsx';
    await this.uploadFile(path);
    await expect(this.page.locator(this.filename_text)).toHaveText(filename);
    // --- warning notification bar
    await this.page.waitForSelector(this.import_keywords_warning__notification_bar);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_title)).toHaveText(title);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_content)).toHaveText(content);
}

async validateUploadWithInvalidFileSize(path,filename){
    let title = 'Ukuran file terlalu besar!';
    let content = 'File yang diupload melebihi 5mb, gunakan file berukuran maksimal 5MB.';
    await this.uploadFile(path);
    await expect(this.page.locator(this.filename_text)).toHaveText(filename);
    // --- warning notification bar
    await this.page.waitForSelector(this.import_keywords_warning__notification_bar);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_title)).toHaveText(title);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_content)).toHaveText(content);
}

async validateUploadSuccess(){
    await this.page.waitForSelector(this.success_snackbar);
    await expect(this.page.locator(this.success_snackbar)).toHaveText('Upload dokumen berhasil!');
    await this.page.waitForTimeout(5000);
}

async clickDownload(){
    const downloadPromise = this.page.waitForEvent('download');
    await this.page.click(this.download_template_offline);
    const download = await downloadPromise;
    console.log(download.url());
    expect(download.url()).toBe('https://dashboard.staging.melaka.io/files/templates/import-order-melaka-template.csv')
}

async clickSimpan(){
    await this.page.click(this.submit_button);
}

async clickBatal(){
    await this.page.click(this.cancel_button);
}

async validateDownloadSuccess(){
    await this.page.waitForSelector(this.success_snackbar);
    await expect(this.page.locator(this.success_snackbar)).toHaveText('Download template berhasil!');
}

}
module.exports = {CustomerAnalysis_ImportPage};
