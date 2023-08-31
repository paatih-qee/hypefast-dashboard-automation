
const { expect } = require("@playwright/test");

class PromotionPage {

constructor(page) {
    this.page = page;
    this.daftar_promosi_header = '[data-testid="promotion__text__promotion-list-header"]';
    // filter
    this.filter_button_mobile = '[data-testid="promotion__button__filter-mobile"]'
    this.toko_online_dropdown = '[data-testid="promotion__dropdown__online-shop"]';
    this.toko_online_shopee_dropdown_list = '(//span[@class="flex items-center gap-2 text-he"])[2]';
    this.toko_online_tokopedia_dropdown_list = '(//span[@class="flex items-center gap-2 text-he"])[3]';
    this.toko_online_tiktok_dropdown_list = '(//span[@class="flex items-center gap-2 text-he"])[4]';
    this.tipe_promosi_dropdown = '[data-testid="promotion__dropdown__promotion-type"]';
    this.tipe_promosi_diskon_dropdownlist = '(//span[@class="flex items-center gap-2 text-he"])[4]';
    this.tipe_promosi_voucher_toko_dropdownlist = '(//span[@class="flex items-center gap-2 text-he"])[3]';
    this.tipe_promosi_voucher_produk_dropdownlist = '(//span[@class="flex items-center gap-2 text-he"])[2]';
    // this.waktu_mulai_datepicker = '[data-testid="promotion__datepicker__start-time"]';
    // this.waktu_berakhir_datepicker = '[data-testid="promotion__datepicker__end-time"]';
    this.waktu_mulai_datepicker = '//input[@type="date"]//ancestor::div[@class="relative"]//label//span';
    this.waktu_berakhir_datepicker = '//input[@type="date"]//ancestor::div[@class="relative"]//label//span';
    this.atur_ulang_filter_base_button_text = '[data-testid="promotion__base_button_text__reset-filter"]';
    this.terapkan_button = '[data-testid="promotion__button__apply"]';
    this.toko_online_dropdown_selected = '[data-testid="promotion__dropdown__online-shop"]>button>span:nth-child(1)'
    this.tipe_promosi_dropdown_selected = '[data-testid="promotion__dropdown__promotion-type"]>button>span:nth-child(1)'
    // chips
    this.semua_status_chips = '[data-testid="promotion__chips__all-status"]';
    this.dijadwalkan_status_chips = '[data-testid="promotion__chips__scheduled-status"]';
    this.dalam_proses_status_chips = '[data-testid="promotion__chips__inprogress-status"]';
    this.sedang_berlangsung_status_chips = '[data-testid="promotion__chips__ongoing-status"]';
    this.selesai_status_chips = '[data-testid="promotion__chips__ended-status"]';
    this.draft_status_chips = '[data-testid="promotion__chips__draft-status"]';
    // sync stuff
    this.update_terakhir_pada_waktu_text = '[data-testid="promotion__text__last-update"]';
    this.sinkronisasi_data_dari_toko_online_base_button_text = '[data-testid="promotion__base_button_text__sync-data-from-online-store"]';
    // promotion list
    this.promotion_list_marketplace_name_text = '[data-testid="promotion__text__promotion-list-mp-name"]';
    this.promotion_list_tipe_promosi_text = '[data-testid="promotion__text__promotion-list-promotion-type"]>span';
    this.promotion_list_tipe_multi_promosi_text = '[data-testid="promotion__text__promotion-list-promotion-type"]';
    // this.promotion_list_status_promosi_text = '[data-testid="promotion__text__promotion-list-promotion-status"]';
    this.promotion_list_status_promosi_text = '[data-testid="promotion__text__promotion-list-promotion-status"]>div>span';
    //this.promotion_list_nama_promosi_text = '[data-testid="promotion__text__promotion-list-promotion-name"]';
    this.promotion_list_nama_promosi_text = '[data-testid="promotion__text__promotion-list-promotion-name"]>span>span~span';
    this.promotion_list_nama_promosi_multi_text = '[data-testid="promotion__text__promotion-list-promotion-name"]>span';
    this.promotion_list_start_time_promosi_text = '[data-testid="promotion__text__promotion-list-start-time"]';
    this.promotion_list_end_time_promosi_text = '[data-testid="promotion__text__promotion-list-end-time"]';
    this.promotion_list_penjualan_dari_promosi_text = '[data-testid="promotion__text__promotion-list-sales-from-promotion"]';
    this.promotion_list_pengeluaran_promosi_text = '[data-testid="promotion__text__promotion-list-promotion-expenses"]';
    this.promotion_list_lihat_detail_button = '[data-testid="promotion__button__promotion-list-see_detail"]:visible';
    this.promotion_list_dropdownMobileDrawer = '[data-testid="promotion__promotion_list_dropdownMobileDrawer__promotion-list"]';
    //this.promotion_list_dropdownMobileDrawer = '(//button[contains(@id, "headlessui-menu-button")])[2]';
    this.promotion_list_edit_dropdownItemProps = '[data-testid="promotion__promotion_list_dropdownItemProps__promotion-list-edit"]';
    this.promotion_list_delete_dropdownItemProps = '[data-testid="promotion__promotion_list_dropdownItemProps__promotion-list-delete"]';
    this.promotion_list_duplicate_dropdownItemProps = '[data-testid="promotion__promotion_list_dropdownItemProps__promotion-list-duplicate"]';
    this.promotion_list_ended_dropdownItemProps = '[data-testid="promotion__promotion_list_dropdownItemProps__promotion-list-ended"]';
    this.buat_promosi_baru_btn = '[data-testid="promotion__button__buat_promosi_baru"] > span';
    this.popup_tipe_promosi_voucher_toko_btn = '[data-testid="promotion__button__voucher-toko"]';
    this.popup_tipe_promosi_voucher_produk_btn = '[data-testid="promotion__button__voucher-produk"]';
    this.popup_tipe_promosi_diskon_btn = '[data-testid="promotion__button__diskon"]';
    this.popup_tipe_pilih_dan_lanjutkan_btn = '[data-testid="promotion__button__pilihan-dan-lanjutkan"]';
    this.previous_page_arrow = '[data-testid="promotion__arrow__previous-page"]';
    this.next_page_arrow = '[data-testid="promotion__arrow__next-page"]';
    this.number_first_page_text = '[data-testid="promotion__text__number-first-page"]';
    this.number_last_page_text = '[data-testid="promotion__text__number-last-page"]';
    this.jumlah_toko_online_text = '[data-testid="promotion__text__total-marketplace"]';
    this.jumlah_toko_online_expand = '[data-testid="promotion__text__total-marketplace"]~svg';
    this.lanjutkan_draft_button = '[data-testid="promotion__button__continue-draft"]';
    // Popup delete promotion confirmation
    this.popup_header_hapus_promosi_text = '[data-testid="promotion-popup__text__delete-promotion-popup"]';
    this.popup_hapus_promosi_button = '[data-testid="promotion-popup__button__delete-promotion"]';
    this.popup_batalkan_button = '[data-testid="promotion-popup__button__cancel"]';
    // Popup Koneksikan Toko Online
    this.popup_marketplace_connection_close_icon = '[data-testid="marketplace-connection-popup__close"]';
    this.popup_marketplace_connection_title = '[data-testid="marketplace-connection-popup__text__title"]';
    this.popup_marketplace_connection_content = '[data-testid="marketplace-connection-popup__text__content"]';
    this.popup_marketplace_connection_kembali_button = '[data-testid="marketplace-connection-popup__button__back"]';
    this.popup_marketplace_connection_koneksikan_toko_button = '[data-testid="marketplace-connection-popup__button__connect-marketplace"]';
    // Sync Product Information
    this.default_notification_sync_product_title = '[data-testid="promotion__text__notification-bar-sync-product-title"]';
    this.default_notification_sync_product_content = '[data-testid="promotion__text__notification-bar-sync-product-content"]';
    this.notification_last_sync_product_text_info = '[data-testid="promotion__text__last-sync-product-info"]';
    this.no_data_information = 'text="Maaf, tidak ada hasil sesuai filter."';
    this.no_data_information2 = 'text="Belum ada promosi."';
    this.popup_duplicate_promotion = '[data-testid="promotion-popup__text__copy-promotion-popup"]';
    this.duplicate_promotion_btn = '[data-testid="promotion-popup__button__copy-promotion"]';
    // popup end confirmation
    this.popup_end_button = '[data-testid="promotion-popup__button__stop-promotion"]';
    //snack bar
    //this.promotion_page_snackbar = '[data-testid="promotion__text__snackbar"]';
    this.promotion_page_snackbar = '//html/body/div/div/div[3]/div[3]/div[2]/div/div/div/span';
    this.search_promotion_field = '[data-testid="promotion__field__search-promotion"]'
}

async clickCreateNewPromotionButton() {
    await this.page.waitForSelector(this.buat_promosi_baru_btn,{timeout:20000});
    await expect(this.page.locator(this.buat_promosi_baru_btn)).toBeEnabled();
    await this.page.click(this.buat_promosi_baru_btn);
}

async createNewShopVoucher() {
    await this.clickCreateNewPromotionButton();
    await this.page.waitForSelector(this.popup_tipe_promosi_voucher_toko_btn,{timeout:20000});
    await this.page.click(this.popup_tipe_promosi_voucher_toko_btn);
    await this.page.click(this.popup_tipe_pilih_dan_lanjutkan_btn);
}

async createNewProductVoucher() {
    await this.clickCreateNewPromotionButton();
    await this.page.waitForSelector(this.popup_tipe_promosi_voucher_produk_btn,{timeout:20000});
    await this.page.click(this.popup_tipe_promosi_voucher_produk_btn);
    await this.page.click(this.popup_tipe_pilih_dan_lanjutkan_btn);
}

async createNewDiscount() {
    await this.clickCreateNewPromotionButton();
    await this.page.waitForSelector(this.popup_tipe_promosi_diskon_btn,{timeout:20000});
    await this.page.click(this.popup_tipe_promosi_diskon_btn);
    await this.page.waitForTimeout(2000);
    await this.page.click(this.popup_tipe_pilih_dan_lanjutkan_btn);
}

async searchPromotion(promotion_data) {
    await this.page.locator(this.search_promotion_field).isVisible();
    await this.page.fill(this.search_promotion_field, await promotion_data.promotion_name);
}

async verifySinglePromotionData(promotion_data) {
    await this.page.waitForSelector(this.promotion_list_marketplace_name_text,{timeout:20000});
    try {
        console.log('validate if the promotion is on process')
        await expect(this.page.locator(this.dalam_proses_status_chips)).toHaveText('Dalam Proses (1)',{timeout:10000});
        await this.page.click(this.semua_status_chips);
        await this.page.click(this.dijadwalkan_status_chips);
        await expect(this.page.locator(this.dalam_proses_status_chips)).toHaveText('Dalam Proses (0)');
    } catch (error) {
        console.log('need to wait until 3 second')
        await this.page.waitForTimeout(3000);
        await this.page.click(this.semua_status_chips);
        await this.page.click(this.dijadwalkan_status_chips);
        await expect(this.page.locator(this.dalam_proses_status_chips)).toHaveText('Dalam Proses (0)');
    }
    await expect(this.page.locator(this.promotion_list_marketplace_name_text).nth(0)).toHaveText(await promotion_data.marketplace_name);
    await expect(this.page.locator(this.promotion_list_tipe_promosi_text).nth(0)).toHaveText(await promotion_data.promotion_type);
    await expect(this.page.locator(this.promotion_list_nama_promosi_text).nth(0)).toContainText(await promotion_data.promotion_name);
    await expect(this.page.locator(this.promotion_list_start_time_promosi_text).nth(0)).toHaveText(await promotion_data.promotion_list_start_time+' - ');
    await expect(this.page.locator(this.promotion_list_end_time_promosi_text).nth(0)).toHaveText(await promotion_data.promotion_list_end_time);
}

async verifySinglePromotionDataDraft(promotion_data) {
    await this.page.waitForSelector(this.promotion_list_marketplace_name_text,{timeout:20000});
    await expect(this.page.locator(this.promotion_list_marketplace_name_text).nth(0)).toHaveText(await promotion_data.marketplace_name);
    await expect(this.page.locator(this.promotion_list_tipe_promosi_text).nth(0)).toHaveText(await promotion_data.promotion_type);
    await expect(this.page.locator(this.promotion_list_nama_promosi_text).nth(0)).toContainText(await promotion_data.promotion_name);
    await expect(this.page.locator(this.promotion_list_start_time_promosi_text).nth(0)).toHaveText(await promotion_data.promotion_list_start_time+' - ');
    await expect(this.page.locator(this.promotion_list_end_time_promosi_text).nth(0)).toHaveText(await promotion_data.promotion_list_end_time);
}

async verifySinglePromotionDataWithStatus(promotion_data, status) {
    await this.page.waitForSelector(this.promotion_list_marketplace_name_text,{timeout:20000});
    await expect(await promotion_data.marketplace_name).toContainText(this.page.locator(this.promotion_list_marketplace_name_text+">> nth=0"));
    await expect(await promotion_data.marketplace_name).toContainText(this.page.locator(this.promotion_list_tipe_promosi_text+">> nth=0"));
    await expect(await promotion_data.promotion_name).toContainText(this.page.locator(this.promotion_list_nama_promosi_text+">> nth=0"));
    await expect(await promotion_data.promotion_start_time).toContainText(this.page.locator(this.promotion_list_start_time_promosi_text+">> nth=0"));
    await expect(await promotion_data.promotion_end_time).toContainText(this.page.locator(this.promotion_list_end_time_promosi_text+">> nth=0"));
    await expect(status).toHaveText(this.page.locator(this.promotion_list_status_promosi_text+">> nth=0"));
}

async verifyPromotionStatusAlreadyChangedAndGoneFromList(promotion_data) {
    await this.page.waitForTimeout(3000);
    const noDataInformation = await this.page.locator(this.no_data_information).isVisible();
    if (noDataInformation) {
        await expect(this.page.locator(this.no_data_information)).toBeVisible();
    } else
        await expect(this.page.locator(this.promotion_name).nth(0)).not.toHaveText(await promotion_data.promotion_name);
        await expect(this.page.locator(this.promotion_list_tipe_promosi_text).nth(0)).not.toHaveText(await promotion_data.promotion_type);
        await expect(this.page.locator(this.promotion_list_start_time_promosi_text).nth(0)).not.toHaveText(await promotion_data.promotion_start_time);
        await expect(this.page.locator(this.promotion_list_end_time_promosi_text).nth(0)).not.toHaveText(await promotion_data.promotion_end_time);
}

async deleteSinglePromotion(promotion_data) {
    await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
    await this.page.click(this.promotion_list_delete_dropdownItemProps+">> nth=0");
    // Delete popup confirmation
    await this.page.click(this.popup_hapus_promosi_button);
    // Assert snackbar success delete
    // Assert that promotion gone from promotion list
    try {
        await this.page.waitForTimeout(3000);
        await this.page.fill(this.search_promotion_field, '');
        await this.page.fill(this.search_promotion_field, await promotion_data.promotion_name);
        const noDataInformation = await this.page.locator(this.no_data_information).isVisible();
        const noDataInformation2 = await this.page.locator(this.no_data_information2).isVisible();
        if (noDataInformation) {
            await expect(this.page.locator(this.no_data_information)).toBeVisible();
        } else if (noDataInformation2) {
            await expect(this.page.locator(this.no_data_information2)).toBeVisible();
        } else
            await expect(this.page.locator(this.promotion_list_nama_promosi_text).nth(0)).not.toHaveText(await promotion_data.promotion_name);
    } catch (error) {
        console.log('Need to reload after delete promotion')
        // Reload page
        await this.page.reload();
        // Assert promotion after deleted
        await this.page.waitForSelector(this.search_promotion_field,{timeout:12000});
        await this.page.fill(this.search_promotion_field, '');
        await this.page.fill(this.search_promotion_field, await promotion_data.promotion_name);
        const noDataInformation = await this.page.locator(this.no_data_information).isVisible();
        const noDataInformation2 = await this.page.locator(this.no_data_information2).isVisible();
        if (noDataInformation) {
            await expect(this.page.locator(this.no_data_information)).toBeVisible();
        } else if (noDataInformation2) {
            await expect(this.page.locator(this.no_data_information2)).toBeVisible();
        } else
            await expect(this.page.locator(this.promotion_list_nama_promosi_text).nth(0)).not.toHaveText(await promotion_data.promotion_name);
    }
}

async verifiedDraftDeleted(promotion_name) {
    await this.page.waitForTimeout(3000);
    const noDataInformation = await this.page.locator(this.no_data_information).isVisible();
    const noDataInformation2 = await this.page.locator(this.no_data_information2).isVisible();
    if (noDataInformation) {
        await expect(this.page.locator(this.no_data_information)).toBeVisible();
    } else if (noDataInformation2) {
        await expect(this.page.locator(this.no_data_information2)).toBeVisible();
    } else
        await expect(this.page.locator(this.promotion_list_nama_promosi_text).nth(0)).not.toHaveText(await promotion_name.promotion_name);
}

async editSinglePromotion() {
    await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.promotion_list_edit_dropdownItemProps+">> nth=0")).toBeVisible();
}

