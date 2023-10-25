const { expect } = require("@playwright/test");
const { CustomerAnalysisPage } = require("./CustomerAnalysisPage");

class CustomerAnalysis_DemographyPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
    this.parent = new CustomerAnalysisPage(this.page);
    // page title
    this.infografis_pelanggan_page_title = '[data-testid="customer-analysis__title"]';
    // notification bar
    this.notification_seller_academy_text = '[data-testid="demographics__text__notification-message"]';
    this.notification_seller_academy_text_link = '[data-testid="demographics__text-link__to-seller-academy"]';
    // transaction period date filter
    this.waktu_mulai_datepicker = '[data-testid="demographics__datepicker__start-time"]';
    this.waktu_berakhir_datepicker = '[data-testid="demographics__datepicker__end-time"]';
    this.atur_ulang_filter_button_text = '[data-testid="demographics__button__reset-filter"]';
    this.terapkan_filter_button = '[data-testid="demographics__button__apply"]';
    // select marketplace checkbox
    this.shopee_checkbox = '[data-testid="demographics__checkbox____dropdownlist__shopee"]';
    this.tokopedia_checkbox = '[data-testid="demographics__checkbox____dropdownlist__tokopedia"]';
    this.tiktok_checkbox = '[data-testid="demographics__checkbox____dropdownlist__tiktok"]';
    // ---- revamp ---- //
    this.melaka_market_checkbox = '[data-testid="demographics__checkbox____dropdownlist__market"]';
    this.shopify_checkbox = '[data-testid="demographics__checkbox____dropdownlist__shopify"]';
    this.offline_checkbox = '[data-testid="demographics__checkbox____dropdownlist__offline"]';
    // import_button
    this.import_button = '[data-testid="customer-analysis__import__button"]'
    // placeholder text when have no marketplace connection
    this.no_mp_placeholder_heading_text = '[data-testid="demographics__text__no-mp-placeholder-heading-text"]';
    this.no_mp_placeholder_normal_text = '[data-testid="demographics__text__no-mp-placeholder-normal-text"]';
    this.tambah_toko_online_button = '[data-testid="demographics__button__add-marketplace-connection"]';
    // ---- revamp ---- //
    this.no_data_image = '[data-testid="customer-analysis__no-order-data__image"]:visible';
    this.no_data_text = '[data-testid="customer-analysis__no-order-data__description"]';
    this.import_order_data_button = '[data-testid="customer-analysis__no-order-data__import-order__button"]';
    this.add_marketplace_button = '[data-testid="customer-analysis__no-order-data__connect-marketplace__button"]';
    // --  infographic section  -- //
    // customer location section
    this.lokasi_pelanggan_title = '[data-testid="demographics__text__customer-location-title"]';
    this.lokasi_pelanggan_subtitle = '[data-testid="demographics__text__customer-location-subtitle"]';
    this.provinces_list_text = '[data-testid="demographics__text__province-name"]';
    this.provinces_number_of_order_text = '[data-testid="demographics__text__province-number-of-order"]';
    this.cities_list_text = '[data-testid="demographics__text__city-name"]';
    this.cities_number_of_order_text = '[data-testid="demographics__text__city-number-of-order"]';
    this.lokasi_list_empty_data_placeholder_icon = '[data-testid="demographics__text__customer-location-empty-data__no-data__icon"]';
    this.lokasi_list_empty_data_placeholder_title = '[data-testid="demographics__text__customer-location-empty-data__no-data__title"]';
    this.lokasi_list_empty_data_placeholder_desc ='[data-testid="demographics__text__customer-location-empty-data__no-data__description"]';
    this.back_to_province_button = '[data-testid="demographics__button__back-to-province"]';
    // customer location maps area (Indonesia)
    this.aceh_maps_area = '[data-testid="demographics-map-aceh"]';
    this.aceh_tooltip_info = '[data-testid="demographics-map-aceh__tooltip__message"]';
    this.bali_maps_area = '[data-testid="demographics-map-bali"]';
    this.bali_tooltip_info = '[data-testid="demographics-map-bali__tooltip__message"]';
    this.bangka_belitung_maps_area = '[data-testid="demographics-map-bangka_belitung"]';
    this.bangka_belitung_tooltip_info = '[data-testid="demographics-map-bangka_belitung__tooltip__message"]';
    this.banten_maps_area = '[data-testid="demographics-map-banten"]';
    this.banten_tooltip_info = '[data-testid="demographics-map-banten__tooltip__message"]';
    this.bengkulu_maps_area = '[data-testid="demographics-map-bengkulu"]';
    this.bengkulu_tooltip_info = '[data-testid="demographics-map-bengkulu__tooltip__message"]';
    this.gorontalo_maps_area = '[data-testid="demographics-map-gorontalo"]';
    this.gorontalo_tooltip_info = '[data-testid="demographics-map-gorontalo__tooltip__message"]';
    this.irian_jaya_barat_maps_area = '[data-testid="demographics-map-papua_barat"]';
    this.irian_jaya_barat_tooltip_info = '[data-testid="demographics-maps-papua_barat__tooltip__message"]';
    this.jakarta_raya_maps_area = '[data-testid="demographics-map-jakarta_raya"]';
    this.jakarta_raya_tooltip_info = '[data-testid="demographics__maps__Jakarta Raya__tooltip__message"]';
    this.jambi_maps_area = '[data-testid="demographics-map-jambi"]';
    this.jambi_tooltip_info = '[data-testid="demographics-map-jambi__tooltip__message"]';
    this.jawa_barat_maps_area = '[data-testid="demographics-map-jawa_barat"]';
    this.jawa_barat_tooltip_info = '[data-testid="demographics-map-jawa_barat__tooltip__message"]';
    this.jawa_tengah_maps_area = '[data-testid="demographics-map-jawa_tengah"]';
    this.jawa_tengah_tooltip_info = '[data-testid="demographics-map-jawa_tengah__tooltip__message"]';
    this.jawa_timur_maps_area = '[data-testid="demographics-map-jawa_timur"]';
    this.jawa_timur_tooltip_info = '[data-testid="demographics-map-jawa_timur__tooltip__message"]';
    this.kalimantan_barat_maps_area = '[data-testid="demographics-map-kalimantan_barat"]';
    this.kalimantan_barat_tooltip_info = '[data-testid="demographics-map-kalimantan_barat__tooltip__message"]';
    this.kalimantan_selatan_maps_area = '[data-testid="demographics-map-kalimantan_selatan"]';
    this.kalimantan_selatan_tooltip_info = '[data-testid="demographics-map-kalimantan_selatan__tooltip__message"]';
    this.kalimantan_tengah_maps_area = '[data-testid="demographics-map-kalimantan_tengah"]';
    this.kalimantan_tengah_tooltip_info = '[data-testid="demographics-map-kalimantan_tengah__tooltip__message"]';
    this.kalimantan_timur_maps_area = '[data-testid="demographics-map-kalimantan_timur"]';
    this.kalimantan_timur_tooltip_info = '[data-testid="demographics-map-kalimantan_timur__tooltip__message"]';
    this.kalimantan_utara_maps_area = '[data-testid="demographics-map-kalimantan_utara"]';
    this.kalimantan_utara_tooltip_info = '[data-testid="demographics-map-kalimantan_utara__tooltip__message"]';
    this.kepulauan_riau_maps_area = '[data-testid="demographics-map-kepulauan_riau"]';
    this.kepulauan_riau_tooltip_info = '[data-testid="demographics-map-kepulauan_riau__tooltip__message"]';
    this.lampung_maps_area = '[data-testid="demographics-map-lampung"]';
    this.lampung_tooltip_info = '[data-testid="demographics-map-lampung__tooltip__message"]';
    this.maluku_utara_maps_area = '[data-testid="demographics-map-maluku_utara"]';
    this.maluku_utara_tooltip_info = '[data-testid="demographics-map-maluku_utara__tooltip__message"]';
    this.maluku_maps_area = '[data-testid="demographics-map-maluku"]';
    this.maluku_tooltip_info = '[data-testid="demographics-map-maluku__tooltip__message"]';
    this.nusa_tenggara_barat_maps_area = '[data-testid="demographics-map-nusa_tenggara_barat"]';
    this.nusa_tenggara_barat_tooltip_info = '[data-testid="demographics-map-nusa_tenggara_barat__tooltip__message"]';
    this.nusa_tenggara_timur_maps_area = '[data-testid="demographics-map-nusa_tenggara_timur"]';
    this.nusa_tenggara_timur_tooltip_info = '[data-testid="demographics-map-nusa_tenggara_timur__tooltip__message"]';
    this.papua_maps_area = '[data-testid="demographics-map-papua"]';
    this.papua_tooltip_info = '[data-testid="demographics-map-papua__tooltip__message"]';
    this.riau_maps_area = '[data-testid="demographics-map-riau"]';
    this.riau_tooltip_info = '[data-testid="demographics-map-riau__tooltip__message"]';
    this.sulawesi_barat_maps_area = '[data-testid="demographics-map-sulawesi_barat"]';
    this.sulawesi_barat_tooltip_info = '[data-testid="demographics-map-sulawesi_barat__tooltip__message"]';
    this.sulawesi_selatan_maps_area = '[data-testid="demographics-map-sulawesi_selatan"]';
    this.sulawesi_selatan_tooltip_info = '[data-testid="demographics-map-sulawesi_selatan__tooltip__message"]';
    this.sulawesi_tengah_maps_area = '[data-testid="demographics-map-sulawesi_tengah"]';
    this.sulawesi_tengah_tooltip_info = '[data-testid="demographics-map-sulawesi_tengah__tooltip__message"]';
    this.sulawesi_tenggara_maps_area = '[data-testid="demographics-map-sulawesi_tenggara"]';
    this.sulawesi_tenggara_tooltip_info = '[data-testid="demographics-map-sulawesi_tenggara__tooltip__message"]';
    this.sulawesi_utara_maps_area = '[data-testid="demographics-map-sulawesi_utara"]';
    this.sulawesi_utara_tooltip_info = '[data-testid="demographics-map-sulawesi_utara__tooltip__message"]';
    this.sumatra_barat_maps_area = '[data-testid="demographics-map-sumatera_barat"]';
    this.sumarta_barat_tooltip_info = '[data-testid="demographics-map-sumarta-barat__tooltip__message"]';
    this.sumatra_selatan_maps_area = '[data-testid="demographics-map-sumatera_selatan"]';
    this.sumarta_selatan_tooltip_info = '[data-testid="demographics-map-sumarta-selatan__tooltip__message"]';
    this.sumatra_utara_maps_area = '[data-testid="demographics-map-sumatera_utara"]';
    this.sumarta_utara_tooltip_info = '[data-testid="demographics-map-sumarta-utara__tooltip__message"]';
    this.yogyakarta_maps_area = '[data-testid="demographics-map-yogyakarta"]';
    this.yogyakarta_tooltip_info = '[data-testid="demographics-map-yogyakarta__tooltip__message"]';
    // customer location maps area (DKI Jakarta)
    this.jakarta_barat_maps_area = '[data-testid="demographics-map-jakarta_barat"]';
    this.jakarta_barat_tooltip_info = '[data-testid="demographics__maps__Jakarta Barat__tooltip__message"]';
    this.jakarta_pusat_maps_area = '[data-testid="demographics-map-jakarta_pusat"]';
    this.jakarta_pusat_tooltip_info = '[data-testid="demographics__maps__Jakarta Pusat__tooltip__message"]';
    this.jakarta_selatan_maps_area = '[data-testid="demographics-map-jakarta_selatan"]';
    this.jakarta_selatan_tooltip_info = '[data-testid="demographics__maps__Jakarta Selatan__tooltip__message"]';
    this.jakarta_timur_maps_area = '[data-testid="demographics-map-jakarta_timur"]';
    this.jakarta_timur_tooltip_info = '[data-testid="demographics__maps__Jakarta Timur__tooltip__message"]';
    this.jakarta_utara_maps_area = '[data-testid="demographics-map-jakarta_utara"]';
    this.jakarta_utara_tooltip_info = '[data-testid="demographics__maps__Jakarta Utara__tooltip__message"]';
    // customer average order value (AOV) section
    this.aov_title = '[data-testid="demographics__text__aov__title"]';
    this.aov_subtitle = '[data-testid="demographics__text__aov__subtitle"]';
    this.aov_amount_text = '[data-testid="demographics__text__aov__value"]';
    this.aov_per_trx_text = '[data-testid="demographics__text__aov__rate"]';
    this.aov_empty_data_placeholder_icon = '[data-testid="demographics__text__aov-empty-data__no-data__icon"]';
    this.aov_empty_data_placeholder_title = '[data-testid="demographics__text__aov-empty-data__no-data__title"]';
    this.aov_empty_data_placeholder_desc ='[data-testid="demographics__text__aov-empty-data__no-data__description"]';
    // customer gender section
    this.gender_title = '[data-testid="demographics__text__gender__title"]';
    this.gender_subtitle = '[data-testid="demographics__text__gender__subtitle"]';
    this.gender_pie_chart = '.apexcharts-pie-series';
    this.gender_pie_chart_value = 'g.apexcharts-datalabels';
    this.gender_pie_chart_label = '[data-testid="demographics__pie-chart__pie-legend"]> div > span > span';
    this.gender_empty_data_placeholder_icon = '[data-testid="demographics__text__gender-empty-data__no-data__icon"]';
    this.gender_empty_data_placeholder_title = '[data-testid="demographics__text__gender-empty-data__no-data__title"]';
    this.gender_empty_data_placeholder_desc ='[data-testid="demographics__text__gender-empty-data__no-data__description"]';
    // customer order frequency section
    this.order_frequency_title = '[data-testid="demographics__text__order-frequency__title"]';
    this.order_frequency_subtitle = '[data-testid="demographics__text__order-frequency__subtitle"]';
    this.order_frequency_bar_chart = '.apexcharts-bar-area';
    this.order_frequency_x_axis = '.apexcharts-xaxis-label > title';
    this.order_frequency_empty_data_placeholder_icon = '[data-testid="demographics__text__order-frequency-empty-data__no-data__icon"]';
    this.order_frequency_empty_data_placeholder_title = '[data-testid="demographics__text__order-frequency-empty-data__no-data__title"]';
    this.order_frequency_empty_data_placeholder_desc ='[data-testid="demographics__text__order-frequency-empty-data__no-data__description"]';
    // fotter information note section
    this.notes_total_transaction_text = '[data-testid="demographics__text__notes-total-transaction"]';
    this.notes_updated_date_text = '[data-testid="demographics__text__notes-updated-date"]';
    // Snackbars
    this.success_snackbar = '[data-testid="customer-analysis_import_snackbar__success__message"]';
    this.failed_snackbar = '[data-testid="customer-analysis_import__snackbar__failed"]';
}

