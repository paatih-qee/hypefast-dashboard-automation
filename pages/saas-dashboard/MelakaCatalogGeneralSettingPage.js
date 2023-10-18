const { expect } = require("@playwright/test");

class MelakaCatalogGeneralSettingPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Header
    this.catalog_general_setting_breadcrumb = '[data-testid="breadcrumbs"]';
    this.catalog_general_setting_page_title = '[data-testid="catalog-general-settings__page-title__text"]';
    // Store name
    this.catalog_general_setting_store_name_title = '[data-testid="catalog-general-settings__store-name__title"]';
    this.catalog_general_setting_store_name_field = '[data-testid="catalog-general-settings__store-name__field"]';
    this.catalog_general_setting_store_name_placeholder = '[data-testid="catalog-general-settings__store-name__field"] ~ label > span';
    this.catalog_general_setting_store_name_error = '[data-testid="catalog-general-settings__store-name__field__error"]';
    this.catalog_general_setting_store_name_counter = '[data-testid="catalog-general-settings__store-name__title"] ~ div p';
    // Bank Account
    this.catalog_general_setting_bank_account_title = '[data-testid="catalog-general-settings__bank-account__title"]';
    this.catalog_general_setting_bank_account_field = '[data-testid="catalog-general-settings__bank-account__label"]';
    this.catalog_general_setting_bank_account_empty_description = '[data-testid="catalog-general-settings__bank-account__empty-description__text"]';
    this.catalog_general_setting_bank_account_empty_link = '[data-testid="catalog-general-settings__bank-account__empty__link"]';
    this.catalog_general_setting_bank_account_name = '[data-testid="catalog-general-settings__bank-account__name__text]';
    this.catalog_general_setting_bank_account_number = '[data-testid="catalog-general-settings__bank-account__number__text]';
    this.catalog_general_setting_bank_account_edit_button = '[data-testid="catalog-general-settings__bank-account__edit__button]';
    // Address Section
    this.catalog_general_setting_address_section_title = '[data-testid="catalog-general-settings__address__title"]'
    // phone number
    this.catalog_general_setting_phone_number_field = '[data-testid="catalog-general-settings__phone__field"]';
    this.catalog_general_setting_phone_number_label = '[data-testid="catalog-general-settings__phone__field"] ~ label > span';
    this.catalog_general_setting_phone_number_error = '[data-testid="catalog-general-settings__phone__field__error"]';
    this.catalog_general_setting_phone_number_prefix = '//span[contains(text(),"+62")]';
    // -- address text area
    //this.catalog_general_setting_address_text_area = '[data-testid="catalog-general-settings__address__text-area"]';
    this.catalog_general_setting_address_text_area = '[data-testid="catalog-general-settings__address__text-area"]';
    this.catalog_general_setting_address_label = '[data-testid="catalog-general-settings__address__text-area"] ~ label'
    this.catalog_general_setting_address_error = '[data-testid="catalog-general-settings__address__text-area__error"]';
    this.catalog_general_setting_address_counter = '[data-testid="catalog-general-settings__address__text-area"] ~ div > span';
    // -- province
    this.catalog_general_setting_province_dropdown = '[data-testid="catalog-general-settings__province__dropdown"]';
    this.catalog_general_setting_province_label = '[data-testid="catalog-general-settings__province__dropdown"] label';
    this.catalog_general_setting_search_province_field = '[data-testid="catalog-general-settings__province__dropdown__search__field"]';
    this.catalog_general_setting_search_province_list_result_text = '[data-testid="catalog-general-settings__province__result__text"]';
    this.catalog_general_setting_province_no_result = '[data-testid="catalog-general-settings__province__dropdown"] ~ ul span > p';
    this.catalog_general_setting_province_input_value = '[data-testid="catalog-general-settings__province__dropdown"] input'
    // -- city
    this.catalog_general_setting_city_not_selected = '[value="Harap pilih provinsi lebih dahulu"]';
    this.catalog_general_setting_city_dropdown = '[data-testid="catalog-general-settings__city__dropdown"]';
    this.catalog_general_setting_city_label = '[data-testid="catalog-general-settings__city__dropdown"] label span'
    this.catalog_general_setting_search_city_field = '[data-testid="catalog-general-settings__city__dropdown__search__field"]';
    this.catalog_general_setting_search_city_list_result_text = '[data-testid="catalog-general-settings__city__result__text"]';
    this.catalog_general_setting_city_no_result = '[data-testid="catalog-general-settings__city__dropdown"] ~ ul span > p';
    this.catalog_general_setting_city_input_value = '[data-testid="catalog-general-settings__city__dropdown"] input'
    // -- zipcode
    this.catalog_general_setting_zipcode_field = '[data-testid="catalog-general-settings__zipcode__field"]';
    this.catalog_general_setting_zipcode_label = '[data-testid="catalog-general-settings__zipcode__field"] ~ label > span';
    this.catalog_general_setting_zipcode_error = '[data-testid="catalog-general-settings__zipcode__field__error"]';
    // shipping method
    this.catalog_general_setting_shipping_title = '[data-testid="catalog-general-settings__shipping__title"]';
    this.catalog_general_setting_shipping_label = '[data-testid="catalog-general-settings__shipping__dropdown"] label';
    this.catalog_general_setting_shipping_placeholder = '[data-testid="catalog-general-settings__shipping__dropdown"] div input';
    this.catalog_general_setting_shipping_dropdown = '[data-testid="catalog-general-settings__shipping__dropdown"]';
    // logo
    this.catalog_general_setting_logo_title = '[data-testid="catalog-general-settings__logo__title"]';
    this.catalog_general_setting_logo_upload_button = '[data-testid="catalog-general-settings__logo__upload__button"] input';
    this.catalog_general_setting_logo_thumbnail = '[data-testid="catalog-general-settings__logo__thumbnail"]';
    this.catalog_general_setting_logo_delete_icon = '[data-testid="catalog-general-settings__logo__delete__icon"]';
    this.catalog_general_setting_logo_resolution_text = '[data-testid="catalog-general-settings__logo__resolution__text"]';
    this.catalog_general_setting_logo_file_size_text = '[data-testid="catalog-general-settings__logo__file-size__text"]';
    this.catalog_general_setting_logo_file_format_text = '[data-testid="catalog-general-settings__logo__file-format__text"]';
    this.catalog_general_setting_logo_error = '[data-testid="catalog-general-settings__logo__title"] ~ p'
    // button cancel and submit
    this.catalog_general_setting_cancel_button = '[data-testid="catalog-general-settings__cancel__button"]';
    this.catalog_general_setting_submit_button = '[data-testid="catalog-general-settings__button__submit"]';
    // bank popup
    this.popup_bank_account_title ='[data-testid="__title"]';
    this.popup_bank_account_desc = 'div.no-scrollbar p';
}