async endSinglePromotion() {
    await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.promotion_list_ended_dropdownItemProps+">> nth=0")).toBeVisible();
    await this.page.click(this.promotion_list_ended_dropdownItemProps+">> nth=0");
    await this.page.click(this.popup_batalkan_button);
    await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
    await this.page.click(this.promotion_list_ended_dropdownItemProps+">> nth=0");
    await this.page.click(this.popup_end_button);
}

async clickDuplicatePromotion() {
    await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.promotion_list_duplicate_dropdownItemProps+">> nth=0")).toBeVisible();
    await this.page.click(this.promotion_list_duplicate_dropdownItemProps+">> nth=0");
    await expect(this.page.locator(this.popup_duplicate_promotion)).toBeVisible();
    await this.page.click(this.duplicate_promotion_btn);
}

async clickDuplicatePromotionNotAvailable() {
    await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.promotion_list_duplicate_dropdownItemProps+">> nth=0")).toBeVisible();
    await this.page.click(this.promotion_list_duplicate_dropdownItemProps+">> nth=0");
    await expect(this.page.locator(this.promotion_page_snackbar)).toHaveText('Duplikasi dapat dilakukan setelah periode promosi berakhir');
}

async verifyButtonVisible(action_button) {
    await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
    if (action_button == 'End'){
        await expect(this.page.locator(this.promotion_list_ended_dropdownItemProps+">> nth=0")).toBeVisible();
    } else if (action_button == 'Delete'){
        await expect(this.page.locator(this.promotion_list_delete_dropdownItemProps+">> nth=0")).toBeVisible();
    } else if (action_button == 'Duplicate'){
        await expect(this.page.locator(this.promotion_list_duplicate_dropdownItemProps+">> nth=0")).toBeVisible();
    }
    await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
}

