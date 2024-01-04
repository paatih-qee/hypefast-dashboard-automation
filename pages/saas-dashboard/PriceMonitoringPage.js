const { expect } = require("@playwright/test");
const dateFormater = require('./../../helper/dateFormater');

class PriceMonitoringPage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    // Pantau Kata Kunci Page
    // -- page title
    this.price_monitoring_page_title = '[data-testid="price-monitoring__text__title"]';
    this.price_monitoring_description = '[data-testid="price-monitoring__text__subtitle"]';
    this.price_monitoring_page_title = `//div/span[contains(text(),"Pantau Kata Kunci") and not(contains(text(),"Daftar"))]`;
    this.price_monitoring_description = 'text="Tambahkan keyword nama Produk, Melaka akan membantu memantau harganya di Marketplace"';
    // -- add keyword button
    this.add_keyword_button = '[data-testid="price-monitoring__button-add-keyword"]';
    // -- keyword list section
    this.keyword_list_icon= '[data-testid="price-monitoring__icon__keyword-list"]';
    this.keyword_list_title= '[data-testid="price-monitoring__text__keyword-list-title"]';
    // -- keyword list no keyword
    this.no_keyword_list_image= '[data-testid="price-monitoring-keyword__no-data-image"]';
    this.no_keyword_list_info= '[data-testid="price-monitoring-keyword__no-data-description"]';
    // -- keyword list subscribtion plan notification bar
    this.subscribtion_notif_bar_user_type = '[data-testid="price-monitoring-subscription__tier"]';
    this.subscribtion_notif_bar_keyword_quota = '[data-testid="price-monitoring-subscription__keyword-limit"]';
    this.subscribtion_notif_bar_contact_admin_info = '[data-testid="price-monitoring-subscription__description"]';
    this.subscribtion_notif_bar_contact_admin_link = '[data-testid="price-monitoring-subscription__cta"]';
    this.subscribtion_notif_bar_expiry_date = '[data-testid="price-monitoring-subscription__expiry-date"]';
    // -- keyword list search bar
    this.search_field = '[data-testid="price-monitoring-keyword__search-bar"]';
    // -- keywords list result section (using index)
    this.keywords_text_link = '[data-testid="price-monitoring-keyword__name"]';
    this.see_detail_keywords_link = '[data-testid="price-monitoring-keyword__button__see-detail"]';
    this.keywords_rules_price_title = '[data-testid="price-monitoring-keyword__price__label"]';
    this.keywords_rules_discount_title = '[data-testid="price-monitoring-keyword__discount__label"]';
    this.keywords_rules_frequency_title = '[data-testid="price-monitoring-keyword__frequency__label"]';
    this.keywords_rules_channel_title = '[data-testid="price-monitoring-keyword__channel__label"]';
    this.keywords_rules_price_value = '[data-testid="price-monitoring-keyword__price__value"]';
    this.keywords_rules_discount_value = '[data-testid="price-monitoring-keyword__discount__value"]';
    this.keywords_rules_frequency_value = '[data-testid="price-monitoring-keyword__frequency__value"]';
    this.keywords_rules_channel_icon_shopee_value = '[data-testid="price-monitoring-keyword__channel-shopee"]';
    this.keywords_rules_channel_icon_tokopedia_value = '[data-testid="price-monitoring-keyword__channel-tokopedia"]';
    this.keywords_status = '[data-testid="price-monitoring__text__monitoring-status"]';
    this.keywords_latest_updates = '[data-testid="price-monitoring-keyword__last-update"]';
    this.keywords_expired_info = '[data-testid="price-monitoring-keyword__keyword-expired"]';
    this.delete_keywords_button = '[data-testid="price-monitoring-keyword__button__delete"]';
    // -- keywords list result section (using index) when no result
    this.keywords_no_result_info = '[data-testid="price-monitoring-keyword__keyword-no-data"]';
    // --- warning notification bar
    this.partial_success__notification_bar='[data-testid="price-monitoring__notification-bar__partial"]';
    this.partial_success__notification_bar_title ='[data-testid="price-monitoring__notification-bar__partial__title"]';
    this.partial_success__notification_bar_content ='[data-testid="price-monitoring__notification-bar__partial__content"]';
    this.partial_success__notification_bar_mistake ='[data-testid="price-monitoring__notification-bar__partial__mistake"]';
    // --- success notification bar
    this.success__notification_bar='[data-testid="price-monitoring__notification-bar__success"]:visible';
    this.success__notification_bar_title ='[data-testid="price-monitoring__notification-bar__success__title"]:visible';
    this.success__notification_bar_content ='[data-testid="price-monitoring__notification-bar__success__content"] span span:visible';
    // Snackbars
    this.success_snackbar = '[data-testid="price-monitoring__snackbar__success"]';
    this.failed_snackbar = '[data-testid="price-monitoring__snackbar__failed"]';
    // Delete confirmation popup
    this.confirm_delete_keyword_title = '[data-testid="price-monitoring__delete-keyword__text__title"]';
    this.confirm_delete_keyword_content = '[data-testid="price-monitoring__delete-keyword__text__keyword"]';
    this.confirm_delete_keyword_cancel_button = '[data-testid="price-monitoring__delete-keyword__button__cancel"]';
    this.confirm_delete_keyword_delete_button = '[data-testid="price-monitoring__delete-keyword__button__confirm"]';
    // select keyword
    this.select_all_keyword ='[data-testid="price-monitoring-keyword__checkbox__select-all-keyword"]';
    this.select_keyword_product = '[data-testid="price-monitoring-keyword__checkbox__keyword-name"]';
    // bulk delete
    this.bulk_delete_button = '[data-testid="price-monitoring-keyword__button__bulk-delete"]';
    this.success_bulk_delete_message = '[data-testid="price-monitoring__text__bulk-delete-keyword-success__message"]';
}

