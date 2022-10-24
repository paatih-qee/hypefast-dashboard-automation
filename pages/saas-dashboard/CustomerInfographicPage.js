const { expect } = require("@playwright/test");

class CustomerInfographicPage {

constructor(page) {
    this.page = page;
    // page title
    this.infografis_pelanggan_page_title = '[data-testid="customer-infographic__text__title"]';
    // notification bar
    this.notification_seller_academy_text = '[data-testid="customer-infographic__text__notification-message"]';
    this.notification_seller_academy_text_link = '[data-testid="customer-infographic__text-link__to-seller-academy';
    // transaction period date filter
    this.waktu_mulai_datepicker = '[data-testid="customer-infographic__datepicker__start-time"]';
    this.waktu_berakhir_datepicker = '[data-testid="customer-infographic__datepicker__end-time"]';
    this.atur_ulang_filter_button_text = '[data-testid="customer-infographic__button__reset-filter"]';
    this.terapkan_filter_button = '[data-testid="customer-infographic__button__apply"]';
    // select marketplace checkbox
    this.shopee_checkbox = '[data-testid="customer-infographic__checkbox__shopee"]';
    this.tokopedia_checkbox = '[data-testid="customer-infographic__checkbox__tokopedia"]';
    // placeholder text when have no marketplace connection
    this.no_mp_placeholder_heading_text = '[data-testid="customer-infographic__text__no-mp-placeholder-heading-text"]';
    this.no_mp_placeholder_normal_text = '[data-testid="customer-infographic__text__no-mp-placeholder-normal-text"]';
    this.tambah_toko_online_button = '[data-testid="customer-infographic__button__add-marketplace-connection"]';
    // --  infographic section  -- //
    // customer location section
    this.lokasi_pelanggan_title = '[data-testid="customer-infographic__text__customer-location-title"]';
    this.lokasi_pelanggan_subtitle = '[data-testid="customer-infographic__text__customer-location-subtitle"]';
    this.provinces_list_text = '[data-testid="customer-infographic__text__province-name"]';
    this.provinces_number_of_order_text = '[data-testid="customer-infographic__text__province-number-of-order"]';
    this.cities_list_text = '[data-testid="customer-infographic__text__city-name"]';
    this.cities_number_of_order_text = '[data-testid="customer-infographic__text__city-number-of-order"]';
    this.lokasi_list_empty_data_placeholder_title = '[data-testid="customer-infographic__text__customer-location-empty-data__title"]';
    this.lokasi_list_empty_data_placeholder_desc ='[data-testid="customer-infographic__text__customer-location-empty-data__description"]';
    this.back_to_province_button = '[data-testid="customer-infographic__button__back-to-province]';
    // customer location maps area (Indonesia)
    this.aceh_maps_area = '[data-testid="customer-infographic__maps__aceh"]';
    this.aceh_tooltip_info = '[data-testid="customer-infographic__maps__aceh__tooltip__message"]';
    this.bali_maps_area = '[data-testid="customer-infographic__maps__bali"]';
    this.bali_tooltip_info = '[data-testid="customer-infographic__maps__bali__tooltip__message"]';
    this.bangka_belitung_maps_area = '[data-testid="customer-infographic__maps__bangka-belitung"]';
    this.bangka_belitung_tooltip_info = '[data-testid="customer-infographic__maps__bangka-belitung__tooltip__message"]';
    this.banten_maps_area = '[data-testid="customer-infographic__maps__banten"]';
    this.banten_tooltip_info = '[data-testid="customer-infographic__maps__banten__tooltip__message"]';
    this.bengkulu_maps_area = '[data-testid="customer-infographic__maps__bengkulu"]';
    this.bengkulu_tooltip_info = '[data-testid="customer-infographic__maps__bengkulu__tooltip__message"]';
    this.gorontalo_maps_area = '[data-testid="customer-infographic__maps__gorontalo"]';
    this.gorontalo_tooltip_info = '[data-testid="customer-infographic__maps__gorontalo__tooltip__message"]';
    this.irian_jaya_barat_maps_area = '[data-testid="customer-infographic__maps__irian-jaya-barat"]';
    this.irian_jaya_barat_tooltip_info = '[data-testid="customer-infographic__maps__irian-jaya-barat__tooltip__message"]';
    this.jakarta_raya_maps_area = '[data-testid="customer-infographic__maps__jakarta-raya"]';
    this.jakarta_raya_tooltip_info = '[data-testid="customer-infographic__maps__jakarta-raya__tooltip__message"]';
    this.jambi_maps_area = '[data-testid="customer-infographic__maps__jambi"]';
    this.jambi_tooltip_info = '[data-testid="customer-infographic__maps__jambi__tooltip__message"]';
    this.jawa_barat_maps_area = '[data-testid="customer-infographic__maps__jawa-barat"]';
    this.jawa_barat_tooltip_info = '[data-testid="customer-infographic__maps__jawa-barat__tooltip__message"]';
    this.jawa_tengah_maps_area = '[data-testid="customer-infographic__maps__jawa-tengah"]';
    this.jawa_tengah_tooltip_info = '[data-testid="customer-infographic__maps__jawa-tengah__tooltip__message"]';
    this.jawa_timur_maps_area = '[data-testid="customer-infographic__maps__jawa-timur"]';
    this.jawa_timur_tooltip_info = '[data-testid="customer-infographic__maps__jawa-timur__tooltip__message"]';
    this.kalimantan_barat_maps_area = '[data-testid="customer-infographic__maps__kalimantan-barat"]';
    this.kalimantan_barat_tooltip_info = '[data-testid="customer-infographic__maps__kalimantan-barat__tooltip__message"]';
    this.kalimantan_selatan_maps_area = '[data-testid="customer-infographic__maps__kalimantan-selatan"]';
    this.kalimantan_selatan_tooltip_info = '[data-testid="customer-infographic__maps__kalimantan-selatan__tooltip__message"]';
    this.kalimantan_tengah_maps_area = '[data-testid="customer-infographic__maps__kalimantan-tengah"]';
    this.kalimantan_tengah_tooltip_info = '[data-testid="customer-infographic__maps__kalimantan-tengah__tooltip__message"]';
    this.kalimantan_timur_maps_area = '[data-testid="customer-infographic__maps__kalimantan-timur"]';
    this.kalimantan_timur_tooltip_info = '[data-testid="customer-infographic__maps__kalimantan-timur__tooltip__message"]';
    this.kalimantan_utara_maps_area = '[data-testid="customer-infographic__maps__kalimantan-utara"]';
    this.kalimantan_utara_tooltip_info = '[data-testid="customer-infographic__maps__kalimantan-utara__tooltip__message"]';
    this.kepulauan_riau_maps_area = '[data-testid="customer-infographic__maps__kepulauan-riau"]';
    this.kepulauan_riau_tooltip_info = '[data-testid="customer-infographic__maps__kepulauan-riau__tooltip__message"]';
    this.lampung_maps_area = '[data-testid="customer-infographic__maps__lampung"]';
    this.lampung_tooltip_info = '[data-testid="customer-infographic__maps__lampung__tooltip__message"]';
    this.maluku_utara_maps_area = '[data-testid="customer-infographic__maps__maluku-utara"]';
    this.maluku_utara_tooltip_info = '[data-testid="customer-infographic__maps__maluku-utara__tooltip__message"]';
    this.maluku_maps_area = '[data-testid="customer-infographic__maps__maluku"]';
    this.maluku_tooltip_info = '[data-testid="customer-infographic__maps__maluku__tooltip__message"]';
    this.nusa_tenggara_barat_maps_area = '[data-testid="customer-infographic__maps__nusa-tenggara-barat"]';
    this.nusa_tenggara_barat_tooltip_info = '[data-testid="customer-infographic__maps__nusa-tenggara-barat__tooltip__message"]';
    this.nusa_tenggara_timur_maps_area = '[data-testid="customer-infographic__maps__nusa-tenggara-timur"]';
    this.nusa_tenggara_timur_tooltip_info = '[data-testid="customer-infographic__maps__nusa-tenggara-timur__tooltip__message"]';
    this.papua_maps_area = '[data-testid="customer-infographic__maps__papua"]';
    this.papua_tooltip_info = '[data-testid="customer-infographic__maps__papua__tooltip__message"]';
    this.riau_maps_area = '[data-testid="customer-infographic__maps__riau"]';
    this.riau_tooltip_info = '[data-testid="customer-infographic__maps__riau__tooltip__message"]';
    this.sulawesi_barat_maps_area = '[data-testid="customer-infographic__maps__sulawesi-barat"]';
    this.sulawesi_barat_tooltip_info = '[data-testid="customer-infographic__maps__sulawesi-barat__tooltip__message"]';
    this.sulawesi_selatan_maps_area = '[data-testid="customer-infographic__maps__sulawesi-selatan"]';
    this.sulawesi_selatan_tooltip_info = '[data-testid="customer-infographic__maps__sulawesi-selatan__tooltip__message"]';
    this.sulawesi_tengah_maps_area = '[data-testid="customer-infographic__maps__sulawesi-tengah"]';
    this.sulawesi_tengah_tooltip_info = '[data-testid="customer-infographic__maps__sulawesi-tengah__tooltip__message"]';
    this.sulawesi_tenggara_maps_area = '[data-testid="customer-infographic__maps__sulawesi-tenggara"]';
    this.sulawesi_tenggara_tooltip_info = '[data-testid="customer-infographic__maps__sulawesi-tenggara__tooltip__message"]';
    this.sulawesi_utara_maps_area = '[data-testid="customer-infographic__maps__sulawesi-utara"]';
    this.sulawesi_utara_tooltip_info = '[data-testid="customer-infographic__maps__sulawesi-utara__tooltip__message"]';
    this.sumatra_barat_maps_area = '[data-testid="customer-infographic__maps__sumatera-barat"]';
    this.sumarta_barat_tooltip_info = '[data-testid="customer-infographic__maps__sumarta-barat__tooltip__message"]';
    this.sumatra_selatan_maps_area = '[data-testid="customer-infographic__maps__sumatera-selatan"]';
    this.sumarta_selatan_tooltip_info = '[data-testid="customer-infographic__maps__sumarta-selatan__tooltip__message"]';
    this.sumatra_utara_maps_area = '[data-testid="customer-infographic__maps__sumatera-utara"]';
    this.sumarta_utara_tooltip_info = '[data-testid="customer-infographic__maps__sumarta-utara__tooltip__message"]';
    this.yogyakarta_maps_area = '[data-testid="customer-infographic__maps__yogyakarta"]';
    this.yogyakarta_tooltip_info = '[data-testid="customer-infographic__maps__yogyakarta__tooltip__message"]';
    // customer location maps area (DKI Jakarta)
    this.jakarta_barat_maps_area = '[data-testid="customer-infographic__maps__jakarta-barat"]';
    this.jakarta_barat_tooltip_info = '[data-testid="customer-infographic__maps__jakarta-barat__tooltip__message"]';
    this.jakarta_pusat_maps_area = '[data-testid="customer-infographic__maps__jakarta-pusat"]';
    this.jakarta_pusat_tooltip_info = '[data-testid="customer-infographic__maps__jakarta-pusat__tooltip__message"]';
    this.jakarta_selatan_maps_area = '[data-testid="customer-infographic__maps__jakarta-selatan"]';
    this.jakarta_selatan_tooltip_info = '[data-testid="customer-infographic__maps__jakarta-selatan__tooltip__message"]';
    this.jakarta_timur_maps_area = '[data-testid="customer-infographic__maps__jakarta-timur"]';
    this.jakarta_timur_tooltip_info = '[data-testid="customer-infographic__maps__jakarta-timur__tooltip__message"]';
    this.jakarta_utara_maps_area = '[data-testid="customer-infographic__maps__jakarta-utara"]';
    this.jakarta_utara_tooltip_info = '[data-testid="customer-infographic__maps__jakarta-utara__tooltip__message"]';
    // customer average order value (AOV) section
    this.aov_title = '[data-testid="customer-infographic__text__aov-title"]';
    this.aov_subtitle = '[data-testid="customer-infographic__text__aov-subtitle"]';
    this.aov_amount_text = '[data-testid="customer-infographic__text__aov-amount"]';
    this.aov_per_trx_text = '[data-testid="customer-infographic__text__rate"]';
    this.aov_empty_data_placeholder_title = '[data-testid="customer-infographic__text__aov-empty-data__title"]';
    this.aov_empty_data_placeholder_desc ='[data-testid="customer-infographic__text__aov-empty-data__description"]';
    // customer gender section
    this.gender_title = '[data-testid="customer-infographic__text__gender-title"]';
    this.gender_subtitle = '[data-testid="customer-infographic__text__gender-subtitle"]';
    this.gender_pie_chart = '[data-testid="customer-infographic__pie-chart__pie-slice';
    this.gender_pie_chart_value = '[data-testid="customer-infographic__pie-chart__pie-label';
    this.gender_pie_chart_label = '[data-testid="customer-infographic__pie-chart__pie-legend';
    this.gender_empty_data_placeholder_title = '[data-testid="customer-infographic__text__gender-empty-data__title"]';
    this.gender_empty_data_placeholder_desc ='[data-testid="customer-infographic__text__gender-empty-data__description"]';
    // customer order frequency section
    this.order_frequency_title = '[data-testid="customer-infographic__text__order-frequency-title"]';
    this.order_frequency_subtitle = '[data-testid="customer-infographic__text__order-frequency-subtitle"]';
    this.order_frequency_bar_chart = '[data-testid="customer-infographic__bar-chart__bar';
    this.order_frequency_bar_chart_value = '[data-testid="customer-infographic__bar-chart__label';
    this.order_frequency_bar_chart_x_label = '[data-testid="customer-infographic__bar-chart__x-label';
    this.order_frequency_empty_data_placeholder_title = '[data-testid="customer-infographic__text__order-frequency-empty-data__title"]';
    this.order_frequency_empty_data_placeholder_desc ='[data-testid="customer-infographic__text__order-frequency-empty-data__description"]';
    // fotter information note section
    this.notes_total_transaction_text = '[data-testid="customer-infographic__text__notes-total-transaction"]';
    this.notes_updated_date_text = '[data-testid="customer-infographic__text__notes-updated-date"]';
}

async verifyHeaderCustomerInfographicPage() {
    // Verify title header on customer infographic page
    await expect(this.page.locator(this.infografis_pelanggan_page_title)).toHaveText("Infografis Pembeli");
}

async verifyDefaultTransactionPeriodFilter() {
    // Verify start date and end date datepicker default
    await expect(this.page.locator(this.waktu_mulai_datepicker)).toBeVisible();
    await expect(this.page.locator(this.waktu_mulai_datepicker)).toHaveText("Pilih tanggal");
    await expect(this.page.locator(this.waktu_berakhir_datepicker)).toBeVisible();
    await expect(this.page.locator(this.waktu_berakhir_datepicker)).toHaveText("Pilih tanggal");
    // Verify Terapkan button disable when start date end end date field is empty
    await expect(this.page.locator(this.terapkan_filter_button)).toBeDisabled();
}

async verifyDefaultMarketplaceFilter(mp_connection) {
    if (mp_connection == "No mp connection"){
        await expect(this.page.locator(this.shopee_checkbox)).toBeDisabled();
        await expect(this.page.locator(this.tokopedia_checkbox)).toBeDisabled();
    } else if (channel == 'All'){
        await expect(this.page.locator(this.shopee_checkbox)).toBeEnabled();
        await expect(this.page.locator(this.tokopedia_checkbox)).toBeEnabled();
    } else if (channel == 'Shopee only'){
        await expect(this.page.locator(this.shopee_checkbox)).toBeEnabled();
        await expect(this.page.locator(this.tokopedia_checkbox)).toBeDisabled();
    } else if (channel == 'Tokopedia only'){
        await expect(this.page.locator(this.shopee_checkbox)).toBeDisabled();
        await expect(this.page.locator(this.tokopedia_checkbox)).toBeEnabled();
    }
}

async verifyCustomerInfographicPageWhenNoMarketplaceConnection() {
    await this.verifyHeaderCustomerInfographicPage();
    await this.verifySellerAcademyTextLink();
    await this.verifyDefaultTransactionPeriodFilter();
    await this.verifyDefaultMarketplaceFilter("No mp connection");
    await this.verifyNoMarketplacConnection();
}

async verifyNoMarketplacConnection() {
    await expect(this.page.locator(this.no_mp_placeholder_heading_text)).toHaveText("Belum ada toko online terkoneksi");
    await expect(this.page.locator(this.no_mp_placeholder_normal_text)).toHaveText("Koneksikan toko online untuk menampilkan infografis pembeli tokomu.");
    // Assert Menuju Koneksi Toko Online button
    await expect(this.page.locator(this.tambah_toko_online_button)).toBeEnabled();
    // Assert after click tambahkan toko online button
    await this.page.click(this.tambah_toko_online_button);
    await expect(page).toHaveURL(/.*\/online-marketplace-connections/);
}

async hitDirectUrlCustomerInfographic() {
    await this.page.goto(process.env.SAAS_DASHBOARD_STAGING_URL + '/customer-infographic');
    // User redirect to login page
    await expect(page).toHaveURL(/.*\/login/);
}

async verifySellerAcademyTextLink() {
    // Verify seller academy text link on customer infographic page
    await expect(this.page.locator(this.notification_seller_academy_text)).toHaveText("Demografi pelanggan yang diperoleh dari data pembeli transaksi marketplace.");
    await expect(this.page.locator(this.notification_seller_academy_text_link)).toBeVisible();
    await expect(this.page.locator(this.notification_seller_academy_text_link)).toHaveText("BACA LEBIH LANJUT");
    await this.page.click(this.notification_seller_academy_text_link);
    await expect(page).toHaveURL(/.*\/seller-academy/);
}

async verifyAllsectionNoOrderData() {
    // Verify no order data all section when user open customer infography
    await this.verifyHeaderCustomerInfographicPage();
    await this.verifySellerAcademyTextLink();
    await this.verifyDefaultTransactionPeriodFilter();
    await this.verifyDefaultMarketplaceFilter("All");
    await this.assertAllsectionNoData();
    // Verify no order data all section when user filter by transaction period
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDate(0));
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDate(1));
    await this.page.click(this.terapkan_filter_button);
    await this.page.waitForTimeout(3000);
    await this.assertAllsectionNoData();
    // Verify no order data all section when user uncheck all of marketplace
    await this.page.click(this.shopee_checkbox);
    await this.page.click(this.tokopedia_checkbox);
    await this.page.waitForTimeout(3000);
    await this.assertAllsectionNoData();
}