async verifyButtonNotVisible(action_button) {
    await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
    if (action_button == 'End'){
        await expect(this.page.locator(this.promotion_list_ended_dropdownItemProps+">> nth=0")).not.toBeVisible();
    } else if (action_button == 'Delete'){
        await expect(this.page.locator(this.promotion_list_delete_dropdownItemProps+">> nth=0")).not.toBeVisible();
    } else if (action_button == 'Duplicate'){
        await expect(this.page.locator(this.promotion_list_duplicate_dropdownItemProps+">> nth=0")).not.toBeVisible();
    }
    await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
}

async verifyPromotionDateUpdatedToCurrentDate() {
    const end_date = await this.setDate(0);
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.promotion_list_end_time_promosi_text+">> nth=0")).toHaveText(end_date);
}

async verifyMultiplePromotionData(promotion_data) {
    try {
        console.log('validate if the promotion is on process')
        await expect(this.page.locator(this.dalam_proses_status_chips)).toHaveText('Dalam Proses (1)',{timeout:10000});
        await this.page.click(this.semua_status_chips);
        await this.page.click(this.dijadwalkan_status_chips);
        await expect(this.page.locator(this.dalam_proses_status_chips)).toHaveText('Dalam Proses (0)');
    } catch (error) {
        console.log('need to wait until 3 second')
        await this.page.waitForTimeout(3000);
        await this.page.click(this.semua_status_chips);
        await this.page.click(this.dijadwalkan_status_chips);
        await expect(this.page.locator(this.dalam_proses_status_chips)).toHaveText('Dalam Proses (0)');
    }
    // Verify total marketplace
    await this.page.locator(this.jumlah_toko_online_expand+">> nth=0").first().waitFor();
    await expect(this.page.locator(this.jumlah_toko_online_text+">> nth=0")).toHaveText('2 toko online');
    await this.page.click(this.jumlah_toko_online_expand+">> nth=0");
    // Verify data shopee
    //await expect(this.page.locator(this.promotion_list_marketplace_name_text+">> nth=0")).toHaveText(await promotion_data.marketplace_name[0]);
    await expect(this.page.locator(this.promotion_list_tipe_multi_promosi_text+">> nth=0")).toContainText(await promotion_data.promotion_type);
    await expect(this.page.locator(this.promotion_list_nama_promosi_multi_text+">> nth=0")).toHaveText(await promotion_data.promotion_name);
    await expect(this.page.locator(this.promotion_list_start_time_promosi_text+">> nth=0")).toHaveText(await promotion_data.promotion_list_start_time+' - ');
    await expect(this.page.locator(this.promotion_list_end_time_promosi_text+">> nth=0")).toHaveText(await promotion_data.promotion_list_end_time);
    // Verify data tokopedia
    //await expect(this.page.locator(this.promotion_list_marketplace_name_text+">> nth=1")).toHaveText(await promotion_data.marketplace_name[1]);
    await expect(this.page.locator(this.promotion_list_tipe_multi_promosi_text+">> nth=0")).toContainText(await promotion_data.promotion_type);
    await expect(this.page.locator(this.promotion_list_nama_promosi_multi_text+">> nth=1")).toHaveText(await promotion_data.promotion_name);
    await expect(this.page.locator(this.promotion_list_start_time_promosi_text+">> nth=1")).toHaveText(await promotion_data.promotion_list_start_time+' - ');
    await expect(this.page.locator(this.promotion_list_end_time_promosi_text+">> nth=1")).toHaveText(await promotion_data.promotion_list_end_time);
}

