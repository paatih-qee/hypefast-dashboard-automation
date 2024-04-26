const { expect } = require("@playwright/test");

class VirtualBundling_CreatePage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;

        this.breadcrumb_title = '[data-testid="breadcrumbs"]';
        this.Header_menu_name = '[data-testid="product-bundle__title"]';
        this.basic_info_title ='[data-testid="product-bundle__text__basic-information"]';
        this.add_img_product = '[data-testid="product-bundle__field__product-photo-add-1"]';
        this.image_add_info = '[data-testid="product-bundle__text__media-information-title"]';
        this.name_bundle_field = '[data-testid="product-bundle__field__product-name-value"]';
        this.description_bundle_field = '[data-testid="product-bundle__field__description-value"]';
        this.sku_bundle_field = '[data-testid="product-bundle__field__sku-value"]';
        this.price_bundle_field ='[data-testid="product-bundle__field__price-value"]';
        this.add_product_bundle = '[data-testid="product-bundle__button__bundle-add"]';
        this.simpan_bundle_button = '[data-testid="product-bundle__button__submit"]';
        this.batal_create_bundle_button = '[data-testid="product-bundle__button__cancel"]';

        //message error
        this.error_message_decription_field = '[data-testid="product-bundle__field__description-value__error"]';
        this.error_message_harga_field ='[data-testid="product-bundle__field__price-value__error"]';

        //field to add pict when create
        this.product_photo_add = 'input[type="file"]';

        // popup add prodak
        this.label_Popup_add_product_bundle = '[data-testid="product-bundle__text__choose-sku-popup-title"]';
        this.search_field_popup_add_product_bundle = '[data-testid="product-bundle__field__choose-sku-popup-search"]';
        this.checkbox_product_popup_add_product_bundle = '[data-testid="product-bundle__checkbox__choose-sku-popup-product-checkbox"]';
        this.name_product_popup_add_product_bundle = '[data-testid="product-bundle__text__choose-sku-popup-product-name"]';
        this.sku_product_popup_add_product_bundle = '[data-testid="product-bundle__text__choose-sku-popup-product-sku"]';
        this.stock_product_popup_add_product_bundle ='[data-testid="product-bundle__text__choose-sku-popup-product-total-stock"]';
        this.checkbox_choose_all_popup_add_product_bundle = '[data-testid="product-bundle__checkbox__choose-sku-popup-choose-all"]';
        this.pilih_dan_simpan_popup_add_product_bundle = '[data-testid="create-catalog-melaka-promotion__button__choose-sku-popup-save"]';
        this.label_prodak_terpilih_popup_add_product_bundle = '[data-testid="product-bundle__text__choose-sku-popup-selected-sku-counter"]';
        this.tutup_button_popup_add_product_bundle = '[data-testid="product-bundle__button__choose-sku-popup-close"]';

        // popup error / sucess
        this.popup_sucess_create_bundle = '[data-testid="product-bundle__snackbar__success"]';
        this.popup_fail_create_bundle = '[data-testid="product-bundle__snackbar__error-general"]';
        this.popup_error_duplicate_sku = '[data-testid="product-bundle__snackbar__error-duplicated_sku"]';

        // data after add product
        this.product_name_add_bundling_product = '[data-testid="product-bundle__text__product-title"]';
        this.product_sku_add_bundling_product = '[data-testid="product-bundle__text__product-sku"]';
        this.product_stock_add_bundling_product = '[data-testid="product-bundle__text__product-stock"]';
        this.lowest_stock_add_bundling_product = '[data-testid="product-bundle__text__bundle-quantity-value"]';

    }

    async clickSimpanToValidateSKUSame(){
        //klik simpan
        await this.page.click(this.simpan_bundle_button, { timeout: 10000 });

        //validate sucess popup
        await expect(this.page.locator(this.popup_error_duplicate_sku)).toHaveText('Kode SKU telah dipakai. Silakan ganti dengan Kode SKU lainnya!');
    }

    async clickSimpan(){
        //klik simpan
        await this.page.click(this.simpan_bundle_button, { timeout: 10000 });

        //validate sucess popup
        await expect(this.page.locator(this.popup_sucess_create_bundle)).toHaveText('Produk Virtual Bundling berhasil dibuat!');
    }

    async validatePrice(bundle_data){
        //kalo kurang dari 100 rupiah
        await this.page.fill(this.price_bundle_field, bundle_data.harga);
        await expect(this.page.locator(this.error_message_harga_field)).toHaveText('Rentang harga antara Rp100 - Rp150.000.000.');
        //kalo kosong
        await this.page.fill(this.price_bundle_field,"");
        await expect(this.page.locator(this.error_message_harga_field)).toHaveText('Wajib diisi.');
        //lebih dari 150000000
        await this.page.fill(this.price_bundle_field, "1234567890");
        await expect(this.page.locator(this.error_message_harga_field)).toHaveText('Rentang harga antara Rp100 - Rp150.000.000.');
    }

    async validateDescription(bundle_data){
        //kalo kurang dari 20 karakter
        await this.page.fill(this.description_bundle_field, bundle_data.description);
        await expect(this.page.locator(this.error_message_decription_field)).toHaveText('Harap isi dengan min. 20 dan maks. 3000 karakter.');
        //kalo kosong
        await this.page.fill(this.description_bundle_field,"");
        await expect(this.page.locator(this.error_message_decription_field)).toHaveText('Wajib diisi.');
    }

    async validatProductInputUsing2ProductNonVarian(create_data){
        //validate data yang di add dengan hasilnya
        //prodak pertama
        let product_name_add_bundling_product1 = await this.page.textContent(this.product_name_add_bundling_product+">> nth=0");
        const parts1 = product_name_add_bundling_product1.split("-");
        product_name_add_bundling_product1 = parts1[0].trim();
        console.log(product_name_add_bundling_product1);

        expect(create_data.productname1).toEqual(product_name_add_bundling_product1);  
        expect(create_data.productsku1).toEqual(await this.page.textContent(this.product_sku_add_bundling_product+">> nth=0"));  
        //expect(create_data.productqtt1).toEqual(await this.page.textContent(this.product_stock_add_bundling_product+">> nth=0"));

        //prodak kedua
        let product_name_add_bundling_product2 = await this.page.textContent(this.product_name_add_bundling_product+">> nth=2");
        const parts2 = product_name_add_bundling_product2.split("-");
        product_name_add_bundling_product2 = parts2[0].trim();
        console.log(product_name_add_bundling_product2);

        expect(create_data.productname2).toEqual(product_name_add_bundling_product2);
        expect(create_data.productsku2).toEqual(await this.page.textContent(this.product_sku_add_bundling_product+">> nth=1"));  
        //expect(create_data.productqtt2).toEqual(await this.page.textContent(this.product_stock_add_bundling_product+">> nth=1"));

        // funcion buat dapet stok terendah
        const lowest_stock = Math.min(create_data.productqtt1, create_data.productqtt2);
        console.log('---nilai stock terendah ----')
        console.log(lowest_stock);

        var lowest_stock_add_bundling_product_int = parseInt(await this.page.textContent(this.lowest_stock_add_bundling_product));

        expect(lowest_stock).toEqual(lowest_stock_add_bundling_product_int);
    }

    async addIsiBundleUsing2ProductNonVarian(bundle_product, create_data){
        await this.page.waitForTimeout(1000);
        await this.page.click(this.add_product_bundle, { timeout: 10000 });
        await this.page.waitForTimeout(1000);
        // product 1
        //add
        await this.page.fill(this.search_field_popup_add_product_bundle, bundle_product.product1);
        await this.page.waitForTimeout(1000);
        await this.page.click(this.checkbox_product_popup_add_product_bundle, { timeout: 10000 });
        await this.page.waitForTimeout(1000);
        // validate
        //get data product 1
        var name_product_popup_add_product_bundle1 = await this.page.textContent(this.name_product_popup_add_product_bundle);
        var sku_product_popup_add_product_bundle1 = await this.page.textContent(this.sku_product_popup_add_product_bundle);
        var stock_product_popup_add_product_bundle1 = await this.page.textContent(this.stock_product_popup_add_product_bundle);
            var stock_product_popup_add_product_bundle1_int = parseInt(stock_product_popup_add_product_bundle1.replace(/\D/g, ""));

        create_data.productname1 = name_product_popup_add_product_bundle1;
        create_data.productsku1 = sku_product_popup_add_product_bundle1;
        create_data.productqtt1 = stock_product_popup_add_product_bundle1_int;
        console.log('---data prodak 1----')
        console.log(create_data.productname1);
        console.log(create_data.productsku1);
        console.log(create_data.productqtt1);
        console.log('---------')
        // product 2
        //add
        await this.page.fill(this.search_field_popup_add_product_bundle, bundle_product.product2);
        await this.page.waitForTimeout(2000);
        await this.page.click(this.checkbox_product_popup_add_product_bundle, { timeout: 1000});
        //validate
        //get data product 2
        var name_product_popup_add_product_bundle2 = await this.page.textContent(this.name_product_popup_add_product_bundle);
        var sku_product_popup_add_product_bundle2 = await this.page.textContent(this.sku_product_popup_add_product_bundle);
        var stock_product_popup_add_product_bundle2 = await this.page.textContent(this.stock_product_popup_add_product_bundle);
            var stock_product_popup_add_product_bundle2_int = parseInt(stock_product_popup_add_product_bundle2.replace(/\D/g, ""));

        create_data.productname2 = name_product_popup_add_product_bundle2;
        create_data.productsku2 = sku_product_popup_add_product_bundle2;
        create_data.productqtt2 = stock_product_popup_add_product_bundle2_int;
        console.log('----data prodak 2----')
        console.log(create_data.productname2);
        console.log(create_data.productsku2);
        console.log(create_data.productqtt2);
        console.log('---------')

        // save product to bundle
        await this.page.click(this.pilih_dan_simpan_popup_add_product_bundle, { timeout: 1000});
        await this.page.waitForTimeout(3000);
    }

    async validateVirtualBundlingCreatePage(){
        await this.page.waitForTimeout(1000);
        await expect(this.page.locator(this.Header_menu_name)).toHaveText('Tambah Virtual Bundling');
        await expect(this.page.locator(this.breadcrumb_title+ '>> nth=0')).toHaveText('Produk & Stok');
        await expect(this.page.locator(this.breadcrumb_title+ '>> nth=1')).toHaveText('Virtual Bundling');
        await expect(this.page.locator(this.breadcrumb_title+ '>> nth=2')).toHaveText('Tambah Virtual Bundling');
    }

    async inputHargaBundling(bundle_data){
        await this.page.fill(this.price_bundle_field, bundle_data.harga);
        console.log( bundle_data.harga);
    }

    async inputSKUBundling(bundle_data){
        await this.page.fill(this.sku_bundle_field, bundle_data.SKU);
        console.log( bundle_data.SKU);
    }

    async inputDescriptionBundling(bundle_data){
        await this.page.fill(this.description_bundle_field, bundle_data.description);
        console.log( bundle_data.description);
    }

    async inputNameBundling(bundle_data, name_bundle_create){
        console.log(bundle_data.name);
        const name = bundle_data.name.toString();
        await this.page.fill(this.name_bundle_field, name);
        console.log(name);
        await this.page.waitForTimeout(5000);
        name_bundle_create.names = name;
    }

    async inputImage(){
        await this.page.waitForTimeout(2000);
        await this.page.setInputFiles(this.product_photo_add, './utils/source-files/validimage1.png');
        await this.page.waitForTimeout(5000);
    }
}
module.exports = {VirtualBundling_CreatePage};