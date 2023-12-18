const { expect } = require('@playwright/test');

class ShopMonitoringListPage {
  constructor(page) {
    this.page = page;
    this.env = process.env.ENV;

    // Component of Shop Insight / Monitoring
    // New Shop Modal
    this.shop_insight_new_modal_title = '[data-testid="shop-insight-new-modal__title"]';
    this.shop_insight_new_modal_input_url = '[data-testid="shop-insight-new-modal__input__url"]';
    this.shop_insight_new_modal_button_save = '[data-testid="shop-insight-new-modal__button__save"]';
    this.shop_insight_new_modal_button_cancel = '[data-testid="shop-insight-new-modal__button__cancel"]';

    // Confirm to Remove Modal
    this.shop_insight_remove_modal_title = '[data-testid="shop-insight-remove-modal__title"]';
    this.shop_insight_remove_modal_text_description = '[data-testid="shop-insight-remove-modal__text__description"]';
    this.shop_insight_remove_modal_button_confirm = '[data-testid="shop-insight-remove-modal__button__confirm"]';
    this.shop_insight_remove_modal_button_cancel = '[data-testid="shop-insight-remove-modal__button__cancel"]';

    // Snackbar Remove
    this.shop_insight_remove_modal_snackbar_success = '[data-testid="shop-insight-remove-modal__snackbar__success"]'; //dummy
    this.shop_insight_remove_modal_snackbar_failed = '[data-testid="shop-insight-remove-modal__snackbar__failed"]'; // dummy

    // Quota Request Notif Bar
    this.shop_insight_quota_request_title = '[data-testid="shop-insight-quota-request__title"]';
    this.shop_insight_quota_request_content = '[data-testid="shop-insight-quota-request__content"]';
    this.shop_insight_quota_request_button_request = '[data-testid="shop-insight-quota-request__button__request"]';

    // Shop Entry Table Item
    this.shop_insight_entry_title = '[data-testid="shop-insight-entry__title__shop-name"]';
    this.shop_insight_entry_rating = '[data-testid="shop-insight-entry__text__rating"]';
    this.shop_insight_entry_url = '[data-testid="shop-insight-entry__link__url"]';
    this.shop_insight_entry_create_date = '[data-testid="shop-insight-entry__text__created-date"]';
    this.shop_insight_entry_status = '[data-testid="shop-insight-entry__label__status"]';
    this.shop_insight_entry_product = '[data-testid="shop-insight-entry__text__product-count"]';
    this.shop_insight_entry_category = '[data-testid="shop-insight-entry__text__category-count"]';
    this.shop_insight_entry_location = '[data-testid="shop-insight-entry__text__location"]';
    this.shop_insight_entry_last_updated = '[data-testid="shop-insight-entry__text__last-updated"]';
    this.shop_insight_entry_button_pilih = '[data-testid="shop-insight-entry__button__actions"]';
    this.shop_insight_entry_button_update = '[data-testid="shop-insight-entry__button__update-data"]';
    this.shop_insight_entry_button_detail = '[data-testid="shop-insight-entry__button__show-detail"]';
    this.shop_insight_entry_remove = '[data-testid="shop-insight-entry__button__remove"]';
    this.shop_insight_entry_tooltip_update = '[data-testid="shop-insight-entry__tooltip__update"]'; //dummy
    this.shop_insight_entry_tooltip_last_updated = '[data-testid="shop-insight-entry__tooltip__last__updated"]'; //dummy

    // Shop is Empty Entries
    this.shop_insight_empty_title = '[data-testid="shop-insight-empty__title"]';
    this.shop_insight_empty_description = '[data-testid="shop-insight-empty__text__description"]';
    this.shop_insight_empty_add_entry = '[data-testid="shop-insight-empty__button__add-entry"]';

    // Page of Shop Insight / Monitoring
    // Shop Insight List Page (Screen All Component)
    const shopList_testId = 'shop-insight-list';
    this.shop_insight_list_title = `[data-testid="${shopList_testId}__title"]`;
    this.shop_insight_list_shop_count = `[data-testid="${shopList_testId}__text__shop-count"]`;
    this.shop_insight_list_last_update = `[data-testid="${shopList_testId}__text__last-updated"]`;
    this.shop_insight_list_add_entry = `[data-testid="${shopList_testId}__button__add-entry"]`;
  }