async checkDetailTokpedMulti(){
    const marketplaceName = await this.page.textContent(this.promotion_list_marketplace_name_text+">> nth=0");
    if (marketplaceName == "Tokopedia"){
        await this.page.click(this.promotion_list_lihat_detail_button+">> nth=0");
    }
    else {
        await this.page.click(this.promotion_list_lihat_detail_button+">> nth=1");
    }
}

async checkDetailShopeeMulti(){
    const marketplaceName = await this.page.textContent(this.promotion_list_marketplace_name_text+">> nth=0");
    if (marketplaceName == "Shopee"){
        await this.page.click(this.promotion_list_lihat_detail_button+">> nth=0");
    }
    else {
        await this.page.click(this.promotion_list_lihat_detail_button+">> nth=1");
    }
}

async deleteTokopediaFromMultiDiscount(){
    const marketplaceName = await this.page.textContent(this.promotion_list_marketplace_name_text+">> nth=0");
    if (marketplaceName == "Tokopedia"){
        //delete tokopedia
        await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
        await this.page.click(this.promotion_list_delete_dropdownItemProps+">> nth=0");
        // Delete popup confirmation
        await this.page.click(this.popup_hapus_promosi_button);
        //expect sukses hapus
    }
    else {
        //delete tokopedia
        await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=1");
        await this.page.click(this.promotion_list_delete_dropdownItemProps+">> nth=0");
        // Delete popup confirmation
        await this.page.click(this.popup_hapus_promosi_button);
        //expect sukses hapus
    }
}