async assertAllsectionNoData() {
    await this.assertCustomerLocationSectionHaveNoData();
    await this.assertNominalTransactionValueSectionHaveNoData();
    await this.assertOrderFrequenciesSectionHaveNoData();
    await this.assertGenderSectionHaveNoData();
    await this.assertFooterSectionWhenHaveNoData();
}

async assertCustomerLocationSectionHaveNoData() {
    // Assert Customer Location section
    await expect(this.page.locator(this.lokasi_pelanggan_title)).toHaveText("Lokasi Pelanggan");
    await expect(this.page.locator(this.lokasi_pelanggan_subtitle)).toHaveText("Persebaran lokasi dari pembeli yang bertransaksi di tokomu.");
    await expect(this.page.locator(this.lokasi_list_empty_data_placeholder_title)).toHaveText("Tidak ada data");
    await expect(this.page.locator(this.lokasi_list_empty_data_placeholder_desc)).toHaveText("Kamu belum memiliki data transaksi untuk melihat lokasi pelanggan.");
}

async assertNominalTransactionValueSectionHaveNoData() {
    // Assert Nominal Transaction Value section
    await expect(this.page.locator(this.aov_title)).toHaveText("Nominal Transaksi");
    await expect(this.page.locator(this.aov_subtitle)).toHaveText("Jumlah rata - rata nominal pertransaksi yang ada di tokomu.");
    await expect(this.page.locator(this.aov_empty_data_placeholder_title)).toHaveText("Tidak ada data");
    await expect(this.page.locator(this.aov_empty_data_placeholder_desc)).toHaveText("Kamu belum memiliki data transaksi untuk rata - rata nominal pertransaksi.");
}