async validatePriceMonitoringPage(){
    // top of page
    await this.page.waitForSelector(this.price_monitoring_page_title);
    await expect(this.page.locator(this.price_monitoring_page_title)).toHaveText('Pantau Kata Kunci');
    await expect(this.page.locator(this.price_monitoring_description)).toHaveText('Tambahkan keyword nama Produk, Melaka akan membantu memantau harganya di Marketplace');
    await expect(this.page.locator(this.add_keyword_button)).toHaveText('Tambah Keyword');
    await expect(this.page.locator(this.add_keyword_button)).toBeEnabled();
}

async clickAddKeywordButton(){
    await this.page.waitForSelector(this.add_keyword_button);
    await this.page.click(this.add_keyword_button);
    await this.page.waitForTimeout(1000);
}

async validateNoKeyword(){
    // -- keyword list section TODO
    await this.page.waitForSelector(this.keyword_list_title);
    await expect(this.page.locator(this.keyword_list_icon)).toBeVisible();
    await expect(this.page.locator(this.keyword_list_title)).toHaveText('Daftar Pantau Kata Kunci');
    // -- keyword list no keyword
    await expect(this.page.locator(this.no_keyword_list_image)).toBeVisible();
    await expect(this.page.locator(this.no_keyword_list_info)).toHaveText('Belum ada daftar pantauan harga.');
}

async validateUserType(subscribtion_plan, ex_date =''){
    // -- keyword list subscribtion plan notification bar
    switch (subscribtion_plan){
        case ('free'):
            await this.page.waitForSelector(this.subscribtion_notif_bar_user_type);
            await expect(this.page.locator(this.subscribtion_notif_bar_user_type )).toHaveText('GRATIS');
            await expect(this.page.locator(this.subscribtion_notif_bar_keyword_quota)).toHaveText('3');
            //await expect(this.page.locator(this.subscribtion_notif_bar_contact_admin_info)).toHaveText('Hubungi Admin Melaka untuk memantau lebih banyak keyword.');
            await expect(this.page.locator(this.subscribtion_notif_bar_contact_admin_link)).toHaveText('Hubungi Admin Melaka');
            await expect(this.page.locator(this.subscribtion_notif_bar_expiry_date)).not.toBeVisible();
            break;
        case ('paid'):
            await this.page.waitForSelector(this.subscribtion_notif_bar_user_type);
            await expect(this.page.locator(this.subscribtion_notif_bar_user_type )).toHaveText('JURAGAN');
            await expect(this.page.locator(this.subscribtion_notif_bar_keyword_quota)).toHaveText('50');
            await expect(this.page.locator(this.subscribtion_notif_bar_expiry_date)).toHaveText('Langganan Kedaluwarsa: ' + ex_date);
            await expect(this.page.locator(this.subscribtion_notif_bar_contact_admin_link)).not.toBeVisible();
            break;
        default:
            throw Error('Please input : free or paid');
    }
}