async deleteShopeeFromMultiDiscount(){
    const marketplaceName = await this.page.textContent(this.promotion_list_marketplace_name_text+">> nth=0");
    if (marketplaceName == "Shopee"){
        //delete shopee
        await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
        await this.page.click(this.promotion_list_delete_dropdownItemProps+">> nth=0");
        // Delete popup confirmation
        await this.page.click(this.popup_hapus_promosi_button);
        //expect sukses hapus
    }
    else {
        //delete shopee
        await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=1");
        await this.page.click(this.promotion_list_delete_dropdownItemProps+">> nth=0");
        // Delete popup confirmation
        await this.page.click(this.popup_hapus_promosi_button);
        //expect sukses hapus
    }
}

async deleteTokopediaFromMultiMarketplacePromotion(promotion_name) {
    // Delete tokopedia promotion
    await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
    await this.page.click(this.promotion_list_delete_dropdownItemProps+">> nth=0");
    // Delete popup confirmation
    await this.page.click(this.popup_hapus_promosi_button);
    // Assert promotion name
    await this.page.waitForTimeout(3000);
    const get_promotion_name = await this.page(this.promotion_list_nama_promosi_text+">> nth=0");
    expect(get_promotion_name+">> nth=0").toHaveText(promotion_name);
    expect(get_promotion_name+">> nth=1").not.toHaveText(promotion_name);
    // Assert marketplace
    const get_promotion_marketplace = await this.page(this.promotion_list_marketplace_name_text+">> nth=0");
    expect(get_promotion_marketplace+">> nth=0").toHaveText('Shopee');
}

async deleteTokopediaAndThenShopee(promotion_name) {
    //delete tokopedia
    const marketplaceName = await this.page.textContent(this.promotion_list_marketplace_name_text+">> nth=0");
    if (marketplaceName == "Tokopedia"){
        await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
        await this.page.click(this.promotion_list_delete_dropdownItemProps+">> nth=0");
        // Delete popup confirmation
        await this.page.click(this.popup_hapus_promosi_button);
    }
    else {
        await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=1");
        await this.page.click(this.promotion_list_delete_dropdownItemProps+">> nth=0");
        // Delete popup confirmation
        await this.page.click(this.popup_hapus_promosi_button);
    }
    await this.page.waitForTimeout(3000);
    //delete shopee
    const marketplaceNameShopee = await this.page.textContent(this.promotion_list_marketplace_name_text+">> nth=0");
    if (marketplaceNameShopee == "Shopee"){
        await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
        await this.page.click(this.promotion_list_delete_dropdownItemProps+">> nth=0");
        // Delete popup confirmation
        await this.page.click(this.popup_hapus_promosi_button);
    }
    else {
        await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=1");
        await this.page.click(this.promotion_list_delete_dropdownItemProps+">> nth=0");
        // Delete popup confirmation
        await this.page.click(this.popup_hapus_promosi_button);
    }
    await this.page.waitForTimeout(3000);
}