async validateGeneralSettingPageTitle(){
    await this.page.waitForSelector(this.catalog_general_setting_page_title,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_breadcrumb).nth(0)).toHaveText('Promosi Saya');
    await expect(this.page.locator(this.catalog_general_setting_breadcrumb).nth(1)).toHaveText('Promosi Katalog Melaka');
    await expect(this.page.locator(this.catalog_general_setting_breadcrumb).nth(2)).toHaveText('Pengaturan ');
    await expect(this.page.locator(this.catalog_general_setting_page_title)).toHaveText('Pengaturan');
    // handling cache
    await this.page.reload();
    await this.page.waitForTimeout(2000);
}

async inputShopNameField(shop_name) {
    await this.page.waitForSelector(this.catalog_general_setting_store_name_field,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_store_name_title)).toHaveText('Nama Toko');
    await this.page.fill(this.catalog_general_setting_store_name_field, shop_name);
}

async inputPhoneNumberField(phone_number) {
    await this.page.waitForSelector(this.catalog_general_setting_phone_number_field,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_phone_number_label)).toHaveText('Nomor Handphone');
    await expect(this.page.locator(this.catalog_general_setting_phone_number_prefix)).toBeVisible();
    await this.page.fill(this.catalog_general_setting_phone_number_field, phone_number);
    await expect(this.page.locator(this.catalog_general_setting_phone_number_error)).toHaveText('Pastikan nomor memiliki Whatsapp yang aktif.');
}

async inputAddressDetailsTextArea(address) {
    await this.page.waitForSelector(this.catalog_general_setting_address_text_area,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_address_label)).toHaveText('Alamat')
    await this.page.fill(this.catalog_general_setting_address_text_area, address);
}