async searchKeyword(query){
    // top of page
    await this.page.waitForSelector(this.search_field);
    await expect(this.page.locator(this.search_field)).toHaveAttribute('placeholder','Cari keyword...');
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.search_field, query);
    await this.page.locator(this.search_field).press('Enter');
    await this.page.waitForTimeout(2000);
}

async clickLihatDetail(){
    //await this.page.click(this.keywords_text_link); // no redirection to detail page
    await this.page.click(this.see_detail_keywords_link);
    await this.page.waitForTimeout(1000);
}

async validateActiveKeyword(data){
    // -- keywords list result section (using first index)
    await this.page.waitForSelector(this.keywords_text_link);
    await expect(this.page.locator(this.keywords_text_link)).toHaveText(data.keyword);
    await expect(this.page.locator(this.keywords_text_link)).toHaveAttribute('class',/text-blue-B700/)
    await expect(this.page.locator(this.see_detail_keywords_link)).toHaveText('Lihat Detail');
    await expect(this.page.locator(this.see_detail_keywords_link)).toBeEnabled();
    await expect(this.page.locator(this.keywords_rules_price_title)).toHaveText('Aturan Harga');
    await expect(this.page.locator(this.keywords_rules_price_value)).toHaveText(data.price_rules);
    await expect(this.page.locator(this.keywords_rules_discount_title)).toHaveText('Aturan Diskon');
    await expect(this.page.locator(this.keywords_rules_discount_value)).toHaveText(data.discount_rules);
    await expect(this.page.locator(this.keywords_rules_frequency_title)).toHaveText('Frekuensi');
    await expect(this.page.locator(this.keywords_rules_frequency_value)).toHaveText(data.freq_rules);
    await expect(this.page.locator(this.keywords_rules_channel_title)).toHaveText('Toko Online');
    await this.validateChannelRules(data.channel_rules);
    // get latest update
    let last_updated = await this.page.locator(this.keywords_latest_updates).textContent();
    last_updated = last_updated.replace('Update terakhir ', '');
    await expect(this.page.locator(this.keywords_latest_updates)).toHaveText('Update terakhir '+last_updated);
    // validate hapus keyword
    await expect(this.page.locator(this.delete_keywords_button)).toHaveText('Hapus Keyword');
    await expect(this.page.locator(this.delete_keywords_button)).toBeEnabled();
}

async validateOngoingKeyword(data){
    // -- keywords list result section (using first index)
    await this.page.waitForSelector(this.keywords_text_link);
    await expect(this.page.locator(this.keywords_text_link)).toHaveText(data.keyword);
    await expect(this.page.locator(this.keywords_text_link)).toHaveAttribute('class',/text-disabled/)
    await expect(this.page.locator(this.see_detail_keywords_link)).toHaveText('Lihat Detail');
    await expect(this.page.locator(this.see_detail_keywords_link)).toBeDisabled();
    await expect(this.page.locator(this.keywords_rules_price_title)).toHaveText('Aturan Harga');
    await expect(this.page.locator(this.keywords_rules_price_value)).toHaveText(data.price_rules);
    await expect(this.page.locator(this.keywords_rules_discount_title)).toHaveText('Aturan Diskon');
    await expect(this.page.locator(this.keywords_rules_discount_value)).toHaveText(data.discount_rules);
    await expect(this.page.locator(this.keywords_rules_frequency_title)).toHaveText('Frekuensi');
    await expect(this.page.locator(this.keywords_rules_frequency_value)).toHaveText(data.freq_rules);
    await expect(this.page.locator(this.keywords_rules_channel_title)).toHaveText('Toko Online');
    await this.validateChannelRules(data.channel_rules);
    // validate status
    await expect(this.page.locator(this.keywords_latest_updates)).toHaveText('Sedang diupdate');
    // validate hapus keyword
    await expect(this.page.locator(this.delete_keywords_button)).toHaveText('Hapus Keyword');
    await expect(this.page.locator(this.delete_keywords_button)).toBeEnabled();
}