async deleteShopeeFromMultiMarketplacePromotion(promotion_name) {
    await this.page.waitForTimeout(3000);
    // Delete shopee promotion
    await this.page.click(this.jumlah_toko_online_text+">> nth=0");
    await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
    await this.page.click(this.promotion_list_delete_dropdownItemProps);
    // Delete popup confirmation
    await this.page.click(this.popup_hapus_promosi_button);
    // Assert promotion name
    await this.page.waitForTimeout(3000);
    /*const get_promotion_name = await this.page(this.promotion_list_nama_promosi_text+">> nth=0");
    expect(get_promotion_name+">> nth=0").toHaveText(promotion_name);
    expect(get_promotion_name+">> nth=1").not.toHaveText(promotion_name);*/
    await expect(this.page.locator(this.promotion_list_marketplace_name_text+">> nth=0")).toHaveText('Tokopedia');
    // Assert marketplace
    /*const get_promotion_marketplace = await this.page(this.promotion_list_marketplace_name_text+">> nth=0");
    expect(get_promotion_marketplace+">> nth=0").toHaveText('Tokopedia');*/
}

async clickLihatDetail() {
    await this.page.click(this.promotion_list_lihat_detail_button+">> nth=0");
    await this.page.waitForTimeout(3000);
}

async clickLanjutkanDraft() {
    await this.page.click(this.lanjutkan_draft_button+">> nth=0");
}

async clickResetButton() {
    // Click reset button
    await this.page.click(this.atur_ulang_filter_base_button_text);
    // Verify all value back to the default
    await this.page.waitForTimeout(3000);
    await this.verifyDefaultFilter();
}

async clickApplyButton() {
    // Click reset button
    await this.page.click(this.terapkan_button);
}

async verifyDefaultFilter() {
    // Default filter
    await expect(this.page.locator(this.toko_online_dropdown_selected)).toHaveText('Semua');
    await expect(this.page.locator(this.tipe_promosi_dropdown_selected)).toHaveText('Semua');
    await expect(this.page.locator(this.waktu_mulai_datepicker+">> nth=0")).toBeVisible();
    await expect(this.page.locator(this.waktu_mulai_datepicker+">> nth=0")).toHaveText("Waktu Mulai");
    await expect(this.page.locator(this.waktu_berakhir_datepicker+">> nth=1")).toBeVisible();
    await expect(this.page.locator(this.waktu_berakhir_datepicker+">> nth=1")).toHaveText("Waktu Berakhir");
}

async filterBasedOnPeriodTimeAndverifyListPromotion() {
    // check mobile view
    await this.checkFilterOnMobile();
    // Define promotion period time
    const start_time = await this.setDate(170)
    const end_time = await this.setDate(170)
    // Input date
    await this.page.fill(this.waktu_mulai_datepicker, start_time);
    await this.page.fill(this.waktu_berakhir_datepicker, end_time);
    // Click apply button
    await this.page.click(this.terapkan_button);
    // Assert promotion list after filter based on online shop
    await this.page.waitForTimeout(3000);
    for (let x = 0; x < promotion_list_start_time_promosi_text.length; x++)  {
        await expect(this.page.locator(this.promotion_list_start_time_promosi_text).nth(x).textContent()).toHaveText(start_time);
    }
}

async filterBasedOnOnlineShopAndverifyListPromotion(online_shop) {
    // check mobile view
    //await this.checkFilterOnMobile(); Need to fix hidden element from FE
    // Click online shop dropdown
    await this.page.click(this.toko_online_dropdown);
    // Select online shop in dropdown list
    if (online_shop === 'Shopee') {
        await this.page.click(this.toko_online_tokopedia_dropdown_list);
    } else if (online_shop === 'Tokopedia') {
        await this.page.click(this.toko_online_shopee_dropdown_list);
    } else if (online_shop === 'Tiktok') {
        await this.page.click(this.toko_online_tiktok_dropdown_list);
    }
    // Click apply button
    await this.page.click(this.terapkan_button);
    // Assert promotion list after filter based on online shop
    await this.page.waitForTimeout(3000);
    let total_list = await this.page.locator(this.promotion_list_marketplace_name_text).count();
    let total_multi_list = await this.page.locator(this.jumlah_toko_online_text).count();
    if (total_list != 0) {
        for (let x = 0; x < total_list; x++)  {
            await expect(this.page.locator(this.promotion_list_marketplace_name_text).nth(x)).toHaveText(online_shop);
        }
    } else if (total_multi_list != 0) {
        expect(this.page.locator(this.jumlah_toko_online_text)).toBeVisible();
        console.log('only multi discount displayed');
    } else {
        expect(this.page.locator(this.no_data_information)).toBeVisible();
    }
}

async filterBasedOnPromotionTypeAndverifyListPromotion(promotion_type) {
    // check mobile view
    // await this.checkFilterOnMobile(); need to fix hidden element from FE
    // Click promotion type dropdown
    await this.page.click(this.tipe_promosi_dropdown);
    if (promotion_type == 'Diskon') {
        await this.page.click(this.tipe_promosi_voucher_toko_dropdownlist);
        await this.page.click(this.tipe_promosi_voucher_produk_dropdownlist);
    } else if (promotion_type == 'Voucher Toko'){
        await this.page.click(this.tipe_promosi_diskon_dropdownlist);
        await this.page.click(this.tipe_promosi_voucher_produk_dropdownlist);
    } else if (promotion_type == 'Voucher Produk'){
        await this.page.click(this.tipe_promosi_voucher_toko_dropdownlist);
        await this.page.click(this.tipe_promosi_diskon_dropdownlist);
    }
    // Click apply button
    await this.page.click(this.terapkan_button);
    // Assert promotion list after filter based on promotion type
    await this.page.waitForTimeout(3000);
    let total_list = await this.page.locator(this.promotion_list_tipe_promosi_text).count();
    let total_multi_list = await this.page.locator(this.jumlah_toko_online_text).count();
    if (total_list != 0) {
        for (let x = 0; x < total_list; x++)  {
            await expect(this.page.locator(this.promotion_list_tipe_promosi_text).nth(x)).toHaveText(promotion_type);
        }
    } else if (total_multi_list != 0) {
        expect(this.page.locator(this.jumlah_toko_online_text)).toBeVisible();
        console.log('only multi discount displayed');
    } else {
        expect(this.page.locator(this.no_data_information)).toBeVisible();
    }
}