async assertOrderFrequenciesSectionHaveNoData() {
    // Assert Order Frequencies section
    await expect(this.page.locator(this.order_frequency_title)).toHaveText("Frekuensi Pembelian");
    await expect(this.page.locator(this.order_frequency_subtitle)).toHaveText("Jumlah pembelian dari transaksi yang telah dilakukan pelanggan.");
    await expect(this.page.locator(this.order_frequency_empty_data_placeholder_title)).toHaveText("Tidak ada data");
    await expect(this.page.locator(this.order_frequency_empty_data_placeholder_desc)).toHaveText("Kamu belum memiliki data transaksi untuk frekuensi pembelian.");
}

async assertGenderSectionHaveNoData() {
    // Assert Gender section
    await expect(this.page.locator(this.gender_title)).toHaveText("Jenis Kelamin");
    await expect(this.page.locator(this.gender_subtitle)).toHaveText("Persentase informasi jenis kelamin pelanggan yang bertransaksi di tokomu.");
    await expect(this.page.locator(this.gender_empty_data_placeholder_title)).toHaveText("Tidak ada data");
    await expect(this.page.locator(this.gender_empty_data_placeholder_desc)).toHaveText("Kamu belum memiliki data transaksi untuk jenis kelamin.");
}

async assertFooterSectionWhenHaveNoData() {
    // Assert footer no data
    await expect(this.page.locator(this.gender_empty_data_placeholder_title)).toHaveText("Keterangan: Data dihitung berdasarkan 0 transaksi.");
    await expect(this.page.locator(this.notes_updated_date_text)).toBeVisible();
}