async validateKeywordResult(data){
    // -- keywords list result section (using first index)
    await this.page.waitForSelector(this.keywords_text_link);
    await expect(this.page.locator(this.keywords_text_link)).toHaveText(data.keyword);
    await expect(this.page.locator(this.keywords_rules_price_title)).toHaveText('Aturan Harga');
    await expect(this.page.locator(this.keywords_rules_price_value)).toHaveText(data.price_rules);
    await expect(this.page.locator(this.keywords_rules_discount_title)).toHaveText('Aturan Diskon');
    await expect(this.page.locator(this.keywords_rules_discount_value)).toHaveText(data.discount_rules);
    await expect(this.page.locator(this.keywords_rules_frequency_title)).toHaveText('Frekuensi');
    await expect(this.page.locator(this.keywords_rules_frequency_value)).toHaveText(data.freq_rules);
    await expect(this.page.locator(this.keywords_rules_channel_title)).toHaveText('Toko Online');
    await this.validateChannelRules(data.channel_rules);
    // validate hapus keyword
    await expect(this.page.locator(this.delete_keywords_button)).toHaveText('Hapus Keyword');
    await expect(this.page.locator(this.delete_keywords_button)).toBeEnabled();
}

async validateNoResultKeyword(data){
    let info = 'Keyword ini tidak memiliki data, silakan hapus keyword untuk ganti keyword lainnya'
      // -- keywords list result section (using first index)
      await this.page.waitForSelector(this.keywords_text_link);
      await expect(this.page.locator(this.keywords_text_link)).toHaveText(data.keyword);
      await expect(this.page.locator(this.keywords_text_link)).toHaveAttribute('class',/text-disabled/);
      await expect(this.page.locator(this.see_detail_keywords_link)).toHaveText('Lihat Detail');
      await expect(this.page.locator(this.see_detail_keywords_link)).toBeDisabled();
      await expect(this.page.locator(this.keywords_rules_price_title)).toHaveText('Aturan Harga');
      await expect(this.page.locator(this.keywords_rules_price_value)).toHaveText(data.price_rules);
      await expect(this.page.locator(this.keywords_rules_discount_title)).toHaveText('Aturan Diskon');
      await expect(this.page.locator(this.keywords_rules_discount_value)).toHaveText(data.discount_rules);
      await expect(this.page.locator(this.keywords_rules_frequency_title)).toHaveText('Frekuensi');
      await expect(this.page.locator(this.keywords_rules_frequency_value)).toHaveText(data.freq_rules);
      await expect(this.page.locator(this.keywords_rules_channel_title)).toHaveText('Toko Online');
      await this.validateChannelRules(data.channel_rules);
    // get latest update
    let last_updated = await this.page.locator(this.keywords_latest_updates).nth(0).textContent();
    last_updated = last_updated.replace('Update terakhir ', '');
    await expect(this.page.locator(this.keywords_latest_updates).nth(0)).toHaveText('Update terakhir '+last_updated);
    // validate hapus keyword
    await expect(this.page.locator(this.delete_keywords_button).nth(0)).toHaveText('Hapus Keyword');
    await expect(this.page.locator(this.delete_keywords_button)).toBeEnabled();
    // -- keywords list result section when no result
    await expect(this.page.locator(this.keywords_no_result_info).nth(0)).toHaveText(info);
}