async filterBasedOnStatusAndverifyListPromotion(status) {
    await this.page.waitForSelector(this.semua_status_chips,{timeout:10000});
    // Click filter status
    if (status == 'Semua') {
        await this.page.click(this.semua_status_chips);
    } else if (status == 'Dalam Proses'){
        await this.page.click(this.dalam_proses_status_chips);
    } else if (status == 'Dijadwalkan'){
        await this.page.click(this.dijadwalkan_status_chips);
    } else if (status == 'Sedang Berlangsung'){
        await this.page.click(this.sedang_berlangsung_status_chips);
    } else if (status == 'Selesai'){
        await this.page.click(this.selesai_status_chips);
    } else if (status == 'Draft'){
        await this.page.click(this.draft_status_chips);
    }
    // Assert promotion list after filter based on promotion status
    //await this.page.locator(this.promotion_list_status_promosi_text).first().waitFor(); //ga bisa pake ini , karena untuk multi discount flacky
    await this.page.waitForTimeout(3000);
    let promotion_list_total = await this.page.locator(this.promotion_list_status_promosi_text).count();
    for (let x = 0; x < promotion_list_total; x++)  {
        await expect(this.page.locator(this.promotion_list_status_promosi_text).nth(x)).toHaveText(status);
    }
}

async setDate(date) {
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun","Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const start_date = new Date();
    start_date.setDate(start_date.getDate() - date);
    const dd = String(start_date.getDate()).padStart(1, '0');
    const mm = String(start_date.getMonth() + 1).padStart(1, '0');
    const month_name = monthNames[start_date.getMonth()];
    const yyyy = start_date.getFullYear();
    const set_date = `${dd} ${month_name} ${yyyy}`;
    return set_date
}

async getPromotionNameInList(){
    await this.page.locator(this.promotion_list_nama_promosi_text).first().waitFor();
    let promotion_list = [];
    let total_list = await this.page.locator(this.promotion_list_nama_promosi_text).count();
    // get promotion name in list
    for (let i = 0; i < total_list; i++)  {
        promotion_list.push(await this.page.locator(this.promotion_list_nama_promosi_text).nth(i).textContent());
    }
    return promotion_list
}

async searchPromotionbyName(promotion_name) {
    const pagesCount = parseInt(await this.page.locator(this.number_last_page_text).textContent());
    // const pageCount = await this.page.locator(this.page_number).count(); -> if not provided fisrt and last page number
    const pageFoundIndex = 0;
    const promotion_list = [];
    const firstPageList = await this.page.getPromotionNameInList();
    promotion_list.push(firstPageList);

    for (let i = 0; i < pagesCount; i++)  {
        const index = promotion_list.indexOf(await promotion_name);
        if (index != -1) {
            pageFoundIndex = i;
            break;
        } else if ((index === -1) && (i < pagesCount)){
            promotion_list = [];
            await this.page.click(this.next_page_arrow);
            const promotionOnPageList = await this.page.getPromotionNameInList();
            promotion_list.push(promotionOnPageList);
        } else {
            console.log('Promotion Name Not Found')
        }
    }

    return index
    // if need to return page number --> return {index: index, page:pageFoundIndex}
}

async checkFilterOnMobile() {
    const filterMobile = await this.page.locator(this.filter_button_mobile).isVisible();
    if (filterMobile) {
        await this.page.click(this.filter_button_mobile);
    }
}

// popup access marketplace connection
async verifyPopupAddMarketplaceConnectionAndAccessMarketplaceConnectionPage(){
    const popup_content = `Untuk menambahkan inventori dan data dari toko online ke Melaka, kamu perlu melakukan koneksi toko online terlebih dahulu.`
    // verify warning
    await expect(this.page.locator(this.popup_marketplace_connection_close_icon)).toBeVisible();
    await expect(this.page.locator(this.popup_marketplace_connection_title)).toHaveText('Perlu koneksi toko online');
    await expect(this.page.locator(this.popup_marketplace_connection_content)).toHaveText(popup_content);
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_koneksikan_toko_button)).toBeEnabled();
    // go to marketplace connection page
    await this.page.click(this.popup_marketplace_connection_koneksikan_toko_button);
}

async verifyPopupAddMarketplaceConnectionAndStayOnPromotionPage(){
    const popup_content = `Untuk menambahkan inventori dan data dari toko online ke Melaka, kamu perlu melakukan koneksi toko online terlebih dahulu.`
    // verify warning
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.popup_marketplace_connection_close_icon)).toBeVisible();
    await expect(this.page.locator(this.popup_marketplace_connection_title)).toHaveText('Perlu koneksi toko online');
    await expect(this.page.locator(this.popup_marketplace_connection_content)).toHaveText(popup_content);
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_koneksikan_toko_button)).toBeEnabled();
    // stay on promotion page
    await this.page.click(this.popup_marketplace_connection_kembali_button);
}

async verifyPopupNoAddMarketplaceConnection(){
    await this.page.waitForTimeout(5000);
    await expect(this.page.locator(this.popup_marketplace_connection_title)).not.toBeVisible();
}