async verifyHeaderCustomerInfographicPage() {
    // Verify title header on customer infographic page
    await expect(this.page.locator(this.infografis_pelanggan_page_title)).toHaveText("Analisis Pelanggan",{timeout:10000}); // Defect SAAS-4610
}

async verifyHeaderCustomerDemographicPage() {
    await expect(this.page.locator(this.infografis_pelanggan_page_title)).toHaveText("Analisis Pelanggan"); // Defect SAAS-4610
}

async verifyDefaultTransactionPeriodFilter() {
    // Verify start date and end date datepicker default
    await expect(this.page.locator(this.waktu_mulai_datepicker)).toBeVisible();
    await expect(this.page.locator(this.waktu_mulai_datepicker + ' ~ label')).toHaveText("Tanggal mulai");
    await expect(this.page.locator(this.waktu_berakhir_datepicker)).toBeVisible();
    await expect(this.page.locator(this.waktu_berakhir_datepicker + ' ~ label')).toHaveText("Tanggal berakhir");
    // Verify Terapkan button disable when start date and end date field is empty
    await expect(this.page.locator(this.terapkan_filter_button)).toBeDisabled({timeout:3000});
}

async verifyConnectedMarketplaceFilter(...connectedMarketplaces) {
    for (let i = 0; i < connectedMarketplaces.length; i++) {
        switch (connectedMarketplaces[i].toLowerCase()) {
            case ('shopee'):
                await expect(this.page.locator(this.shopee_checkbox)).toBeEnabled({timeout:5000});
                break;
            case ('tokopedia'):
                await expect(this.page.locator(this.tokopedia_checkbox)).toBeEnabled({timeout:5000});
                break;
            case ('tiktok'):
                await expect(this.page.locator(this.tiktok_checkbox)).toBeEnabled({timeout:5000});
                break;
            default:
                throw Error('Please input : shopee, tokopedia, and tiktok');
        }
    }
}