async verifyAddMarketplaceConnectionButton(){
    await this.page.click(this.tambah_toko_online_button);
    await expect(this.page).toHaveURL(/.\/account\/marketplace-connections/)
}

async getProvincesNameInList(){
    let provinces_names = [];
    await this.page.locator(this.provinces_list_text).first().waitFor();
    // get provinces name in list
    let total_province = await this.page.locator(this.provinces_list_text).count();
    for (let i = 0; i < total_province; i++)  {
        provinces_names.push(await this.page.locator(this.provinces_list_text).nth(i).textContent());
    }
    return provinces_names
}

async getCitiesNameInList(){
    let cities_names = [];
    await this.page.locator(this.cities_list_text).first().waitFor();
    // get cities name in list
    let total_cities = await this.page.locator(this.cities_list_text).count();
    for (let i = 0; i < total_cities; i++)  {
        cities_names.push(await this.page.locator(this.cities_list_text).nth(i).textContent());
    }
    return cities_names
}

async verifyCustomerInfographyVisibleWithData(){
    await this.verifyHeaderCustomerInfographicPage();
    await this.verifySellerAcademyTextLink();
    await this.verifyDefaultTransactionPeriodFilter();
    await this.verifyCustomerLocationProvincesDataVisible();
    await this.verifyNominalTransactionDataVisible();
    await this.verifyOrderFrequenciesDataVisible();
    await this.verifyGenderDataVisible();
    await this.verifyFooterData();
}