// -- redirection from master data product -- //
async validateNotificationBarProductDataSync(){
    const title = 'Perlu koneksi toko online';
    const desc = 'Untuk menambahkan inventori dan data dari toko online ke Melaka, kamu perlu melakukan koneksi toko online terlebih dahulu.';
    // validate default notification bar
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(`text=${title}`)).toBeVisible();
    await expect(this.page.locator(`text=${desc}`)).toBeVisible();
}

async validateLastSyncLessThanOneHourAgo(){
    const message = 'Kamu telah update produk';
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.default_notification_sync_product_content)).toContainText(message);
}

async validateLastSyncLessThanOneDayAgo(){
    await expect(this.page.locator(this.notification_last_sync_product_text_info)).toContainText('Kamu telah update produk')
    await expect(this.page.locator(this.notification_last_sync_product_text_info)).toContainText('hari')
    await expect(this.page.locator(this.notification_last_sync_product_text_info)).toContainText('jam yang lalu.')
}

async validateLastSyncMoreThanOneDayAgo(){
    await expect(this.page.locator(this.notification_last_sync_product_text_info)).toContainText('Kamu telah update produk')
    await expect(this.page.locator(this.notification_last_sync_product_text_info)).toContainText('hari')
    await expect(this.page.locator(this.notification_last_sync_product_text_info)).toContainText('jam yang lalu.')
}

async filterBasedOnOnlineShop(online_shop) {
    await this.page.click(this.toko_online_dropdown);
    if (online_shop == 'Shopee'){
        await this.page.click(this.toko_online_tokopedia_dropdown_list);
    } else if (online_shop == 'Tokopedia'){
        await this.page.click(this.toko_online_shopee_dropdown_list);
    }
}

async filterBasedOnPromotionType(promotion_type) {
    await this.page.click(this.tipe_promosi_dropdown);
    if (promotion_type == 'Voucher Toko'){
        await this.page.click(this.tipe_promosi_voucher_produk_dropdownlist);
        await this.page.click(this.tipe_promosi_diskon_dropdownlist);
    } else if (promotion_type == 'Voucher Produk'){
        await this.page.click(this.tipe_promosi_voucher_toko_dropdownlist);
        await this.page.click(this.tipe_promosi_diskon_dropdownlist);
    } else if (promotion_type == 'Diskon'){
        await this.page.click(this.tipe_promosi_voucher_toko_dropdownlist);
        await this.page.click(this.tipe_promosi_voucher_produk_dropdownlist);
    } else if (promotion_type == 'Diskon & Voucher Toko'){
        await this.page.click(this.tipe_promosi_voucher_produk_dropdownlist);
    } else if (promotion_type == 'Voucher Toko & Voucher Produk'){
        await this.page.click(this.tipe_promosi_diskon_dropdownlist);
    } else if (promotion_type == 'Diskon & Voucher Produk'){
        await this.page.click(this.tipe_promosi_voucher_toko_dropdownlist);
    }
}

async verifyFilterBasedOnOnlineShop(online_shop) {
    await expect(this.page.locator(this.toko_online_dropdown_selected)).toHaveText(online_shop);
    await this.page.click(this.toko_online_dropdown);
    if (online_shop == 'Shopee'){
        expect(this.toko_online_shopee_dropdown_list).toBeTruthy();
    } else if (online_shop == 'Tokopedia'){
        expect(this.toko_online_tokopedia_dropdown_list).toBeTruthy();
    } else {
        expect(this.toko_online_shopee_dropdown_list).toBeTruthy();
        expect(this.toko_online_tokopedia_dropdown_list).toBeTruthy();
    }
}

async verifyFilterBasedOnPromotionType(promotion_type) {
    await expect(this.page.locator(this.tipe_promosi_dropdown_selected)).toHaveText(promotion_type);
    await this.page.click(this.tipe_promosi_dropdown);
    if (promotion_type == 'Voucher Toko'){
        expect(this.tipe_promosi_voucher_toko_dropdownlist).toBeTruthy();
    } else if (promotion_type == 'Voucher Produk'){
        expect(this.tipe_promosi_voucher_produk_dropdownlist).toBeTruthy();
    } else if (promotion_type == 'Diskon'){
        expect(this.tipe_promosi_diskon_dropdownlist).toBeTruthy();
    } else if (promotion_type == 'Diskon & Voucher Toko'){
        expect(this.tipe_promosi_diskon_dropdownlist).toBeTruthy();
        expect(this.tipe_promosi_voucher_toko_dropdownlist).toBeTruthy();
    } else if (promotion_type == 'Diskon & Voucher Produk'){
        expect(this.tipe_promosi_diskon_dropdownlist).toBeTruthy();
        expect(this.tipe_promosi_voucher_produk_dropdownlist).toBeTruthy();
    } else if (promotion_type == 'Voucher Toko & Voucher Produk'){
        expect(this.tipe_promosi_voucher_toko_dropdownlist).toBeTruthy();
        expect(this.tipe_promosi_voucher_produk_dropdownlist).toBeTruthy();
    } else {
        expect(this.tipe_promosi_voucher_toko_dropdownlist).toBeTruthy();
        expect(this.tipe_promosi_voucher_produk_dropdownlist).toBeTruthy();
        expect(this.tipe_promosi_diskon_dropdownlist).toBeTruthy();
    }
}

async validateTextlabelSyncPromotionButton() {
    // Assert text label sync promotion button on promotion page
    await this.page.locator(this.sinkronisasi_data_dari_toko_online_base_button_text+">> nth=1").first().waitFor();
    await expect(this.page.locator(this.sinkronisasi_data_dari_toko_online_base_button_text+">> nth=1")).toHaveText('Sinkronisasi Data Dari Toko Online Utama');
}

}

module.exports = {PromotionPage};