async verifyUnconnectedMarketplaceFilter(...connectedMarketplaces) {
    for (let i = 0; i < connectedMarketplaces.length; i++) {
        switch (connectedMarketplaces[i].toLowerCase()) {
            case ('shopee'):
                await expect(this.page.locator(this.shopee_checkbox)).toBeDisabled();
                break;
            case ('tokopedia'):
                await expect(this.page.locator(this.tokopedia_checkbox)).toBeDisabled();
                break;
            case ('tiktok'):
                await expect(this.page.locator(this.tiktok_checkbox)).toBeDisabled();
                break;
            default:
                throw Error('Please input : shopee, tokopedia, and tiktok');
        }
    }
}

async verifyCustomerInfographicPageWhenNoMarketplaceConnection() {
    var flag = process.env[this.env+'_CUST_ANALYSIS_FLAG'];
    if (flag === 'TRUE'){
        await this.page.waitForSelector(this.add_marketplace_button);
        await this.validateNoFilterByMarketplaceWhenNoData();
        await this.validateNoFilterPeriodWhenNoConnection();
        await expect(this.page.locator(this.no_data_image)).toBeVisible();
        await expect(this.page.locator(this.no_data_text)).toHaveText('Belum ada toko online terkoneksi, sambungkan toko online atau impor data order dari toko online Kamu.');
        await expect(this.page.locator(this.add_marketplace_button)).toHaveText('Koneksi Toko Online');
        await expect(this.page.locator(this.import_order_data_button + ' span')).toHaveText('Impor Data Order')
        await expect(this.page.locator(this.add_marketplace_button)).toBeEnabled();
        await expect(this.page.locator(this.import_order_data_button)).toBeEnabled();
    } else {
        // await this.verifyHeaderCustomerInfographicPage(); Defect SAAS-4610
        await this.verifySellerAcademyTextLink();
        await this.verifyDefaultTransactionPeriodFilter();
        await this.verifyUnconnectedMarketplaceFilter('shopee', 'tokopedia');
        // await this.verifyUnconnectedMarketplaceFilter('shopee', 'tokopedia', 'tiktok'); Commented until Tiktok is released on Staging
        await this.verifyNoMarketplacConnection();
    }
}