async validateExpiredKeyword(data){
    let info = 'Langganan Kamu habis, periksa atau tingkatkan langganan untuk mengaktifkan keyword.'
    // -- keywords list result section (using first index)
    await this.page.waitForSelector(this.keywords_text_link);
    await expect(this.page.locator(this.keywords_text_link).nth(0)).toHaveText(data.keyword);
    await expect(this.page.locator(this.keywords_text_link).nth(0)).not.toBeClickable();
    await expect(this.page.locator(this.see_detail_keywords_link).nth(0)).toHaveText('Lihat Detail');
    await expect(this.page.locator(this.keywords_text_link)).toHaveAttribute('class',/text-disabled/);
    await expect(this.page.locator(this.keywords_rules_price_title).nth(0)).toHaveText('Aturan Harga');
    await expect(this.page.locator(this.keywords_rules_price_value).nth(0)).toHaveText(data.price_rules);
    await expect(this.page.locator(this.keywords_rules_discount_title).nth(0)).toHaveText('Aturan Diskon');
    await expect(this.page.locator(this.keywords_rules_discount_value).nth(0)).toHaveText(data.discount_rules);
    await expect(this.page.locator(this.keywords_rules_frequency_title).nth(0)).toHaveText('Frekuensi');
    await expect(this.page.locator(this.keywords_rules_frequency_value).nth(0)).toHaveText(data.freq_rules);
    await expect(this.page.locator(this.keywords_rules_channel_title).nth(0)).toHaveText('Toko Online');
    await this.validateChannelRules(data.channel_rules)
    // get latest update
    let last_updated = await this.page.locator(this.keywords_rules_channel_title).nth(0).textContent();
    last_updated = last_updated.replace('Update terakhir ', '');
    await expect(this.page.locator(this.keywords_latest_updates).nth(0)).toHaveText('Update terakhir '+last_updated);
    // validate hapus keyword
    await expect(this.page.locator(this.delete_keywords_button).nth(0)).toHaveText('Hapus Keyword');
    await expect(this.page.locator(this.delete_keywords_button)).toBeEnabled();
    // -- keywords list result section when no result
    await expect(this.page.locator(this.keywords_expired_info).nth(0)).toHaveText(info);
}

async validateChannelRules(channel){
    switch (channel.toLowerCase()) {
        case 'shopee & tokopedia':
            await expect(this.page.locator(this.keywords_rules_channel_icon_shopee_value)).toBeVisible();
            await expect(this.page.locator(this.keywords_rules_channel_icon_tokopedia_value)).toBeVisible();
            break;
        case 'shopee':
            await expect(this.page.locator(this.keywords_rules_channel_icon_shopee_value)).toBeVisible();
            await expect(this.page.locator(this.keywords_rules_channel_icon_tokopedia_value)).not.toBeVisible();
            break;
        case 'tokopedia':
            await expect(this.page.locator(this.keywords_rules_channel_icon_shopee_value)).not.toBeVisible();
            await expect(this.page.locator(this.keywords_rules_channel_icon_tokopedia_value)).toBeVisible();
            break;
        default:
            throw Error('invalid data : shopee & tokopedia, shopee, or tokopedia')
    }
}

async validateNotificationImportSuccess(){
    // --- success notification bar
    await this.page.waitForSelector(this.success__notification_bar)
    await expect(this.page.locator(this.success__notification_bar_title)).toHaveText('Proses Impor Berhasil');
    await expect(this.page.locator(this.success__notification_bar_content)).toHaveText('Kami sedang mengumpulkan informasi Anda. Mohon tunggu 5-10 menit.');
}

async validateNotificationImportPartialSuccess(){
    // --- success notification bar
    await this.page.waitForSelector(this.success__notification_bar)
    await expect(this.page.locator(this.success__notification_bar_title)).toHaveText('Proses Impor Sebagian Berhasil');
    await expect(this.page.locator(this.success__notification_bar_content).nth(0)).toHaveText('Kami sedang mengumpulkan informasi Anda. Mohon tunggu 5-10 menit.');
    await expect(this.page.locator(this.success__notification_bar_content).nth(1)).toHaveText('Ada kesalahan pada baris ke 3. Silakan periksa kembali dokumen Kamu.');
}