async verifyCustomerLocationProvincesDataVisible(){
    await expect(this.page.locator(this.lokasi_pelanggan_title)).toHaveText("Lokasi Pelanggan");
    await expect(this.page.locator(this.lokasi_pelanggan_subtitle)).toHaveText("Persebaran lokasi dari pembeli yang bertransaksi di tokomu.");
    await this.validateIndonesiaMapsVisible();
    // validate provinces list visible
    await this.page.locator(this.provinces_list_text).first().waitFor();
    let total_provinces = await this.page.locator(this.provinces_list_text).count();
    for (let i = 0; i < total_provinces; i++)  {
        await expect(this.page.locator(this.provinces_list_text).nth(i)).toBeVisible();
        await expect(this.page.locator(this.provinces_number_of_order_text).nth(i)).toBeVisible();
    }
}

async verifyCustomerLocationCitiesDataVisible(){
    await expect(this.page.locator(this.lokasi_pelanggan_title)).toHaveText("Lokasi Pelanggan");
    await expect(this.page.locator(this.lokasi_pelanggan_subtitle)).toHaveText("Persebaran lokasi dari pembeli yang bertransaksi di tokomu.");
    // validate cities list visible
    await this.page.locator(this.cities_list_text).first().waitFor();
    let total_cities = await this.page.locator(this.cities_list_text).count();
    for (let i = 0; i < total_cities; i++)  {
        await expect(this.page.locator(this.cities_list_text).nth(i)).toBeVisible();
        await expect(this.page.locator(this.cities_number_of_order_text).nth(i)).toBeVisible();
    }
}

async verifyCustomerLocationProvinceDataSpecificValue(...provinces){
    await expect(this.page.locator(this.lokasi_pelanggan_title)).toHaveText("Lokasi Pelanggan");
    await expect(this.page.locator(this.lokasi_pelanggan_subtitle)).toHaveText("Persebaran lokasi dari pembeli yang bertransaksi di tokomu.");
    await this.validateIndonesiaMapsVisible();
    // validate provinces list data
    let provinces_name = await this.getProvincesNameInList();
    for (let i = 0; i < provinces.length; i++)  {
        let index = provinces_name.indexOf(provinces[i].name);
        await expect(this.page.locator(this.provinces_list_text).nth(index)).toHaveText(provinces[i].name);
        await expect(this.page.locator(this.provinces_number_of_order_text).nth(index)).toHaveText(provinces[i].order);
    }
}

async verifyCustomerLocationCityDataSpecificValue(cities){
    await expect(this.page.locator(this.lokasi_pelanggan_title)).toHaveText("Lokasi Pelanggan");
    await expect(this.page.locator(this.lokasi_pelanggan_subtitle)).toHaveText("Persebaran lokasi dari pembeli yang bertransaksi di tokomu.");
    // validate provinces list data
    let cities_name = await this.getCitiesNameInList();
    for (let i = 0; i < cities.length; i++)  {
        let index = cities_name.indexOf(cities[i].name);
        await expect(this.page.locator(this.cities_list_text).nth(index)).toHaveText(cities[i].name);
        await expect(this.page.locator(this.cities_number_of_order_text).nth(index)).toHaveText(cities[i].order);
    }
}