async verifyNoMarketplacConnection() {
    await expect(this.page.locator(this.no_mp_placeholder_heading_text)).toHaveText("Belum ada toko online terkoneksi");
    await expect(this.page.locator(this.no_mp_placeholder_normal_text)).toHaveText("Koneksikan toko online untuk menampilkan infografis pembeli tokomu.");
    // Assert Menuju Koneksi Toko Online button
    await expect(this.page.locator(this.tambah_toko_online_button)).toBeEnabled();
}

async hitDirectUrlCustomerInfographic() {
    await this.page.goto(this.url + '/demographics');
    await this.page.waitForTimeout(10000);
    // User redirect to login page
    await expect(this.page).toHaveURL(/.*\/login/);
}

async verifySellerAcademyTextLink() {
    // Verify seller academy text link on customer infographic page
    await this.page.waitForSelector(this.notification_seller_academy_text_link);
    await expect(this.page.locator(this.notification_seller_academy_text)).toHaveText("Demografis pelanggan yang diolah dari data transaksimu.");
    await expect(this.page.locator(this.notification_seller_academy_text_link)).toBeVisible();
    await expect(this.page.locator(this.notification_seller_academy_text_link)).toHaveText("BACA LEBIH LANJUT");
}

async AccessSellerAcademyTextLink() {
    // Verify seller academy text link on customer infographic page
    await this.verifySellerAcademyTextLink();
    await this.page.click(this.notification_seller_academy_text_link);
    await expect(this.page).toHaveURL("https://www.melaka.app/pusat-bantuan-article/dashboard-infografis-pembeli-dari-marketplace");
}