async inputProvince(query,province) {
    await this.page.waitForSelector(this.catalog_general_setting_province_dropdown,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_province_label)).toHaveText('Provinsi');
    await this.page.click(this.catalog_general_setting_province_dropdown);
    await this.page.fill(this.catalog_general_setting_search_province_field, query);
    await expect(this.page.locator(this.catalog_general_setting_search_province_list_result_text).nth(0)).toBeVisible();
    await this.page.getByText(province).click();
}

async inputCity(query,city) {
    await expect(this.page.locator(this.catalog_general_setting_city_label)).toHaveText('Kota/Kabupaten');
    await this.page.click(this.catalog_general_setting_city_dropdown);
    await this.page.waitForSelector(this.catalog_general_setting_search_city_field);
    await this.page.fill(this.catalog_general_setting_search_city_field, query);
    await expect(this.page.locator(this.catalog_general_setting_search_city_list_result_text).nth(0)).toBeVisible();
    await this.page.getByText(city).click();
}

async inputZipcodeField(zipcode) {
    await this.page.waitForSelector(this.catalog_general_setting_zipcode_field,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_zipcode_label)).toHaveText('Kode Pos');
    await this.page.fill(this.catalog_general_setting_zipcode_field,zipcode);
}

async uploadShopLogo(path) {
    await this.page.waitForSelector(this.catalog_general_setting_logo_title,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_logo_title)).toHaveText('Upload Logo atau Gambar Toko (Opsional)');
    await this.page.locator(this.catalog_general_setting_logo_upload_button).setInputFiles(path);
}

async checkShippingMethod(shipping_method){
    const total = shipping_method.length;

    for (const option of shipping_method) {
        await this.page.getByRole('option', { name: option }).getByRole('checkbox').check();
    }
    await expect(this.page.locator(this.catalog_general_setting_shipping_placeholder)).toHaveAttribute('value',`${total} selected`)
}

async uncheckShippingMethod(shipping_method){
    const total = shipping_method.length;
    for (const option of shipping_method) {
        await this.page.getByRole('option', { name: option }).getByRole('checkbox').uncheck();
    }
    await expect(this.page.locator(this.catalog_general_setting_shipping_placeholder)).toHaveAttribute('value','None selected');
}

async inputShippingMethod(shipping_method){
    await expect(this.page.locator(this.catalog_general_setting_shipping_title)).toHaveText('Metode Pengiriman');
    await expect(this.page.locator(this.catalog_general_setting_shipping_label)).toHaveText('Jasa Pengiriman');
    await this.page.click(this.catalog_general_setting_shipping_dropdown);

    if (shipping_method === 'Pilih Semua'){
        await this.page.getByLabel('Pilih Semua').check();
        await expect(this.page.locator(this.catalog_general_setting_shipping_placeholder)).toHaveAttribute('value','8 selected');
    } else {
        await this.checkShippingMethod(shipping_method);
    }
}

async unchekShippingMethod(shipping_method){
    await expect(this.page.locator(this.catalog_general_setting_shipping_title)).toHaveText('Metode Pengiriman');
    await expect(this.page.locator(this.catalog_general_setting_shipping_label)).toHaveText('Jasa Pengiriman');
    await this.page.waitForTimeout(1000);
    await this.page.click(this.catalog_general_setting_shipping_dropdown + ' svg');
    await this.page.click(this.catalog_general_setting_shipping_dropdown + ' svg');

    if (shipping_method === 'Pilih Semua'){
        await this.page.getByLabel('Pilih Semua').uncheck();
        await expect(this.page.locator(this.catalog_general_setting_shipping_placeholder)).toHaveAttribute('value','8 selected');
    } else {
        await this.uncheckShippingMethod(shipping_method);
    }
}

async checkUnselectedCity(){
    await expect(this.page.locator(this.catalog_general_setting_city_not_selected)).toBeVisible();
}

async inputGeneralSetting(data){
    await this.inputShopNameField(data.shop_name);
    await this.inputPhoneNumberField(data.phone_number);
    await this.inputAddressDetailsTextArea(data.address);
    await this.inputProvince(data.province.query, data.province.value);
    await this.inputCity(data.city.query, data.city.value);
    await this.inputZipcodeField(data.zipcode);
    await this.inputShippingMethod(data.shipping_method);
    await this.page.click(this.catalog_general_setting_submit_button);
}