async verifyNominalTransactionDataVisible(){
    await expect(this.page.locator(this.aov_title)).toHaveText("Nominal Transaksi");
    await expect(this.page.locator(this.aov_subtitle)).toHaveText("Jumlah rata - rata nominal pertransaksi yang ada di tokomu.");
    await expect(this.page.locator(this.aov_title)).toBeVisible();
    await expect(this.page.locator(this.aov_title)).toHaveText("/ transaksi");
}

async verifyNominalTransactionWithSpecificValue(value){
    value = await value.toString();
    await expect(this.page.locator(this.aov_title)).toHaveText("Nominal Transaksi");
    await expect(this.page.locator(this.aov_subtitle)).toHaveText("Jumlah rata - rata nominal pertransaksi yang ada di tokomu.");
    await expect(this.page.locator(this.aov_title)).toHaveText(value);
    await expect(this.page.locator(this.aov_title)).toHaveText("/ transaksi");
}

async verifyOrderFrequenciesDataVisible(){
    const x_label = ['1x','2x','3x','>4x'];
    await expect(this.page.locator(this.order_frequency_title)).toHaveText("Frekuensi Pembelian");
    await expect(this.page.locator(this.order_frequency_subtitle)).toHaveText("Jumlah pembelian dari transaksi yang telah dilakukan pelanggan.");
    for (var i = 0; i < 4; i++){
        await expect(this.page.locator(this.order_frequency_bar_chart).nth(i)).toBeVisible();
        await expect(this.page.locator(this.order_frequency_bar_chart_value).nth(i)).toBeVisible();
        await expect(this.page.locator(this.order_frequency_bar_chart_x_label).nth(i)).toHaveText(x_label[i]);
    }
}

async verifyOrderFrequenciesDataSpecificValue(frequencies){
    await expect(this.page.locator(this.order_frequency_title)).toHaveText("Frekuensi Pembelian");
    await expect(this.page.locator(this.order_frequency_subtitle)).toHaveText("Jumlah pembelian dari transaksi yang telah dilakukan pelanggan.");
    for (var i = 0; i < 4; i++){
        await expect(this.page.locator(this.order_frequency_bar_chart).nth(i)).toBeVisible();
        await expect(this.page.locator(this.order_frequency_bar_chart_value).nth(i)).toHaveText(frequencies[i][1]);
        await expect(this.page.locator(this.order_frequency_bar_chart_x_label).nth(i)).toHaveText(frequencies[i][0]);
    }
}

async verifyGenderDataVisible(){
    const legend = ['Wanita','Pria','Tidak Diketahui'];
    await expect(this.page.locator(this.gender_title)).toHaveText("Jenis Kelamin");
    await expect(this.page.locator(this.gender_subtitle)).toHaveText("Persentase informasi jenis kelamin pelanggan yang bertransaksi di tokomu.");
    for (var i = 0; i < 3; i++){
        await expect(this.page.locator(this.gender_pie_chart).nth(i)).toBeVisible();
        await expect(this.page.locator(this.gender_pie_chart_value).nth(i)).toBeVisible();
        await expect(this.page.locator(this.gender_pie_chart_label).nth(i)).toHaveText(legend[i]);
    }
}

async verifyGenderDataSpecificValue(gender){
    await expect(this.page.locator(this.gender_title)).toHaveText("Jenis Kelamin");
    await expect(this.page.locator(this.gender_subtitle)).toHaveText("Persentase informasi jenis kelamin pelanggan yang bertransaksi di tokomu.");
    for (var i = 0; i < 3; i++){
        await expect(this.page.locator(this.gender_pie_chart).nth(i)).toBeVisible();
        await expect(this.page.locator(this.gender_pie_chart_value).nth(i)).toHaveText(gender[i][1]);
        await expect(this.page.locator(this.gender_pie_chart_label).nth(i)).toHaveText(gender[i][0]);
    }
}

async verifyFooterData(){
    await expect(this.page.locator(this.gender_empty_data_placeholder_title)).not.toHaveText("Keterangan: Data dihitung berdasarkan 0 transaksi.");
    await expect(this.page.locator(this.gender_empty_data_placeholder_title)).toContainText("Keterangan: Data dihitung berdasarkan");
    await expect(this.page.locator(this.gender_empty_data_placeholder_title)).toContainText("transaksi.");
    await expect(this.page.locator(this.gender_empty_data_placeholder_title)).not.toContainText("0");
    await expect(this.page.locator(this.notes_updated_date_text)).toBeVisible();
}

async setDate(date) {
    // set date
    const start_date = new Date();
    start_date.setDate(start_date.getDate() + date);
    const dd = String(start_date.getDate()).padStart(1, '0');
    const mm = String(start_date.getMonth() + 1).padStart(2, '0');
    const yyyy = start_date.getFullYear();
    const set_date = `${yyyy}/${mm}/${dd}`;
    return set_date
}