async verifyAllsectionNoOrderData() {
    // Verify no order data all section when user open customer infography
    await this.verifyHeaderCustomerInfographicPage();
    await this.verifySellerAcademyTextLink();
    await this.verifyDefaultTransactionPeriodFilter();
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
    await expect(this.page.locator(this.lokasi_list_empty_data_placeholder_icon)).toBeVisible();
    await expect(this.page.locator(this.lokasi_list_empty_data_placeholder_title)).toHaveText("Tidak ada data");
    await expect(this.page.locator(this.lokasi_list_empty_data_placeholder_desc)).toHaveText("Ubah filtermu untuk menampilkan data.");
}

async assertNominalTransactionValueSectionHaveNoData() {
    // Assert Nominal Transaction Value section
    await expect(this.page.locator(this.aov_title)).toHaveText("Nominal Transaksi");
    await expect(this.page.locator(this.aov_subtitle)).toHaveText("Jumlah rata - rata nominal pertransaksi yang ada di tokomu.");
    await expect(this.page.locator(this.aov_empty_data_placeholder_icon)).toBeVisible();
    await expect(this.page.locator(this.aov_empty_data_placeholder_title)).toHaveText("Tidak ada data");
    await expect(this.page.locator(this.aov_empty_data_placeholder_desc)).toHaveText("Ubah filtermu untuk menampilkan data.");
}

async assertOrderFrequenciesSectionHaveNoData() {
    // Assert Order Frequencies section
    await expect(this.page.locator(this.order_frequency_title)).toHaveText("Frekuensi Pembelian");
    await expect(this.page.locator(this.order_frequency_subtitle)).toHaveText("Jumlah pembelian dari transaksi yang telah dilakukan pelanggan.");
    await expect(this.page.locator(this.order_frequency_empty_data_placeholder_icon)).toBeVisible();
    await expect(this.page.locator(this.order_frequency_empty_data_placeholder_title)).toHaveText("Tidak ada data");
    await expect(this.page.locator(this.order_frequency_empty_data_placeholder_desc)).toHaveText("Ubah filtermu untuk menampilkan data.");
}

async assertGenderSectionHaveNoData() {
    // Assert Gender section
    await expect(this.page.locator(this.gender_title)).toHaveText("Jenis Kelamin");
    await expect(this.page.locator(this.gender_subtitle)).toHaveText("Persentase informasi jenis kelamin pelanggan yang bertransaksi di tokomu.");
    await expect(this.page.locator(this.gender_empty_data_placeholder_icon)).toBeVisible();
    await expect(this.page.locator(this.gender_empty_data_placeholder_title)).toHaveText("Tidak ada data");
    await expect(this.page.locator(this.gender_empty_data_placeholder_desc)).toHaveText("Ubah filtermu untuk menampilkan data.");
}

async assertFooterSectionWhenHaveNoData() {
    // Assert footer no data
    await expect(this.page.locator(this.notes_total_transaction_text )).toHaveText("Keterangan: Data dihitung berdasarkan 0 transaksi.");
    await expect(this.page.locator(this.notes_updated_date_text)).toContainText("Transaksi terakhir tanggal");
}

async verifyAddMarketplaceConnectionButton(){
    var flag = process.env[this.env+'_CUST_ANALYSIS_FLAG'];
    if (flag === 'TRUE'){
        await this.page.click(this.add_marketplace_button);
        await expect(this.page).toHaveURL(/.\/account\/marketplace-connections/,{timeout:10000})
    } else {
        await this.page.click(this.tambah_toko_online_button);
        await expect(this.page).toHaveURL(/.\/account\/marketplace-connections/,{timeout:10000})
    }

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
    let str = '';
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
    await expect(this.page.locator(this.aov_amount_text)).toBeVisible();
    await expect(this.page.locator(this.aov_per_trx_text)).toHaveText("/ transaksi");
}

async verifyNominalTransactionWithSpecificValue(value){
    value = await value.toString();
    await expect(this.page.locator(this.aov_title)).toHaveText("Nominal Transaksi");
    await expect(this.page.locator(this.aov_subtitle)).toHaveText("Jumlah rata - rata nominal pertransaksi yang ada di tokomu.");
    await expect(this.page.locator(this.aov_amount_text)).toHaveText(value);
    await expect(this.page.locator(this.aov_per_trx_text)).toHaveText("/ transaksi");
}

async verifyOrderFrequenciesDataVisible(){
    const x_label = ['1x','2x','3x','>3x'];
    await expect(this.page.locator(this.order_frequency_title)).toHaveText("Frekuensi Pembelian");
    await expect(this.page.locator(this.order_frequency_subtitle)).toHaveText("Jumlah pembelian dari transaksi yang telah dilakukan pelanggan.");
    for (var i = 0; i <4; i++){
        await expect(this.page.locator(this.order_frequency_bar_chart).nth(i)).toBeDefined();
        await expect(this.page.locator(this.order_frequency_x_axis).nth(i)).toHaveText(x_label[i]);
    }
}