async uploadLogo(path, filename) {
    await this.page.waitForSelector(this.catalog_general_setting_logo_title,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_logo_title)).toHaveText('Upload Logo atau Gambar Toko (Opsional)');
    await expect(this.page.locator(this.catalog_general_setting_logo_resolution_text)).toHaveText('Rekomendasi Resolusi:500 x 500 pixel');
    await expect(this.page.locator(this.catalog_general_setting_logo_file_size_text)).toHaveText('Ukuran File:Maksimal 2 MB');
    await expect(this.page.locator(this.catalog_general_setting_logo_file_format_text)).toHaveText('Format:.jpg, .jpeg, .png');
    await this.page.locator(this.catalog_general_setting_logo_upload_button).setInputFiles(path);
    await expect(this.page.getByText(filename)).toBeVisible();
    await expect(this.page.getByText('Ini adalah tampilan gambar yg diupload.')).toBeVisible();
}

async validateExistingShipping(shipping_method){
    let isChecked = false
    let shipping_method_option = shipping_method
    let total = shipping_method.length

    if (shipping_method === 'Pilih Semua'){
        shipping_method_option = ['Sicepat Express','J&T Express','Anteraja','JNE Express','Ninja Xpress','JET Express','Sentral Cargo','SAP Express'];
        total = 8;
    }

    await expect(this.page.locator(this.catalog_general_setting_shipping_title)).toHaveText('Metode Pengiriman');
    await expect(this.page.locator(this.catalog_general_setting_shipping_placeholder)).toHaveAttribute('value',`${total} selected`)
    await this.page.click(this.catalog_general_setting_shipping_dropdown);
    for (const option of shipping_method_option) {
        const checkbox = await this.page.getByRole('option', { name: option }).getByRole('checkbox');
        isChecked = checkbox.checked;
        expect(isChecked).toBeTruthy
    }
}

async validateExistingGeneralSetting(data){
    await this.page.waitForSelector(this.catalog_general_setting_store_name_field,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_store_name_title)).toHaveText('Nama Toko');
    try {
        await expect(this.page.locator(this.catalog_general_setting_store_name_field)).toHaveAttribute('value',data.shop_name);
    } catch (error) {
        console.log('Need to reload')
        await this.page.reload();
        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.catalog_general_setting_store_name_field)).toHaveAttribute('value',data.shop_name);
    }
    await expect(this.page.locator(this.catalog_general_setting_store_name_field)).toHaveAttribute('value',data.shop_name);
    await expect(this.page.locator(this.catalog_general_setting_phone_number_field)).toHaveAttribute('value',data.phone_number);
    await expect(this.page.locator(this.catalog_general_setting_address_text_area)).toHaveText(data.address);
    await expect(this.page.locator( this.catalog_general_setting_province_input_value)).toHaveAttribute('value',data.province.value);
    await expect(this.page.locator( this.catalog_general_setting_city_input_value)).toHaveAttribute('value',data.city.value);
    await expect(this.page.locator(this.catalog_general_setting_zipcode_field)).toHaveAttribute('value',data.zipcode);
    await this.validateExistingShipping(data.shipping_method);
}

async validateSnackbarFailedtoSubmit(){
    await expect(this.page.getByText('Gagal simpan pengaturan, silahkan coba lagi')).toBeVisible();
}

async validateSnackbarSuccesstoSubmit(){
    await expect(this.page.getByText('Berhasil menyimpan perubahan')).toBeVisible();
}

async validatePrefilledValue(name,phone) {
    await this.page.waitForSelector(this.catalog_general_setting_store_name_field,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_store_name_title)).toHaveText('Nama Toko');
    await expect(this.page.locator(this.catalog_general_setting_store_name_field)).toHaveAttribute('value',name);
    await expect(this.page.locator(this.catalog_general_setting_phone_number_field)).toHaveAttribute('value',phone);
}

