const { expect, selectors } = require('@playwright/test');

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
    this.shop_insight_new_modal_error = '[data-testid="shop-insight-new-modal__input__url__error"]';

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
    this.shop_insight_entry_tooltip_update = '[data-testid="__tooltip"]';
    this.shop_insight_entry_tooltip_update_message = '[data-testid="__tooltip__message"]';
    this.shop_insight_entry_tooltip_last_updated = '[data-testid="shop-insight-entry__tooltip__last__updated"]'; //dummy

    // Shop is Empty Entries
    this.shop_insight_empty_title = '[data-testid="shop-insight-empty__title"]';
    this.shop_insight_empty_description = '[data-testid="shop-insight-empty__text__description"]';
    this.shop_insight_empty_add_entry = '[data-testid="shop-insight-empty__button__add-entry"]';

    //No connetion into shop
    this.shop_insight_noConnection_title = '[data-testid="no-connection-popup__text__title"]';
    this.shop_insight_noConnection_description = '[data-testid="no-connection-popup__text__content"]';
    this.shop_insight_noConnection_add_entry = '[data-testid="no-connection-popup__button__goto-mp-connection"]';

    // Page of Shop Insight / Monitoring
    // Shop Insight List Page (Screen All Component)
    const shopList_testId = 'shop-insight-list';
    this.shop_insight_list_title = `[data-testid="${shopList_testId}__title"]`;
    this.shop_insight_list_shop_count = `[data-testid="${shopList_testId}__text__shop-count"]`;
    this.shop_insight_list_last_update = `[data-testid="${shopList_testId}__text__last-updated"]`;
    this.shop_insight_list_add_entry = `[data-testid="${shopList_testId}__button__add-entry"]`;

    // Shop Insight Disclaimer
    const shopDesclimer_testId = 'shop-insight-disclaimer';
    this.shop_disclaimer_title = `[data-testid="${shopDesclimer_testId}__text__title"]`;
    this.shop_disclaimer_desc = `[data-testid="${shopDesclimer_testId}__text__desc"]`;
    this.shop_disclaimer_button = `[data-testid="${shopDesclimer_testId}__button__primary"]`;
  }

  // <------------------------------------ Verify Section Start ---------------------------------------->
  async verifyDisclaimerPopup() {
    await this.page.waitForTimeout(5000);
    try {
      const isDisclaimer = await this.page.locator(this.shop_disclaimer_title).isVisible();
  
      if (isDisclaimer) {
        await expect(this.page.locator(this.shop_disclaimer_title)).toBeVisible();
        await expect(this.page.locator(this.shop_disclaimer_desc)).toBeVisible();
        await expect(this.page.locator(this.shop_disclaimer_button)).toBeEnabled();
        await expect(this.page.locator(this.shop_disclaimer_title)).toHaveText('Disclaimer');
        await expect(this.page.locator(this.shop_disclaimer_desc)).toHaveText(
          'Fitur ini kami kembangkan dan sediakan hanya sebagai referensi, dan tidak diperuntukkan sebagai sumber utama informasi dan/atau untuk dijadikan dasar pengambilan keputusan sehubungan dengan usaha anda. Anda secara tegas menyatakan bahwa dengan menggunakan fitur ini untuk kepentingan Anda, maka Anda bertanggung jawab atas resiko yang mungkin terjadi, termasuk resiko terkait penggunaan dan pengolahan data dari platform-platform yang anda pilih, termasuk data pribadi dan data sensitif lainnya. Dalam hal penggunaan fitur ini menjadi melawan hukum, kami berhak untuk membatasi atau menghentikan layanan pada fitur ini, tanpa suatu pemberitahuan terlebih dahulu kepada Anda.*Disclaimer hanya muncul sekali'
        );
        console.log('already verify disclaimer pop-up');
        await this.clickDisclaimerPopup()
      } else {
        await expect(this.page.locator(this.shop_insight_list_title)).toHaveText('Pantau Toko');
      }
    } catch (error) {
      console.error(`Error during validation: ${error.message}`);
      throw error; // Re-throw the error to propagate it further if needed
    }
  }
  


  async verifyShopMonitoringPageList() {
    await this.page.waitForSelector(this.shop_insight_list_title);
    await expect(this.page.locator(this.shop_insight_list_title)).toHaveText('Pantau Toko');
    await expect(this.page.locator(this.shop_insight_list_shop_count)).toBeVisible();
    console.log('already verify shop monitoring list page');
  }

  async verifyURLShopMonitoringPageList() {
    await expect(this.page).toHaveURL(/.*\/shop-monitoring/);
    console.log('user on shop monitoring list');
  }

  async verifyEmptyEntriesShop() {
    await expect(this.page.locator(this.shop_insight_empty_title)).toHaveText('Belum ada data');
    await expect(this.page.locator(this.shop_insight_empty_description)).toHaveText('Yuk, tambah toko sekarang untuk menampilkan data.');
    await expect(this.page.locator(this.shop_insight_empty_add_entry)).toHaveText('Tambah Toko Sekarang');
    await expect(this.page.locator(this.shop_insight_empty_add_entry)).toBeVisible();
  }

  async verifyValidUrlNewShop() {
    await expect(this.page.locator(this.shop_insight_new_modal_button_save)).toBeEnabled();
    await this.page.click(this.shop_insight_new_modal_button_save);
    console.log('this valid url and save button is enabled');
  }
  async verifyEmptyUrlNewShop() {
    await expect(this.page.locator(this.shop_insight_new_modal_button_save)).toBeDisabled();
  }

  async verifyInvalidUrlNewShop() {
    await expect(this.page.locator(this.shop_insight_new_modal_button_save)).toBeDisabled();
    await expect(this.page.locator(this.shop_insight_new_modal_error)).toHaveText('Masukkan format URL yang benar. Contoh: https://marketplace.com/namatoko.'); //Kalau format urlnya salah
    console.log('already validate url shop invalid');
  }

  async verifyCantFoundUrlNewShop() {
    await expect(this.page.locator(this.shop_insight_new_modal_button_save)).toBeDisabled();
    await expect(this.page.locator(this.shop_insight_new_modal_error)).toHaveText('Koneksi ke-marketplace toko ini diperlukan, harap periksa koneksi marketplace-mu.'); //Kalau format benar namun toko tidak ada
    console.log('already validate marketplace connection is not connected');
  }

  async verifyEntriesShop(index) {
    await expect(this.page.locator(`${this.shop_insight_entry_title} >> nth=${index}`)).toBeVisible();
    await expect(this.page.locator(`${this.shop_insight_entry_rating} >> nth=${index}`)).toBeVisible();
    await expect(this.page.locator(`${this.shop_insight_entry_url} >> nth=${index}`)).toBeVisible();
    await expect(this.page.locator(`${this.shop_insight_entry_create_date} >> nth=${index}`)).toBeVisible();
    await expect(this.page.locator(`${this.shop_insight_entry_status} >> nth=${index}`)).toBeVisible();
    await expect(this.page.locator(`${this.shop_insight_entry_product} >> nth=${index}`)).toBeVisible();
    await expect(this.page.locator(`${this.shop_insight_entry_category} >> nth=${index}`)).toBeVisible();
    await expect(this.page.locator(`${this.shop_insight_entry_location} >> nth=${index}`)).toBeVisible();
    await expect(this.page.locator(`${this.shop_insight_entry_last_updated} >> nth=${index}`)).toBeVisible();
    await expect(this.page.locator(`${this.shop_insight_entry_button_pilih} >> nth=${index}`)).toBeVisible();
  }

  async verifyEntriesShopWithUrl(url_link_text) {
    await this.page.waitForTimeout(5000);
    try {
      const index = await this.validateLinkAndLastUpdate(url_link_text);
      console.log(`Index: ${index}`);

      if (index !== -1) {
        const urlShop = `${this.shop_insight_entry_url} >> nth=${index}`;
        await this.verifyEntriesShop(index);
        await expect(this.page.locator(urlShop)).toHaveText(url_link_text);
        console.log('already verify entries shop monitoring list with url = ' + url_link_text);
        return index;
      } else {
        console.log('Index not found');
        return index;
      }
    } catch (error) {
      console.error(`Error during validation: ${error.message}`);
      throw error; // Re-throw the error to propagate it further if needed
    }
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
    // await expect(this.page.locator(this.shop_insight_remove_modal_snackbar_success)).toBeVisible();
    await this.page.waitForTimeout(5000);
    let actualShopList = await this.getShopUrlList();
    expect(actualShopList).not.toContain(url_link);
    console.log('is not contain this url = ' + url_link);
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

  async validateFirstSyncInProgress(url_link_text) {
    try {
      const index = await this.validateLinkAndLastUpdate(url_link_text);
      console.log(`Index: ${index}`);

      if (index !== -1) {
        const statusSelector = `${this.shop_insight_entry_last_updated} >> nth=${index}`;
        await expect(this.page.locator(statusSelector)).toHaveText('Update berlangsung');
        console.log('wait for timeout 5m');
        for(let i = 0; i < 10; i++){
          try{
            await this.page.waitForTimeout(30000);
            expect(this.page.locator(statusSelector)).not.toHaveText('Update berlangsung');
            break
          } catch(error){
            console.log(`Iteration ${i} still sync`);
          }
        }
        return true;
      } else {
        console.log('Index not found');
        return false;
      }
    } catch (error) {
      console.error(`Error during validation: ${error.message}`);
      throw error; // Re-throw the error to propagate it further if needed
    }
  }

  async validateFirstSyncSuccess(url_link_text) {
    try {
      const index = await this.validateLinkAndLastUpdate(url_link_text);
      console.log(`Index: ${index}`);

      if (index !== -1) {
        const statusSelector = `${this.shop_insight_entry_status} >> nth=${index}`;
        await expect(this.page.locator(statusSelector)).toHaveText('Terpantau');
        return true;
      } else {
        console.log('Index not found');
        return false;
      }
    } catch (error) {
      console.error(`Error during validation: ${error.message}`);
      throw error; // Re-throw the error to propagate it further if needed
    }
  }

  async validateFirstSyncFailed(url_link_text) {
    // Gagal Sync
    try {
      const index = await this.validateLinkAndLastUpdate(url_link_text);
      console.log(`Index: ${index}`);
      if (index !== -1) {
        const statusSelector = `${this.shop_insight_entry_status} >> nth=${index}`;
        await expect(this.page.locator(statusSelector)).toHaveText('Gagal Update Data');
        console.log('already validate sync is failed');
        return true;
      } else {
        console.log('Index not found');
        return false;
      }
    } catch (error) {
      console.error(`Error during validation: ${error.message}`);
      throw error; // Re-throw the error to propagate it further if needed
    }
  }

  async validateLatestUpdatedInProgress(url_link_text) {
    await this.page.waitForTimeout(5000);
    try {
      const index = await this.validateLinkAndLastUpdate(url_link_text);
      console.log(`Index: ${index}`);

      if (index !== -1) {
        const lastUpdate = `${this.shop_insight_entry_last_updated} >> nth=${index}`;
        await expect(this.page.locator(lastUpdate)).toBeVisible();
        await expect(this.page.locator(lastUpdate)).toHaveText('Update berlangsung');
        await this.page.waitForTimeout(300000);
        await this.page.reload();
        return true;
      } else {
        console.log('Index not found');
        return false;
      }
    } catch (error) {
      console.error(`Error during validation: ${error.message}`);
      throw error; // Re-throw the error to propagate it further if needed
    }
  }

  async validateLatestUpdatedDone(url_link_text) {
    try {
      const index = await this.validateLinkAndLastUpdate(url_link_text);
      console.log(`Index: ${index}`);

      if (index !== -1) {
        const lastUpdate = `${this.shop_insight_entry_last_updated} >> nth=${index}`;
        await expect(this.page.locator(lastUpdate)).toBeVisible();
        await expect(this.page.locator(lastUpdate)).toHaveText('Baru saja');
        return true;
      } else {
        console.log('Index not found');
        return false;
      }
    } catch (error) {
      console.error(`Error during validation: ${error.message}`);
      throw error; // Re-throw the error to propagate it further if needed
    }
  }

  async validateMaxLimit() {
    // await expect(this.page.locator(this.shop_insight_quota_request_title)).toBeVisible();
    // await expect(this.page.locator(this.shop_insight_quota_request_content)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_quota_request_button_request)).toBeVisible();
    console.log('already validate max limit quota');
  }

  async validateRequestQuotaSuccess() {
    await expect(this.page.locator(this.shop_insight_quota_request_button_request)).toBeDisabled();
    await this.page.reload();
    await this.page.waitForSelector(this.shop_insight_quota_request_button_request);
    await expect(this.page.locator(this.shop_insight_quota_request_button_request)).toBeEnabled();
    console.log('successfuly request quota');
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
    await this.page.waitForSelector(this.shop_insight_entry_tooltip_update);
    await this.page.hover(this.shop_insight_entry_tooltip_update);
    await expect(this.page.locator(this.shop_insight_entry_tooltip_update_message)).toBeVisible();
    if (type_tooltip == 'success') {
      expect(this.page.locator(this.shop_insight_entry_tooltip_update_message)).toContainText('Harap tunggu hingga'); // Validasi bagian sebelum update
    } else if (type_tooltip == 'failed') {
      let buttonText = await this.page.locator(this.shop_insight_entry_tooltip_update_message).textContent();
      expect(buttonText).toContainText('URL toko tidak ditemukan, harap cek kembali.');
    }
  }

  async validateTootipLastUpdateShow(url_link_text) {
    await this.page.waitForTimeout(5000);
    try {
      const index = await this.validateLinkAndLastUpdate(url_link_text);
      console.log(`Index: ${index}`);

      if (index !== -1) {
        const lastUpdateSelector = `${this.shop_insight_entry_last_updated} >> nth=${index}`;
        const tooltipLastUpdateSelector = `${this.shop_insight_entry_tooltip_last_updated}`;
        await this.page.hover(lastUpdateSelector);
        await this.page.waitForTimeout(500);
        await this.page.waitForSelector(tooltipLastUpdateSelector);
        await expect(this.page.locator(tooltipLastUpdateSelector)).toBeVisible();
        expect(this.page.locator(tooltipLastUpdateSelector)).toContainText('Mohon tunggu 5-10 menit.');
        console.log('last update tooltip founded');
        return true;
      } else {
        console.log('Index not found');
        return false;
      }
    } catch (error) {
      console.error(`Error during validation: ${error.message}`);
      throw error; // Re-throw the error to propagate it further if needed
    }
  }

  async validateUpdateButtonAndTooltip(url_link_text, statusTooltip) {
    await this.page.waitForTimeout(5000);
    try {
      const index = await this.validateLinkAndLastUpdate(url_link_text);
      console.log(`Index: ${index}`);

      if (index !== -1) {
        const buttonSelector = `${this.shop_insight_entry_button_pilih} >> nth=${index}`;
        const updateButtonSelector = `${this.shop_insight_entry_tooltip_update}`;

        await this.page.waitForSelector(buttonSelector);
        await this.page.click(buttonSelector);
        await this.page.waitForTimeout(500);
        await expect(this.page.locator(updateButtonSelector)).toBeEnabled();
        await this.page.hover(updateButtonSelector);
        await expect(this.page.locator(this.shop_insight_entry_tooltip_update_message)).toBeVisible();
        if (statusTooltip == 'success') {
          expect(this.page.locator(this.shop_insight_entry_tooltip_update_message)).toContainText('Harap tunggu hingga'); // Validasi bagian sebelum update
          console.log('success tooltip founded');
        } else if (statusTooltip == 'failed') {
          expect(this.page.locator(this.shop_insight_entry_tooltip_update_message)).toContainText('URL toko tidak ditemukan, harap cek kembali.');
          console.log('failed tooltip founded');
        } else {
          console.log('not found tooltip');
        }
        return true;
      } else {
        console.log('Index not found');
        return false;
      }
    } catch (error) {
      console.error(`Error during validation: ${error.message}`);
      throw error; // Re-throw the error to propagate it further if needed
    }
  }

  async verifyErrorUrl(){
    await expect(this.page.locator(this.shop_insight_new_modal_error)).toBeVisible();
    await expect(this.page.locator(this.shop_insight_new_modal_error)).toHaveText("Koneksi ke-marketplace toko ini diperlukan, harap periksa koneksi marketplace-mu.");
    
  }

  async verifyCanUpdated(url_link_text){
    let index = await this.validateLinkAndLastUpdate(url_link_text);
    if (index !== -1) {
      await this.page.waitForSelector(`${this.shop_insight_entry_button_pilih} >> nth=${index}`);
      await expect(this.page.locator(`${this.shop_insight_entry_last_updated} >> nth=${index}`)).toBeVisible();
      await expect(this.page.locator(`${this.shop_insight_entry_last_updated} >> nth=${index}`)).not.toHaveText('Update berlangsung');
      await this.page.click(`${this.shop_insight_entry_button_pilih} >> nth=${index}`);
      await expect(this.page.locator(`${this.shop_insight_entry_button_update}`)).toBeEnabled();
      console.log('successfuly validate can updated');
    } else {
      console.log('Index not found');
    }

  }
  // <------------------------------------ Validate Section End ---------------------------------------->

  // <------------------------------------ CRUD Section Start ---------------------------------------->

  async clickDisclaimerPopup() {
    this.page.click(this.shop_disclaimer_button);
    console.log('click disclaimer button');
  }

  async requestQuota() {
    await this.page.waitForSelector(this.shop_insight_quota_request_button_request);
    await expect(this.page.locator(this.shop_insight_list_add_entry)).not.toBeVisible();
    await expect(this.page.locator(this.shop_insight_quota_request_button_request)).toBeEnabled();
    await this.page.click(this.shop_insight_quota_request_button_request);
    console.log('click request quota');
  }

  async addNewShop(shopUrl) {
    const isEmpty = await this.page.locator(this.shop_insight_empty_title).isVisible();

    if (isEmpty) {
      await this.page.click(this.shop_insight_empty_add_entry);
      console.log('is empty shop');
    } else {
      await expect(this.page.locator(this.shop_insight_list_add_entry)).toBeVisible();
      await this.page.click(this.shop_insight_list_add_entry);
      console.log('is not empty shop');
    }

    await this.page.waitForSelector(this.shop_insight_new_modal_title);
    // Lanjutkan dengan langkah-langkah selanjutnya setelah mengklik entri baru
    await expect(this.page.locator(this.shop_insight_new_modal_title)).toHaveText('Tambah Toko yang Mau Dipantau');
    await expect(this.page.locator(this.shop_insight_new_modal_input_url)).toBeEmpty();
    await expect(this.page.locator(this.shop_insight_new_modal_button_save)).toBeDisabled();
    await this.page.click(this.shop_insight_new_modal_input_url);
    await this.page.fill(this.shop_insight_new_modal_input_url, shopUrl);
    console.log('successfuly add new shop with url = ' + shopUrl);
  }

  async getShopUrlList() {
    const shop_monitoring_list_url = [];

    try {
      await this.page.locator(this.shop_insight_entry_url).first().waitFor();
      const shopListUrlNumbers = await this.page.locator(this.shop_insight_entry_url).count();

      for (let i = 0; i < shopListUrlNumbers; i++) {
        shop_monitoring_list_url.push(await this.page.locator(this.shop_insight_entry_url).nth(i).textContent());
      }
    } catch (error) {
      console.error('Error during getShopUrlList:', error);
      throw error;
    }

    return shop_monitoring_list_url;
  }

  async getShopLastUpdatedList() {
    const shop_last_updated_list = [];

    try {
      await this.page.locator(this.shop_insight_entry_last_updated).first().waitFor();
      const shopListLastUpdatedNumbers = await this.page.locator(this.shop_insight_entry_last_updated).count();

      for (let i = 0; i < shopListLastUpdatedNumbers; i++) {
        const lastUpdatedText = await this.page.locator(this.shop_insight_entry_last_updated).nth(i).textContent();
        shop_last_updated_list.push(lastUpdatedText);
      }
    } catch (error) {
      console.error('Error during getShopLastUpdatedList:', error);
      // Dilempar kembali untuk menangkap kesalahan di tingkat yang lebih tinggi jika perlu
      throw error;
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
      console.log('Get Spesific URL => Not Found');
      return -1;
    }
  }

  async removeShopUrlList(url_link_text) {
    let i = await this.getSpecificUrl(url_link_text);
    if (i !== -1) {
      await this.page.waitForTimeout(5000);
      // await this.page.getByRole('link', { name: url_link_text });
      // await this.page.waitForSelector(this.shop_insight_entry_button_pilih, { state: 'visible' });
      // await expect(this.page.getByTestId(`${this.shop_insight_entry_button_pilih}:nth-child(${i})`)).toBeEnabled();
      // await this.page.click(this.shop_insight_entry_button_pilih + `>>nth=${i}`);
      await this.page.click(`${this.shop_insight_entry_button_pilih} >> nth=${i}`);
      // await expect(this.page.getByTestId(`${this.shop_insight_entry_remove}:nth(${i})`)).toBeEnabled();
      await this.page.click(`${this.shop_insight_entry_remove}`);
      await this.validateRemoveShop();
      await this.page.click(this.shop_insight_remove_modal_button_confirm);
      console.log('successfuly remove shop url = ' + url_link_text);
    } else {
      console.log('URL Link Not Found');
    }
  }

  async cancelRemoveShopUrlList(url_link_text) {
    let i = await this.getSpecificUrl(url_link_text);
    if (i !== -1) {
      await this.page.waitForTimeout(5000);
      // await this.page.waitForSelector(`${this.shop_insight_entry_button_pilih}:nth(${i})`);
      // await expect(this.page.locator(`${this.shop_insight_entry_button_pilih}:nth(${i})`)).toBeVisible();
      await this.page.click(`${this.shop_insight_entry_button_pilih} >> nth=${i}`);
      // await expect(this.page.locator(`${this.shop_insight_entry_remove}:nth(${i})`)).toBeVisible();
      await this.page.click(`${this.shop_insight_entry_remove}`);
      await this.validateRemoveShop();
      await this.page.click(this.shop_insight_remove_modal_button_cancel);
    } else {
      console.log('URL Link Not Found');
    }
  }

  async clickUpdateByLastUpdated(url_link_text) {
    let index = await this.validateLinkAndLastUpdate(url_link_text);
    if (index !== -1) {
      await this.page.waitForSelector(`${this.shop_insight_entry_button_pilih} >> nth=${index}`);
      await this.page.click(`${this.shop_insight_entry_button_pilih} >> nth=${index}`);
      await this.page.click(`${this.shop_insight_entry_button_update}`);
      await expect(this.page.locator(`${this.shop_insight_entry_last_updated} >> nth=${index}`)).toBeVisible();
      await expect(this.page.locator(`${this.shop_insight_entry_last_updated} >> nth=${index}`)).toHaveText('Update berlangsung');
      console.log('successfuly click updated');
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
    try {
      if (index !== -1) {
        await this.page.waitForSelector(this.shop_insight_entry_status);
        await this.page.click(`${this.shop_insight_entry_status}  >> nth=${index}`);
        console.log('goto shop details by click row');
      } else {
        console.log('Index not found');
      }
    } catch (error) {
      console.error(`Error during validation: ${error.message}`);
      throw error; // Re-throw the error to propagate it further if needed
    }
  }
  async goToDetailsByLihatDetailAction(url_link_text) {
    await this.page.waitForTimeout(5000);
    try {
      let index = await this.getSpecificUrl(url_link_text);
      console.log(`Index: ${index}`);

      if (index !== -1) {
        const buttonSelector = `${this.shop_insight_entry_button_pilih} >> nth=${index}`;
        const lihatDetailSelector = `${this.shop_insight_entry_button_detail}`;

        await this.page.waitForSelector(buttonSelector);
        await this.page.click(buttonSelector);
        await this.page.waitForTimeout(500);
        await expect(this.page.locator(lihatDetailSelector)).toBeEnabled();
        await expect(this.page.locator(lihatDetailSelector)).toHaveText('Lihat Detail');
        await this.page.click(lihatDetailSelector);
        console.log('already goto details shop by "Lihat Detail" action');
      } else {
        console.log('Index not found');
        return false;
      }
    } catch (error) {
      console.error(`Error during validation: ${error.message}`);
      throw error; // Re-throw the error to propagate it further if needed
    }
  }

  async cancelToAddShop(){
    await this.page.click(this.shop_insight_new_modal_button_cancel);
  }

  // <------------------------------------ CRUD Section End ---------------------------------------->
}

module.exports = { ShopMonitoringListPage };