async verifyOrderFrequenciesDataSpecificValue(frequencies){
    const x_label = ['1x','2x','3x','>3x'];
    await expect(this.page.locator(this.order_frequency_title)).toHaveText("Frekuensi Pembelian");
    await expect(this.page.locator(this.order_frequency_subtitle)).toHaveText("Jumlah pembelian dari transaksi yang telah dilakukan pelanggan.");
    for (var i = 0; i < 4; i++){
        await expect(this.page.locator(this.order_frequency_bar_chart).nth(i)).toBeDefined();
        await expect(this.page.locator(`[val=${frequencies[i][1]}]`).nth(i)).toBeDefined;
        await expect(this.page.locator(this.order_frequency_x_axis).nth(i)).toHaveText(x_label[i]);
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
        await expect(this.page.locator(this.gender_pie_chart_value).nth(i+1)).toHaveText(gender[i][1]);
        await expect(this.page.locator(this.gender_pie_chart_label).nth(i)).toHaveText(gender[i][0]);
    }
}

async verifyFooterData(){
    await expect(this.page.locator(this.notes_total_transaction_text)).not.toHaveText("Keterangan: Data dihitung berdasarkan 0 transaksi.");
    await expect(this.page.locator(this.notes_total_transaction_text)).toContainText("Keterangan: Data dihitung berdasarkan");
    await expect(this.page.locator(this.notes_total_transaction_text)).toContainText("transaksi.");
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
    console.log('uncheck all marketplace');
    await this.validateCheckboxNotChecked('shopee');
    await this.validateCheckboxNotChecked('tokopedia');
    await this.validateCheckboxNotChecked('tiktok');
    await this.validateCheckboxNotChecked('melaka_market');
    await this.validateCheckboxNotChecked('shopify');
    await this.validateCheckboxNotChecked('offline');
    switch (marketplace.toLowerCase()) {
        case 'all':
            await this.page.click(this.shopee_checkbox);
            await this.page.click(this.tokopedia_checkbox);
            await this.page.click(this.tiktok_checkbox);
            await this.page.click(this.melaka_market_checkbox);
            await this.page.click(this.shopify_checkbox);
            await this.page.click(this.offline_checkbox);
            await this.page.waitForTimeout(5000);
            break;
        case 'shopee':
            await this.page.click(this.shopee_checkbox);
            await this.page.waitForTimeout(5000);
            break;
        case 'tokopedia':
            await this.page.click(this.tokopedia_checkbox);
            await this.page.waitForTimeout(5000);
            break;
        case 'tiktok':
            await this.page.click(this.tiktok_checkbox);
            await this.page.waitForTimeout(5000);
            break;
        case 'no marketplace':
            console.log('all marketplace already uncheck');
            await this.page.waitForTimeout(5000);
            break;
    }
}

async filterByDate(start_time, end_time){
  // filter by date
  await this.page.fill(this.waktu_mulai_datepicker, start_time);
  await this.page.fill(this.waktu_berakhir_datepicker, end_time);
  await this.page.waitForTimeout(2000);
  await this.page.click(this.terapkan_filter_button);
}

async resetFilter(){
  // reset filter by date
  await this.page.waitForSelector(this.atur_ulang_filter_button_text);
  await this.page.click(this.atur_ulang_filter_button_text);
}

async validateCheckboxNotChecked(checkbox){
    let isSelected = false;
    switch (checkbox.toLowerCase()) {
        case 'shopee':
            isSelected = await this.page.locator(this.shopee_checkbox).isChecked();
            if (isSelected) {
                await this.page.locator(this.shopee_checkbox).uncheck();
            }
            break;
        case 'tokopedia':
            isSelected = await this.page.locator(this.tokopedia_checkbox).isChecked();
            if (isSelected) {
                await this.page.locator(this.tokopedia_checkbox).uncheck();
            }
            break;
        case 'tiktok':
            isSelected = await this.page.locator(this.tiktok_checkbox).isChecked();
            if (isSelected) {
                await this.page.locator(this.tiktok_checkbox).uncheck();
            }
            break;
        case 'melaka_market':
            isSelected = await this.page.locator(this.melaka_market_checkbox).isChecked();
            if (isSelected) {
                await this.page.locator(this.melaka_market_checkbox).uncheck();
            }
            break;
        case 'shopify':
            isSelected = await this.page.locator(this.shopify_checkbox).isChecked();
            if (isSelected) {
                await this.page.locator(this.shopify_checkbox).uncheck();
            }
            break;
        case 'offline':
            isSelected = await this.page.locator(this.offline_checkbox).isChecked();
            if (isSelected) {
                await this.page.locator(this.offline_checkbox).uncheck();
            }
            break;
    }
}