async validateInvalidShopNameField() {
    await this.page.waitForSelector(this.catalog_general_setting_store_name_field,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_store_name_title)).toHaveText('Nama Toko');
    try {
        await expect(this.page.locator(this.catalog_general_setting_store_name_counter)).toBeVisible();
    } catch (error) {
        console.log('Need to reload')
        await this.page.reload();
        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.catalog_general_setting_store_name_counter)).toBeVisible();
    }
    await this.page.fill(this.catalog_general_setting_store_name_field, 'abc');
    await this.page.fill(this.catalog_general_setting_store_name_field, '');
    await expect(this.page.locator(this.catalog_general_setting_store_name_error)).toHaveText('Wajib diisi.');
    await expect(this.page.locator(this.catalog_general_setting_store_name_error)).toHaveAttribute('class',/text-red-R700/);
}

async  validateInvalidPhoneNumberField() {
    await this.page.waitForSelector(this.catalog_general_setting_phone_number_field,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_phone_number_label)).toHaveText('Nomor Handphone');
    await expect(this.page.locator(this.catalog_general_setting_phone_number_prefix)).toBeVisible();
    await expect(this.page.locator(this.catalog_general_setting_phone_number_error)).toHaveText('Pastikan nomor memiliki Whatsapp yang aktif.');
    await this.page.fill(this.catalog_general_setting_phone_number_field,'812345');
    await expect(this.page.locator(this.catalog_general_setting_phone_number_error)).toHaveText('Harap diisi dengan max. 10 karakter.');
    await this.page.fill(this.catalog_general_setting_phone_number_field,'');
    await expect(this.page.locator(this.catalog_general_setting_phone_number_error)).toHaveText('Wajib diisi.');
    await this.page.fill(this.catalog_general_setting_phone_number_field,'8123456789012');
    await expect(this.page.locator(this.catalog_general_setting_phone_number_error)).toHaveText('Harap diisi dengan max. 13 karakter.');
}

async validateInvalidAddressDetailsTextArea() {
    await this.page.waitForSelector(this.catalog_general_setting_address_text_area,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_address_label)).toHaveText('Alamat')
    try {
        await expect(this.page.locator(this.catalog_general_setting_address_counter)).toHaveText('0/250');
    } catch (error) {
        console.log('Need to reload')
        await this.page.reload();
        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.catalog_general_setting_address_counter)).toHaveText('0/250');
    }
    await this.page.fill(this.catalog_general_setting_address_text_area,'aka');
    await expect(this.page.locator(this.catalog_general_setting_address_error)).toHaveText('Harap diisi dengan min. 5 karakter.')
    await this.page.fill(this.catalog_general_setting_address_text_area,'');
    await expect(this.page.locator(this.catalog_general_setting_address_error)).toHaveText('Wajib diisi.');
}

async validateInvalidProvinceDropdown() {
    await this.page.waitForSelector(this.catalog_general_setting_province_dropdown,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_province_label)).toHaveText('Provinsi');
    await this.page.click(this.catalog_general_setting_province_dropdown);
    await expect(this.page.locator(this.catalog_general_setting_search_province_list_result_text).nth(0)).toBeVisible();
    await this.page.fill(this.catalog_general_setting_search_province_field,'x');
    await expect(this.page.locator(this.catalog_general_setting_province_no_result).nth(0)).toHaveText('Tidak ada hasil.');
    await expect(this.page.locator(this.catalog_general_setting_province_no_result).nth(1)).toHaveText('Harap ubah pencarian.');
    await this.page.fill(this.catalog_general_setting_search_province_field,'');
    await this.page.click(this.catalog_general_setting_province_dropdown);
}

async validateInvalidCityDropdown() {
    await expect(this.page.locator(this.catalog_general_setting_city_not_selected)).toBeVisible();
    await expect(this.page.locator(this.catalog_general_setting_province_label)).toHaveText('Provinsi');
    await this.page.click(this.catalog_general_setting_province_dropdown);
    await this.page.getByRole('option', { name: 'ACEH' }).locator('span').first().click();
    await this.page.waitForSelector(this.catalog_general_setting_city_dropdown,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_city_label)).toHaveText('Kota/Kabupaten');
    await this.page.click(this.catalog_general_setting_city_dropdown);
    await this.page.waitForSelector(this.catalog_general_setting_search_city_field);
    await expect(this.page.locator(this.catalog_general_setting_search_city_field)).toBeVisible();
    await this.page.fill(this.catalog_general_setting_search_city_field,'x');
    await expect(this.page.locator(this.catalog_general_setting_city_no_result).nth(0)).toHaveText('Tidak ada hasil.');
    await expect(this.page.locator(this.catalog_general_setting_city_no_result).nth(1)).toHaveText('Harap ubah pencarian.');
}