async validateSnackbarImportPartialSuccess(total_failed,total_keyword){
    let message = 'Tambah '+total_failed+' dari '+total_keyword+' Keyword berhasil'
    // Snackbars partial success
    await this.page.waitForSelector(this.success_snackbar)
    await expect(this.page.locator(this.success_snackbar)).toHaveText(message);
}

async validateSnackbarImportFailed(){
    let message = 'Semua Keyword gagal ditambahkan. Periksa kembali dokumen Kamu'
    // Snackbars failed
    await this.page.waitForSelector(this.failed_snackbar)
    await expect(this.page.locator(this.failed_snackbar)).toHaveText(message);
}

async clickDeleteKeyword(){
    await this.page.click(this.delete_keywords_button);
}

async confirmToDeleteKeyword(product_name){
    const title = 'Hapus Keyword';
    const content = await product_name;

    await this.page.waitForSelector(this.confirm_delete_keyword_title);
    await expect(this.page.locator(this.confirm_delete_keyword_title)).toHaveText(title);
    await expect(this.page.locator(this.confirm_delete_keyword_content)).toHaveText(content);
    await expect(this.page.locator(this.confirm_delete_keyword_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.confirm_delete_keyword_delete_button)).toBeEnabled();
    // click confirm to delete keyword
    await this.page.click(this.confirm_delete_keyword_delete_button);
    await expect(this.page.getByText('Hapus keyword berhasil!')).toBeVisible({timeout:20000});
}

async cancelToDeleteKeyword(){
    const title = '';
    const content = '';

    await this.page.waitForSelector(this.confirm_delete_keyword_title);
    await expect(this.page.locator(this.confirm_delete_keyword_title)).toHaveText(message);
    await expect(this.page.locator(this.confirm_delete_keyword_content)).toHaveText(message);
    await expect(this.page.locator(this.confirm_delete_keyword_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.confirm_delete_keyword_delete_button)).toBeEnabled();
    // click cancel to delete keyword
    await this.page.click(this.confirm_delete_keyword_cancel_button);
}

async validateKeywordDeleted(){
    // -- keyword list section TODO
    await this.page.waitForSelector(this.keyword_list_title);
    await expect(this.page.locator(this.keyword_list_icon)).toBeVisible();
    await expect(this.page.locator(this.keyword_list_title)).toHaveText('Daftar Pantau Kata Kunci');
    // -- keyword list no keyword
    await expect(this.page.locator(this.no_keyword_list_image)).toBeVisible();
    await expect(this.page.locator(this.no_keyword_list_info)).toHaveText('Maaf, tidak ada hasil sesuai pencarianUbah pencarian untuk menampilkan data.');
}

async selectAndDeleteAllKeyword(){
    await expect(this.page.locator(this.select_all_keyword)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.select_all_keyword)).not.toBeChecked();
    await expect(this.page.locator(this.select_keyword_product).nth(0)).not.toBeChecked();
    await this.page.click(this.select_all_keyword);
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.select_all_keyword)).toBeChecked({timeout:10000});
    await expect(this.page.locator(this.select_keyword_product).nth(0)).toBeChecked();
    await expect(this.page.locator(this.bulk_delete_button)).toBeVisible({timeout:10000});
    await this.page.click(this.bulk_delete_button);
}

async confirmToBulkDeleteKeyword(){
    const title = 'Hapus Keyword';

    await this.page.waitForSelector(this.confirm_delete_keyword_title);
    await expect(this.page.locator(this.confirm_delete_keyword_title)).toHaveText(title);
    await expect(this.page.locator(this.confirm_delete_keyword_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.confirm_delete_keyword_delete_button)).toBeEnabled();
    // click confirm to delete keyword
    await this.page.click(this.confirm_delete_keyword_delete_button);
    await expect(this.page.locator(this.success_bulk_delete_message)).toBeVisible({timeout:10000});
}

}

module.exports = { PriceMonitoringPage };