async validateDKIData(data){
    let provinces_name = await this.getProvincesNameInList();
    let index = provinces_name.indexOf("DKI JAKARTA");
    // validate location section title
    await expect(this.page.locator(this.lokasi_pelanggan_title)).toHaveText("Lokasi Pelanggan");
    await expect(this.page.locator(this.lokasi_pelanggan_subtitle)).toHaveText("Persebaran lokasi dari pembeli yang bertransaksi di tokomu.");
    // validate DKI Jakarta in Province List
    await expect(this.page.locator(this.provinces_list_text).nth(index)).toHaveText(data.name);
    await expect(this.page.locator(this.provinces_number_of_order_text).nth(index)).toHaveText(data.order);
    // validate DKI Jakarta areas on map view -> Need to wait maps
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.jakarta_raya_maps_area)).toBeVisible();
    await expect(this.page.locator(this.jakarta_raya_maps_area)).toHaveAttribute('fill', /#1154D0/);
    try {
        await this.page.hover(this.jakarta_raya_maps_area,{force:true});
        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.jakarta_raya_tooltip_info)).toBeVisible();
        await expect(this.page.locator(this.jakarta_raya_tooltip_info)).toContainText('Jakarta Raya');
        await expect(this.page.locator(this.jakarta_raya_tooltip_info)).toContainText('Jumlah: ' + await data.order);
    } catch (error) {
        console.log('not hovering elements');
    }
    //validate DKI Jakarta Cities Data
    await this.page.click(this.jakarta_raya_maps_area);
    await this.validateDKICitiesData(data);
    await this.page.click(this.back_to_province_button);
    await this.page.click(this.provinces_number_of_order_text + ">> nth=" + index);
    await this.validateDKICitiesData(data);
    await this.page.click(this.back_to_province_button);
}

async validateDKICitiesData(data){
    var tooltip_shown = false;
    // validate location section title
    await expect(this.page.locator(this.lokasi_pelanggan_title)).toHaveText("Lokasi Pelanggan");
    await expect(this.page.locator(this.lokasi_pelanggan_subtitle)).toHaveText("Persebaran lokasi dari pembeli yang bertransaksi di tokomu.");
    // validate DKI Jakarta cities list
    let cities_name = await this.getCitiesNameInList();
    let total_cities = cities_name.length;
    for (let i = 0; i < total_cities; i++)  {
        let index = cities_name.indexOf(data.cities[i].name);
        await expect(this.page.locator(this.cities_list_text).nth(index)).toHaveText(data.cities[i].name);
        await expect(this.page.locator(this.cities_number_of_order_text).nth(index)).toHaveText(await data.cities[cities_name.indexOf(data.cities[i].name)].order);
    }
    // validate DKI Jakarta areas on map view
    await expect(this.page.locator(this.jakarta_barat_maps_area)).toBeVisible();
    await expect(this.page.locator(this.jakarta_pusat_maps_area)).toBeVisible();
    await expect(this.page.locator(this.jakarta_selatan_maps_area)).toBeVisible();
    await expect(this.page.locator(this.jakarta_timur_maps_area)).toBeVisible();
    await expect(this.page.locator(this.jakarta_utara_maps_area)).toBeVisible();
    // validate DKI Jakarta cities on map view - Jakarta Barat
    await this.page.locator(this.jakarta_barat_maps_area).click();
    await this.page.hover(this.jakarta_barat_maps_area);
    await this.page.waitForSelector(this.jakarta_barat_tooltip_info);
    await expect(this.page.locator(this.jakarta_barat_tooltip_info)).toBeVisible();
    await expect(this.page.locator(this.jakarta_barat_tooltip_info)).toContainText('Jakarta Barat');
    await expect(this.page.locator(this.jakarta_barat_tooltip_info)).toContainText('Jumlah: '+ await data.cities[2].order);
    // validate DKI Jakarta cities on map view - Jakarta Timur
    await this.page.locator(this.jakarta_timur_maps_area).click();
    await this.page.hover(this.jakarta_timur_maps_area);
    tooltip_shown = await this.page.waitForSelector(this.jakarta_timur_tooltip_info);
    for (var i = 0; i<3; i++){
        if (tooltip_shown === false ){
            await this.page.hover(this.jakarta_timur_maps_area);
            tooltip_shown = await this.page.waitForSelector(this.jakarta_timur_tooltip_info);
        } else {
            break;
        }
    }
    await this.page.waitForSelector(this.jakarta_timur_tooltip_info);
    await expect(this.page.locator(this.jakarta_timur_tooltip_info)).toBeVisible();
    await expect(this.page.locator(this.jakarta_timur_tooltip_info)).toContainText('Jakarta Timur');
    await expect(this.page.locator(this.jakarta_timur_tooltip_info)).toContainText('Jumlah: '+ await data.cities[3].order);
    // validate DKI Jakarta cities on map view - Jakarta Utara
    await this.page.locator(this.jakarta_utara_maps_area).click();
    await this.page.hover(this.jakarta_utara_maps_area);
    tooltip_shown = await this.page.waitForSelector(this.jakarta_utara_tooltip_info);
    for (var i = 0; i<3; i++){
        if (tooltip_shown === false ){
            await this.page.hover(this.jakarta_utara_maps_area);
            tooltip_shown = await this.page.waitForSelector(this.jakarta_utara_tooltip_info);
        } else {
            break;
        }
    }
    await expect(this.page.locator(this.jakarta_utara_tooltip_info)).toBeVisible();
    await expect(this.page.locator(this.jakarta_utara_tooltip_info)).toContainText('Jakarta Utara');
    await expect(this.page.locator(this.jakarta_utara_tooltip_info)).toContainText('Jumlah: '+ await data.cities[4].order);
    // validate DKI Jakarta cities on map view - Jakarta Selatan
    await this.page.locator(this.jakarta_selatan_maps_area).click();
    await this.page.hover(this.jakarta_selatan_maps_area);
    tooltip_shown = await this.page.waitForSelector(this.jakarta_selatan_tooltip_info);
    for (var i = 0; i<3; i++){
        if (tooltip_shown === false ){
            await this.page.hover(this.jakarta_selatan_maps_area);
            tooltip_shown = await this.page.waitForSelector(this.jakarta_selatan_tooltip_info);
        } else {
            break;
        }
    }
    await expect(this.page.locator(this.jakarta_selatan_tooltip_info)).toBeVisible();
    await expect(this.page.locator(this.jakarta_selatan_tooltip_info)).toContainText('Jakarta Selatan');
    await expect(this.page.locator(this.jakarta_selatan_tooltip_info)).toContainText('Jumlah: '+ await data.cities[1].order);
    //validate DKI Jakarta cities on map view - Jakarta Pusat
    await this.page.locator(this.jakarta_pusat_maps_area).click();
    await this.page.hover(this.jakarta_pusat_maps_area);
    await this.page.waitForSelector(this.jakarta_pusat_tooltip_info);
    await expect(this.page.locator(this.jakarta_pusat_tooltip_info)).toBeVisible();
    await expect(this.page.locator(this.jakarta_pusat_tooltip_info)).toContainText('Jakarta Pusat');
    await expect(this.page.locator(this.jakarta_pusat_tooltip_info)).toContainText('Jumlah: '+ await data.cities[0].order);
}