  // <------------------------------------ Verify Section Start ---------------------------------------->
  async verifyShopMonitoringPageList() {
    await expect(this.page).toHaveURL(/.*\/shop-monitoring/);
    await this.page.waitForSelector(this.shop_insight_list_title);
    await expect(this.page.locator(this.shop_insight_list_title)).toHaveText('Pantau Toko');
    await expect(this.page.locator(this.shop_insight_list_shop_count)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_list_last_update)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_list_add_entry)).toHaveText('Tambah Toko');
  }

  async verifyEmptyEntriesShop() {
    await this.page.waitForSelector(this.shop_insight_empty_title);
    await expect(this.page.locator(this.shop_insight_empty_title)).toHaveText('Belum ada data');
    await expect(this.page.locator(this.shop_insight_empty_description)).toHaveText('Yuk, tambah toko sekarang untuk menampilkan data.');
    await expect(this.page.locator(this.shop_insight_empty_add_entry)).toHaveText('Tambah Toko Sekarang');
    await expect(this.page.locator(this.shop_insight_empty_add_entry)).toBeVisible();
  }

  async verifySeeAddButton() {
    let emptyShopVisible = this.verifyEmptyEntriesShop();
    if (!emptyShopVisible) {
      await expect(this.page.locator(this.shop_insight_list_last_update)).toBeVisible();
      await expect(this.page.locator(this.shop_insight_list_add_entry)).toBeVisible();
      await this.verifyEntriesShop();
    } else {
      await emptyShopVisible;
    }
  }

  async verifyValidUrlNewShop() {
    await expect(this.page.locator(this.shop_insight_new_modal_button_save)).toBeEnabled();
    await this.page.click(this.shop_insight_new_modal_button_save);
  }
  async verifyEmptyUrlNewShop() {
    await expect(this.page.locator(this.shop_insight_new_modal_button_save)).toBeDisabled();
  }

  async verifyInvalidUrlNewShop() {
    await expect(this.page.locator(this.shop_insight_new_modal_button_save)).toBeDisabled();
    await expect(this.page.locator(this.shop_insight_new_modal_error)).toHaveText('Masukkan format URL yang benar. Contoh: https://marketplace.com/namatoko.'); //Kalau format urlnya salah
  }

  async verifyCantFoundUrlNewShop() {
    await expect(this.page.locator(this.shop_insight_new_modal_button_save)).toBeDisabled();
    await expect(this.page.locator(this.shop_insight_new_modal_error)).toHaveText('Koneksi ke-marketplace toko ini diperlukan, harap periksa koneksi marketplace-mu.'); //Kalau format benar namun toko tidak ada
  }

  async verifyEntriesShop() {
    await expect(this.page.locator(this.shop_insight_entry_title)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_entry_rating)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_entry_url)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_entry_create_date)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_entry_status)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_entry_product)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_entry_category)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_entry_location)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_entry_last_updated)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_entry_button_pilih)).toBeVisible();
  }

  async verifyEntriesShopWithUrl(shopUrl) {
    await this.verifyEntriesShop();
    await expect(this.page.locator(this.shop_insight_entry_url)).toHaveText(shopUrl);
  }

  async verifyGagalFirstAdd(url_link_text) {
    let index = await this.getSpecificUrl(url_link_text);
    if (index !== -1) {
      await this.page.waitForSelector(`${this.shop_insight_entry_status}:nth(${index})`);
      await expect(this.page.locator(`${this.shop_insight_entry_title}:nth(${index})`)).toHaveText('-');
      await expect(this.page.locator(`${this.shop_insight_entry_rating}:nth(${index})`)).toHaveText('-');
      await expect(this.page.locator(`${this.shop_insight_entry_url}:nth(${index})`)).toHaveText(url_link_text);
      await expect(this.page.locator(`${this.shop_insight_entry_create_date}:nth(${index})`)).toBeVisible('-');
      await this.validateFirstSyncFailed(index);
      await expect(this.page.locator(`${this.shop_insight_entry_product}:nth(${index})`)).toHaveText('-');
      await expect(this.page.locator(`${this.shop_insight_entry_category}:nth(${index})`)).toHaveText('-');
      await expect(this.page.locator(`${this.shop_insight_entry_location}:nth(${index})`)).toHaveText('-');
      await expect(this.page.locator(`${this.shop_insight_entry_last_updated}:nth(${index})`)).toHaveText('Baru saja');
    }
  }

  async verifyGagalUpdateList(url_link_text) {
    let index = await this.getSpecificUrl(url_link_text);
    if (index !== -1) {
      await this.page.waitForSelector(`${this.shop_insight_entry_status}:nth(${index})`);
      await expect(this.page.locator(`${this.shop_insight_entry_title}:nth(${index})`)).toBeVisible();
      await expect(this.page.locator(`${this.shop_insight_entry_rating}:nth(${index})`)).toBeVisible();
      await expect(this.page.locator(`${this.shop_insight_entry_url}:nth(${index})`)).toHaveText(url_link_text);
      await expect(this.page.locator(`${this.shop_insight_entry_create_date}:nth(${index})`)).toBeVisible();
      await this.validateFirstSyncFailed(index);
      await expect(this.page.locator(`${this.shop_insight_entry_product}:nth(${index})`)).toBeVisible();
      await expect(this.page.locator(`${this.shop_insight_entry_category}:nth(${index})`)).toBeVisible();
      await expect(this.page.locator(`${this.shop_insight_entry_location}:nth(${index})`)).toBeVisible();
      await expect(this.page.locator(`${this.shop_insight_entry_last_updated}:nth(${index})`)).toHaveText('Baru saja');
    }
  }

  async verifyShopListDeleted(url_link) {
    await expect(this.page.locator(this.shop_insight_remove_modal_snackbar_success)).toBeVisible();
    let actualShopList = await this.getShopUrlList();
    expect(actualShopList).not.toContain(url_link);
  }

  async verifyShopListFailedDeleted(url_link) {
    await expect(this.page.locator(this.shop_insight_remove_modal_snackbar_failed)).toBeVisible();
    let actualShopList = await this.getShopUrlList();
    expect(actualShopList).not.toContain(url_link);
  }

  async verifyShopListCancelDeleted(url_link) {
    let actualShopList = await this.getShopUrlList();
    expect(actualShopList).toContain(url_link);
  }

  // <------------------------------------ Verify Section End ---------------------------------------->

  // <------------------------------------ Validate Section Start ---------------------------------------->

  async validateFirstSyncInProgress() {
    // Sedang Update
    await expect(this.page.locator(this.shop_insight_entry_status)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_entry_status)).toHaveText('Sedang Diupdate');
    await this.page.waitForTimeout(150000);
    await this.page.reload();
  }
  async validateFirstSyncSuccess() {
    // Berhasil Sync
    await expect(this.page.locator(this.shop_insight_entry_status)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_entry_status)).toHaveText('Terpantau');
  }
  async validateFirstSyncFailed(index) {
    // Gagal Sync
    await expect(this.page.locator(`${this.shop_insight_entry_status}:nth(${index})`)).toBeVisible();
    await expect(this.page.locator(`${this.shop_insight_entry_status}:nth(${index})`)).toHaveText('Gagal Update Data');
  }

  async validateLatestUpdatedInProgress() {
    await expect(this.page.locator(this.shop_insight_entry_last_updated)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_entry_last_updated)).toHaveText('Update berlangsung');
    await this.page.waitForTimeout(150000);
    await this.page.reload();
  }

  async validateLatestUpdatedDone() {
    await expect(this.page.locator(this.shop_insight_entry_last_updated)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_entry_last_updated)).toHaveText('Baru saja');
  }

  async validateMaxLimit() {
    await expect(this.page.locator(this.shop_insight_quota_request_title)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_quota_request_content)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_quota_request_button_request)).toBeVisible();
  }

  async validateRequestQuotaSuccess() {
    await expect(this.page.locator(this.shop_insight_quota_request_button_request)).toBeDisabled();
    await this.page.reload();
    await this.page.waitForSelector(this.shop_insight_quota_request_button_request);
    await expect(this.page.locator(this.shop_insight_quota_request_button_request)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_quota_request_button_request)).toBeEnabled();
  }

  async validateRemoveShop() {
    const title = 'Yakin hapus pantauan toko?';
    const description = 'Seluruh data pantauan dari toko ini akan hilang sepenuhnya jika kamu menghapusnya, namun kamu tetap dapat menambahkan toko ini kembali nanti. Tetap hapus pantauan toko?';
    await expect(this.page.locator(this.shop_insight_remove_modal_title)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_remove_modal_title)).toHaveText(title);
    await expect(this.page.locator(this.shop_insight_remove_modal_text_description)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_remove_modal_text_description)).toHaveText(description);
    await expect(this.page.locator(this.shop_insight_remove_modal_button_confirm)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_remove_modal_button_cancel)).toBeVisible();
  }

  async validateTootipUpdateShow(type_tooltip) {
    await this.page.hover(this.shop_insight_entry_tooltip_update);
    await this.page.waitForSelector(this.shop_insight_entry_tooltip_update);
    await expect(this.page.locator(this.shop_insight_entry_tooltip_update)).toBeVisible();
    if (type_tooltip == 'success') {
      let hoverText = await this.page.locator(this.shop_insight_entry_tooltip_update).textContent();
      let [partBeforeUpdate, partAfterUpdate] = hoverText.split('untuk update data lagi.'); // Pemisahan teks
      expect(partBeforeUpdate).toContain('Harap tunggu hingga'); // Validasi bagian sebelum update
      expect(partAfterUpdate).toMatch(/\d{1,2} [a-zA-Z]+ \d{4} - \d{1,2}\.\d{2}/); // Validasi bagian setelah update dengan format umum tanggal dan waktu
    } else if (type_tooltip == 'failed') {
      let buttonText = await this.page.locator(this.shop_insight_quota_request_button_request).textContent();
      expect(buttonText).toContain('URL toko tidak ditemukan, harap cek kembali.');
    }
  }

  async validateTootipLastUpdateShow() {
    await this.page.hover(this.shop_insight_entry_last_updated);
    await this.page.waitForSelector(this.shop_insight_entry_tooltip_last_updated);
    await expect(this.page.locator(this.shop_insight_entry_tooltip_last_updated)).toBeVisible();
    let lastUpdateProgressText = await this.page.locator(this.shop_insight_entry_tooltip_last_updated).textContent();
    expect(lastUpdateProgressText).toContain('Mohon tunggu 5-10 menit.');
  }

  async validateUpdateButtonDisabled(url_link_text) {
    let index = await this.validateLinkAndLastUpdate(url_link_text);
    if (index !== -1) {
      await this.page.waitForSelector(`${this.shop_insight_entry_button_pilih}:nth(${index})`);
      await this.page.click(`${this.shop_insight_entry_button_pilih}:nth(${index})`);
      await expect(this.page.locator(`${this.shop_insight_entry_update_button}:nth(${index})`)).not.toBeVisible();
    } else {
      console.log('Index not found');
    }
  }

  // <------------------------------------ Validate Section End ---------------------------------------->

  // <------------------------------------ CRUD Section Start ---------------------------------------->
  async requestQuota() {
    await this.page.waitForSelector(this.shop_insight_quota_request_button_request);
    await expect(this.page.locator(this.shop_insight_list_add_entry)).not.toBeVisible();
    await expect(this.page.locator(this.shop_insight_quota_request_button_request)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_quota_request_button_request)).toBeEnabled();
    await this.page.click(this.shop_insight_quota_request_button_request);
  }
  async addNewShop(shopUrl) {
    await this.page.waitForSelector(this.shop_insight_empty_add_entry);
    await this.page.click(this.shop_insight_empty_add_entry);
    await this.page.waitForSelector(this.shop_insight_new_modal_title);
    await expect(this.page.locator(this.shop_insight_new_modal_title)).toHaveText('Tambah Toko yang Mau Dipantau');
    await expect(this.page.locator(this.shop_insight_new_modal_title)).toBeEmpty();
    await expect(this.page.locator(this.shop_insight_new_modal_button_save)).toBeDisabled();
    await this.page.click(this.shop_insight_new_modal_input_url);
    await this.page.fill(this.shop_insight_new_modal_input_url, shopUrl);
  }

  async getShopUrlList() {
    let shop_monitoring_list_url = [];
    try {
      await this.page.locator(this.shop_insight_entry_url).first().waitFor();
      let shopListUrlNumbers = await this.page.locator(this.shop_insight_entry_url).count();
      for (let i = 0; i < shopListUrlNumbers; i++) {
        shop_monitoring_list_url.push(await this.page.locator(this.shop_insight_entry_url).nth(i).textContent());
      }
    } catch (error) {
      console.error('Error during getShopUrlList:', error);
    }
    return shop_monitoring_list_url;
  }

  async getShopLastUpdatedList() {
    let shop_last_updated_list = [];
    try {
      await this.page.locator(this.shop_insight_entry_last_updated).first().waitFor();
      let shopListLastUpdatedNumbers = await this.page.locator(this.shop_insight_entry_last_updated).count();
      for (let i = 0; i < shopListLastUpdatedNumbers; i++) {
        shop_last_updated_list.push(await this.page.locator(this.shop_insight_entry_last_updated).nth(i).textContent());
      }
    } catch (error) {
      console.error('Error during getShopLastUpdatedList:', error);
    }
    return shop_last_updated_list;
  }

  async validateLinkAndLastUpdate(url_link) {
    let shop_url_link = await this.getShopUrlList();
    let shop_last_updated_list = await this.getShopLastUpdatedList();

    let indexUrl = shop_url_link.indexOf(url_link);
    let indexLastUpdate = -1;

    if (indexUrl !== -1) {
      let time_update_list = [];
      for (let i = 0; i < shop_last_updated_list.length; i++) {
        let arrayTimePart = shop_last_updated_list[i].split(' ');
        let timePart = arrayTimePart.length > 1 ? arrayTimePart[1] : arrayTimePart[0];
        time_update_list.push(timePart);
      }

      if (indexUrl < time_update_list.length) {
        indexLastUpdate = indexUrl;
      } else {
        console.log('IndexUrl is out of bounds');
      }
    } else {
      console.log('URL Link Text Not Found');
    }

    return indexLastUpdate;
  }

  async getSpecificUrl(url_link) {
    let shop_url_link = await this.getShopUrlList();
    let index = shop_url_link.indexOf(url_link);
    if (index !== -1) {
      return index;
    } else {
      console.log('URL Link Text Not Found');
      return -1;
    }
  }

  async removeShopUrlList(url_link_text) {
    let i = await this.getSpecificUrl(url_link_text);
    if (i !== -1) {
      await this.page.waitForSelector(`${this.shop_insight_entry_button_pilih}:nth(${i})`);
      await expect(this.page.locator(`${this.shop_insight_entry_button_pilih}:nth(${i})`)).toBeVisible();
      await this.page.click(`${this.shop_insight_entry_button_pilih}:nth(${i})`);
      await expect(this.page.locator(`${this.shop_insight_entry_remove}:nth(${i})`)).toBeVisible();
      await this.page.click(`${this.shop_insight_entry_remove}:nth(${i})`);
      await this.validateRemoveShop();
      await this.page.click(this.shop_insight_remove_modal_button_confirm);
    } else {
      console.log('URL Link Not Found');
    }
  }

  async cancelRemoveShopUrlList(url_link_text) {
    let i = await this.getSpecificUrl(url_link_text);
    if (i !== -1) {
      await this.page.waitForSelector(`${this.shop_insight_entry_button_pilih}:nth(${i})`);
      await expect(this.page.locator(`${this.shop_insight_entry_button_pilih}:nth(${i})`)).toBeVisible();
      await this.page.click(`${this.shop_insight_entry_button_pilih}:nth(${i})`);
      await expect(this.page.locator(`${this.shop_insight_entry_remove}:nth(${i})`)).toBeVisible();
      await this.page.click(`${this.shop_insight_entry_remove}:nth(${i})`);
      await this.validateRemoveShop();
      await this.page.click(this.shop_insight_remove_modal_button_cancel);
    } else {
      console.log('URL Link Not Found');
    }
  }

  async clickUpdateByLastUpdated(url_link_text) {
    let index = await this.validateLinkAndLastUpdate(url_link_text);
    if (index !== -1) {
      await this.page.waitForSelector(`${this.shop_insight_entry_button_pilih}:nth(${index})`);
      await this.page.click(`${this.shop_insight_entry_button_pilih}:nth(${index})`);
      await expect(this.page.locator(`${this.shop_insight_entry_update_button}:nth(${index})`)).toBeVisible();
      await this.page.click(`${this.shop_insight_entry_update_button}:nth(${index})`);
      await expect(this.page.locator(`${this.shop_insight_entry_last_updated}:nth(${index})`)).toBeVisible();
      await expect(this.page.locator(`${this.shop_insight_entry_last_updated}:nth(${index})`)).toHaveText('Update berlangsung');
    } else {
      console.log('Index not found');
    }
  }

  async waitTimeOutUpdate() {
    await this.page.waitForTimeout(150000);
    await this.page.reload();
  }

  async goToDetailsByRow(url_link_text) {
    let index = await this.getSpecificUrl(url_link_text);
    if (index !== -1) {
      await this.page.waitForSelector(this.shop_insight_entry_button_detail);
      await this.page.click(`${this.shop_insight_entry_status}:nth(${index})`);
    } else {
      console.log('Index not found');
    }
  }
  async goToDetailsByLihatDetailAction() {
    await this.page.click(this.shop_insight_entry_button_pilih);
    await this.page.waitForSelector(this.shop_insight_entry_button_detail);
    await expect(this.page.locator(this.shop_insight_entry_button_detail)).toHaveText('Lihat Detail');
    await this.page.click(this.shop_insight_entry_button_detail);
  }

  // <------------------------------------ CRUD Section End ---------------------------------------->
}

module.exports = { ShopMonitoringListPage };