async filterByMarketplace(marketplace){
    switch (marketplace) {
        case 'All Marketplace':
            await this.validateCheckboxNotChecked('shopee');
            await this.validateCheckboxNotChecked('tokopedia');
            await this.page.click(this.shopee_checkbox);
            await this.page.click(this.tokopedia_checkbox);
            break;
        case 'Shopee':
            await this.validateCheckboxNotChecked('shopee');
            await this.page.click(this.shopee_checkbox);
            break;
        case 'Tokopedia':
            await this.page.click(this.tokopedia_checkbox);
            await this.validateCheckboxNotChecked('tokopedia');
            break;
        case 'No Marketplace':
            await this.validateCheckboxNotChecked('shopee');
            await this.validateCheckboxNotChecked('tokopedia');
            break;
    }
}

async filterByDate(start_time, end_time){
  // reset date filter
  await this.page.click(this.atur_ulang_filter_button_text);
  // filter by date
  await this.page.fill(this.waktu_mulai_datepicker, start_time);
  await this.page.fill(this.waktu_berakhir_datepicker, end_time);
  await this.page.click(this.terapkan_filter_button);
}

async validateCheckboxNotChecked(checkbox){
    const isSelected = false;
    switch (checkbox) {
        case 'shopee':
            isSelected = await this.page.locator(this.shopee_checkbox).isChecked();
            if (isSelected) {
                await this.page.locator(this.shopee_checkbox).uncheck();
            } else {
                break;
            }
        case 'tokopedia':
            isSelected = await this.page.locator(this.tokopedia_checkbox).isChecked();
            if (isSelected) {
                await this.page.locator(this.tokopedia_checkbox).uncheck();
            } else {
                break;
            }
    }
}

async validateDKIData(data){
    let provinces_name = await this.getProvincesNameInList();
    let index = provinces_name.indexOf("DKI Jakarta");
    // validate location section title
    await expect(this.page.locator(this.lokasi_pelanggan_title)).toHaveText("Lokasi Pelanggan");
    await expect(this.page.locator(this.lokasi_pelanggan_subtitle)).toHaveText("Persebaran lokasi dari pembeli yang bertransaksi di tokomu.");
    // validate DKI Jakarta in Province List
    await expect(this.page.locator(this.provinces_list_text).nth(index)).toHaveText(data.name);
    await expect(this.page.locator(this.provinces_number_of_order_text).nth(index)).toHaveText(data.order);
    // validate DKI Jakarta areas on map view
    await expect(this.page.locator(this.jakarta_raya_maps_area)).toBeVisible();
    await expect(this.page.locator(this.jakarta_raya_maps_area)).toHaveAttribute('class', /bg-blue-B700/);
    await this.page.hover(this.jakarta_raya_maps_area);
    await expect(this.page.locator(this.jakarta_raya_tooltip_info)).toBeVisible();
    await expect(this.page.locator(this.jakarta_raya_tooltip_info)).toContainText('DKI Jakarta');
    await expect(this.page.locator(this.jakarta_raya_tooltip_info)).toContainText('Jumlah: '+data.order);
    // Validate DKI Jakarta Cities Data
    await this.page.click(this.jakarta_raya_maps_area);
    await this.validateDKICitiesData(data);
    await this.page.click(this.back_to_province_button);
}

async validateDKICitiesData(data){
    // validate location section title
    await expect(this.page.locator(this.lokasi_pelanggan_title)).toHaveText("Lokasi Pelanggan");
    await expect(this.page.locator(this.lokasi_pelanggan_subtitle)).toHaveText("Persebaran lokasi dari pembeli yang bertransaksi di tokomu.");
    // validate DKI Jakarta cities list
    let cities_name = await this.getCitiesNameInList();
    let total_cities = data.cities.length;
    for (let i = 0; i < total_province; i++)  {
        let index = cities_name.indexOf(data.cities[i].name);
        await expect(this.page.locator(this.cities_list_text).nth(index)).toHaveText(data.cities[i].name);
        await expect(this.page.locator(this.cities_number_of_order_text).nth(index)).toHaveText(data.cities[cities_name.indexOf(data.cities[i].name)].order);
    }
    // validate DKI Jakarta areas on map view
    await expect(this.page.locator(this.jakarta_barat_maps_area)).toBeVisible();
    await expect(this.page.locator(this.jakarta_pusat_maps_area)).toBeVisible();
    await expect(this.page.locator(this.jakarta_selata_maps_area)).toBeVisible();
    await expect(this.page.locator(this.jakarta_timur_maps_area)).toBeVisible();
    await expect(this.page.locator(this.jakarta_utara_maps_area)).toBeVisible();
    // validate DKI Jakarta cities on map view - Jakarta Barat
    await this.page.hover(this.jakarta_barat_maps_area);
    await expect(this.page.locator(this.jakarta_barat_tooltip_info)).toBeVisible();
    await expect(this.page.locator(this.jakarta_barat_tooltip_info)).toContainText('Jakarta Barat');
    await expect(this.page.locator(this.jakarta_barat_tooltip_info)).toContainText('Jumlah: '+data.cities[cities_name.indexOf('Jakarta Barat')].order);
    // validate DKI Jakarta cities on map view - Jakarta Pusat
    await this.page.hover(this.jakarta_pusat_maps_area);
    await expect(this.page.locator(this.jakarta_pusat_tooltip_info)).toBeVisible();
    await expect(this.page.locator(this.jakarta_pusat_tooltip_info)).toContainText('Jakarta Pusat');
    await expect(this.page.locator(this.jakarta_pusat_tooltip_info)).toContainText('Jumlah: '+data.cities[cities_name.indexOf('Jakarta Pusat')].order);
    // validate DKI Jakarta cities on map view - Jakarta Selatan
    await this.page.hover(this.jakarta_selatan_maps_area);
    await expect(this.page.locator(this.jakarta_selatan_tooltip_info)).toBeVisible();
    await expect(this.page.locator(this.jakarta_selatan_tooltip_info)).toContainText('Jakarta Selatan');
    await expect(this.page.locator(this.jakarta_selatan_tooltip_info)).toContainText('Jumlah: '+data.cities[cities_name.indexOf('Jakarta Selatan')].order);
    // validate DKI Jakarta cities on map view - Jakarta Timur
    await this.page.hover(this.jakarta_timur_maps_area);
    await expect(this.page.locator(this.jakarta_timur_tooltip_info)).toBeVisible();
    await expect(this.page.locator(this.jakarta_timur_tooltip_info)).toContainText('Jakarta Timur');
    await expect(this.page.locator(this.jakarta_timur_tooltip_info)).toContainText('Jumlah: '+data.cities[cities_name.indexOf('Jakarta Timur')].order);
    // validate DKI Jakarta cities on map view - Jakarta Utara
    await this.page.hover(this.jakarta_utara_maps_area);
    await expect(this.page.locator(this.jakarta_utara_tooltip_info)).toBeVisible();
    await expect(this.page.locator(this.jakarta_utara_tooltip_info)).toContainText('Jakarta Utara');
    await expect(this.page.locator(this.jakarta_utara_tooltip_info)).toContainText('Jumlah: '+data.cities[cities_name.indexOf('Jakarta Utara')].order);
}