async validateIndonesiaMapsVisible(){
    // customer location maps area (Indonesia)
    await this.page.waitForSelector(this.bangka_belitung_maps_area);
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

async clickImportButton(){
    await this.page.click(this.import_button);
}

async validateNoFilterByMarketplaceWhenNoData(){
    await this.validateNoFilterPeriodWhenNoConnection();
    await expect(this.page.locator(this.shopee_checkbox)).not.toBeVisible();
    await expect(this.page.locator(this.tokopedia_checkbox)).not.toBeVisible();
    await expect(this.page.locator(this.tiktok_checkbox)).not.toBeVisible();
    await expect(this.page.locator(this.melaka_market_checkbox)).not.toBeVisible();
    await expect(this.page.locator(this.shopify_checkbox)).not.toBeVisible();
    await expect(this.page.locator(this.offline_checkbox)).not.toBeVisible();
}

async validateDefaultFilterByMarketplaceWhenHasConnection(){
    await expect(this.page.locator(this.shopee_checkbox)).toBeVisible();
    await expect(this.page.locator(this.tokopedia_checkbox)).toBeVisible();
    await expect(this.page.locator(this.tiktok_checkbox)).toBeVisible();
    await expect(this.page.locator(this.melaka_market_checkbox)).toBeVisible();
    await expect(this.page.locator(this.shopify_checkbox)).toBeVisible();
    await expect(this.page.locator(this.offline_checkbox)).toBeVisible();
}

async validateNoFilterPeriodWhenNoConnection() {
    await expect(this.page.locator(this.waktu_mulai_datepicker)).not.toBeVisible();
    await expect(this.page.locator(this.waktu_berakhir_datepicker)).not.toBeVisible();
    await expect(this.page.locator(this.terapkan_filter_button)).not.toBeVisible();
}

async validateNoCustomerData(){
    await this.page.waitForSelector(this.import_order_data_button);
    await expect(this.page.locator(this.no_data_image)).toBeVisible();
    await expect(this.page.locator(this.no_data_text)).toHaveText('Belum ada data order, mulai berjualan atau impor data order dari toko online Kamu.');
    await expect(this.page.locator(this.import_order_data_button + ' span')).toHaveText('Impor Data Order')
    await expect(this.page.locator(this.add_marketplace_button)).not.toBeVisible();
    await expect(this.page.locator(this.import_order_data_button)).toBeEnabled();
}

async validateUploadSuccess(){
    await this.page.waitForSelector(this.success_snackbar);
    await expect(this.page.locator(this.success_snackbar)).toHaveText('Impor data order berhasil!');
    await this.page.waitForTimeout(5000);
}

async getDemographicProvinceOrder(){
    await this.page.locator(this.provinces_number_of_order_text).first().toBeVisible();
    let totalCust = 0;
    for (let i = 0; i < await this.page.locator(this.provinces_number_of_order_text).count(); i++){
        totalCust += parseInt(await this.page.textContent(this.provinces_number_of_order_text));
    }
    return totalCust;
}

async goToCustomerAnalysis(){
    const pageUrl = this.url + '/customer-analysis';
    await this.page.goto(pageUrl,{waitUntil:"domcontentloaded", timeout:15000});
}

}

module.exports = {CustomerAnalysis_DemographyPage};