async validateInvalidZipcodeField() {
    await this.page.waitForSelector(this.catalog_general_setting_zipcode_field,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_zipcode_label)).toHaveText('Kode Pos')
    await this.page.fill(this.catalog_general_setting_zipcode_field,'123');
    await expect(this.page.locator(this.catalog_general_setting_zipcode_error)).toHaveText('Harap diisi dengan 5 karakter.')
    await this.page.fill(this.catalog_general_setting_zipcode_field,'123456');
    await expect(this.page.locator(this.catalog_general_setting_zipcode_error)).toHaveText('Harap diisi dengan 5 karakter.')
    await this.page.fill(this.catalog_general_setting_zipcode_field,'');
    await expect(this.page.locator(this.catalog_general_setting_zipcode_error)).toHaveText('Wajib diisi.');
}

async uploadInvalidLogo() {
    const path = './utils/source-files/Photo more than 5MB.jpeg'
    await this.page.waitForSelector(this.catalog_general_setting_logo_title,{timeout:10000});
    await expect(this.page.locator(this.catalog_general_setting_logo_title)).toHaveText('Upload Logo atau Gambar Toko (Opsional)');
    await expect(this.page.locator(this.catalog_general_setting_logo_resolution_text)).toHaveText('Rekomendasi Resolusi:500 x 500 pixel');
    await expect(this.page.locator(this.catalog_general_setting_logo_file_size_text)).toHaveText('Ukuran File:Maksimal 2 MB');
    await expect(this.page.locator(this.catalog_general_setting_logo_file_format_text)).toHaveText('Format:.jpg, .jpeg, .png');
    await this.page.locator(this.catalog_general_setting_logo_upload_button).setInputFiles(path);
    await expect(this.page.locator(this.catalog_general_setting_logo_error)).toHaveText('File gambar terlalu besar (lebih dari 2MB).');
}

async validateExistingBankAccount(bank){
    await expect(this.page.getByRole('heading', { name: 'Akun Bank' })).toBeVisible();
    await expect(this.page.getByText('Akun bank diperlukan agar kamu dapat menerima order')).toBeVisible();
    await expect(this.page.getByText(bank.bank_name)).toBeVisible();
    await expect(this.page.getByText(bank.bank_account_number)).toBeVisible();
    await expect(this.page.getByText('- ' + bank.bank_account_holder_name)).toBeVisible();
}

async validateBankAccountIsNotExist(){
    const desc = 'Jika kamu lanjutkan, maka kamu akan diarahkan ke halaman Saldo Saya untuk mengatur akun bank. Harap diingat bahwa seluruh data dihalaman ini yang belum tersimpan akan dihapus. Tetap pindah halaman?'
    await expect(this.page.getByRole('heading', { name: 'Akun Bank' })).toBeVisible();
    await expect(this.page.getByText('Akun bank diperlukan agar kamu dapat menerima order')).toBeVisible();
    await expect(this.page.getByText('Kamu belum menentukan akun bank.')).toBeVisible();
    await expect(this.page.getByText('Atur akun bank di halaman')).toBeVisible();
    await this.page.getByRole('main').getByRole('button', { name: 'Saldo Saya' }).click();
    await this.page.waitForSelector(this.popup_bank_account_title,{timeout:10000});
    await expect(this.page.locator(this.popup_bank_account_title)).toHaveText('Yakin tinggalkan halaman ini?');
    await expect(this.page.locator(this.popup_bank_account_desc)).toHaveText(desc);
    await this.page.getByRole('button', { name: 'Tetap di Halaman Ini' }).click();
}

async clickAddBankAccount(){
    await this.page.getByRole('main').getByRole('button', { name: 'Saldo Saya' }).click();
    await this.page.waitForSelector(this.popup_bank_account_title,{timeout:10000});
    await this.page.getByRole('button', { name: 'Ke Halaman Saldo Saya' }).click();
}
}

module.exports = {MelakaCatalogGeneralSettingPage};