async validateIndonesiaMapsVisible(){
    // customer location maps area (Indonesia)
    await expect(this.page.locator(this.aceh_maps_area)).toBeVisible();
    await expect(this.page.locator(this.bali_maps_area)).toBeVisible();
    await expect(this.page.locator(this.bangka_belitung_maps_area)).toBeVisible();
    await expect(this.page.locator(this.banten_maps_area)).toBeVisible();
    await expect(this.page.locator(this.bengkulu_maps_area)).toBeVisible();
    await expect(this.page.locator(this.gorontalo_maps_area)).toBeVisible();
    await expect(this.page.locator(this.irian_jaya_barat_maps_area)).toBeVisible();
    await expect(this.page.locator(this.jakarta_raya_maps_area)).toBeVisible();
    await expect(this.page.locator(this.jambi_maps_area)).toBeVisible();
    await expect(this.page.locator(this.jawa_barat_maps_area)).toBeVisible();
    await expect(this.page.locator(this.jawa_tengah_maps_area)).toBeVisible();
    await expect(this.page.locator(this.jawa_timur_maps_area)).toBeVisible();
    await expect(this.page.locator(this.kalimantan_barat_maps_area)).toBeVisible();
    await expect(this.page.locator(this.kalimantan_selatan_maps_area)).toBeVisible();
    await expect(this.page.locator(this.kalimantan_tengah_maps_area)).toBeVisible();
    await expect(this.page.locator(this.kalimantan_timur_maps_area)).toBeVisible();
    await expect(this.page.locator(this.kalimantan_utara_maps_area)).toBeVisible();
    await expect(this.page.locator(this.kepulauan_riau_maps_area)).toBeVisible();
    await expect(this.page.locator(this.lampung_maps_area)).toBeVisible();
    await expect(this.page.locator(this.maluku_utara_maps_area)).toBeVisible();
    await expect(this.page.locator(this.maluku_maps_area)).toBeVisible();
    await expect(this.page.locator(this.nusa_tenggara_barat_maps_area)).toBeVisible();
    await expect(this.page.locator(this.nusa_tenggara_timur_maps_area)).toBeVisible();
    await expect(this.page.locator(this.papua_maps_area)).toBeVisible();
    await expect(this.page.locator(this.riau_maps_area)).toBeVisible();
    await expect(this.page.locator(this.sulawesi_barat_maps_area)).toBeVisible();
    await expect(this.page.locator(this.sulawesi_selatan_maps_area)).toBeVisible();
    await expect(this.page.locator(this.sulawesi_tengah_maps_area)).toBeVisible();
    await expect(this.page.locator(this.sulawesi_tenggara_maps_area)).toBeVisible();
    await expect(this.page.locator(this.sulawesi_utara_maps_area)).toBeVisible();
    await expect(this.page.locator(this.sumatra_barat_maps_area)).toBeVisible();
    await expect(this.page.locator(this.sumatra_selatan_maps_area)).toBeVisible();
    await expect(this.page.locator(this.sumatra_utara_maps_area)).toBeVisible();
    await expect(this.page.locator(this.yogyakarta_maps_area)).toBeVisible();
}

async validateCheckboxNotChecked(checkbox){
    const isSelected = false;
    switch (checkbox) {
        case 'shopee':
            isSelected = await this.page.locator(this.shopee_checkbox).isChecked();
            if (isSelected) {
                await this.page.locator(this.shopee_checkbox).uncheck();
            } else {
                break;
            }
        case 'tokopedia':
            isSelected = await this.page.locator(this.tokopedia_checkbox).isChecked();
            if (isSelected) {
                await this.page.locator(this.tokopedia_checkbox).uncheck();
            } else {
                break;
            }
    }
}
}

module.exports = {CustomerInfographicPage};