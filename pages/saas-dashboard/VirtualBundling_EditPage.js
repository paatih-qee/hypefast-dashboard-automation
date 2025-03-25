const { expect } = require("@playwright/test");

class VirtualBundling_EditPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;

        this.breadcrumb_title = '[data-testid="breadcrumbs"]';
        this.Header_menu_name = '[data-testid="edit-product-bundle__title"]';
        this.basic_info_title ='[data-testid="edit-product-bundle__text__basic-information"]';
        this.add_img_product = '[data-testid="edit-product-bundle__field__product-photo-add-1"]';
        this.image_add_info = '[data-testid="edit-product-bundle__text__media-information-title"]';
        this.name_bundle_field = '[data-testid="edit-product-bundle__field__product-name-value"]';
        this.description_bundle_field = '[data-testid="edit-product-bundle__field__description-value"]';
        this.sku_bundle_field = '[data-testid="edit-product-bundle__field__sku-value"]';
        this.price_bundle_field ='[data-testid="edit-product-bundle__field__price-value"]';
        this.add_product_bundle = '[data-testid="edit-product-bundle__button__bundle-add"]';
        this.simpan_bundle_button = '[data-testid="edit-product-bundle__button__submit"]';
        this.batal_create_bundle_button = '[data-testid="edit-product-bundle__button__cancel"]';

        //message error
        this.error_message_decription_field = '[data-testid="edit-product-bundle__field__description-value__error"]';
        this.error_message_harga_field ='[data-testid="edit-product-bundle__field__price-value__error"]';

        //field to add pict when create
        this.product_photo_add = 'input[type="file"]';

        // popup add prodak
        this.label_Popup_add_product_bundle = '[data-testid="edit-product-bundle__text__choose-sku-popup-title"]';
        this.search_field_popup_add_product_bundle = '[data-testid="edit-product-bundle__field__choose-sku-popup-search"]';
        this.checkbox_product_popup_add_product_bundle = '[data-testid="edit-product-bundle__checkbox__choose-sku-popup-product-checkbox"]';
        this.name_product_popup_add_product_bundle = '[data-testid="edit-product-bundle__text__choose-sku-popup-product-name"]';
        this.sku_product_popup_add_product_bundle = '[data-testid="edit-product-bundle__text__choose-sku-popup-product-sku"]';
        this.stock_product_popup_add_product_bundle ='[data-testid="edit-product-bundle__text__choose-sku-popup-product-total-stock"]';
        this.checkbox_choose_all_popup_add_product_bundle = '[data-testid="edit-product-bundle__checkbox__choose-sku-popup-choose-all"]';
        this.pilih_dan_simpan_popup_add_product_bundle = '[data-testid="create-catalog-melaka-promotion__button__choose-sku-popup-save"]';
        this.label_prodak_terpilih_popup_add_product_bundle = '[data-testid="edit-product-bundle__text__choose-sku-popup-selected-sku-counter"]';
        this.tutup_button_popup_add_product_bundle = '[data-testid="edit-product-bundle__button__choose-sku-popup-close"]';
        this.img_information = '[data-testid="edit-product-bundle__text__media-information-title"]';

        // popup error / sucess
        this.popup_sucess_create_bundle = '[data-testid="edit-product-bundle__snackbar__success"]';
        this.popup_fail_create_bundle = '[data-testid="edit-product-bundle__snackbar__error-general"]';
        this.popup_error_duplicate_sku = '[data-testid="edit-product-bundle__snackbar__error-duplicated_sku"]';

        // data after add product
        this.product_name_add_bundling_product = '[data-testid="edit-product-bundle__text__product-title"]';
        
        this.product_sku_add_bundling_product = '[data-testid="edit-product-bundle__text__product-sku"]';
        this.product_stock_add_bundling_product = '[data-testid="edit-product-bundle__text__product-stock"]';
        this.lowest_stock_add_bundling_product = '[data-testid="edit-product-bundle__text__bundle-quantity-value"]';
        this.product_delete = '[data-testid="edit-product-bundle__button__delete-product-stock"]';

    }

    async validateVirtualBundlingEditPageWithExistingData(bundle_data){
        await this.page.waitForTimeout(1000);
        await expect(this.page.locator(this.Header_menu_name)).toHaveText('Ubah Virtual Bundling');
        await expect(this.page.locator(this.breadcrumb_title+ '>> nth=0')).toHaveText('Produk & Stok');
        await expect(this.page.locator(this.breadcrumb_title+ '>> nth=1')).toHaveText('Virtual Bundling');
        await expect(this.page.locator(this.breadcrumb_title+ '>> nth=2')).toHaveText('Ubah Virtual Bundling');

        //validate data eksisting before edit
        await this.page.waitForTimeout(1000);

        var Price = await this.page.inputValue(this.price_bundle_field);
        var Price_int = Price.replace(/\D/g, "");
        console.log('---price----')
        console.log(Price_int);
        console.log('---price----')

        var Product1 = await this.page.textContent(this.product_name_add_bundling_product+ '>> nth=0');
        var Product2 = await this.page.textContent(this.product_name_add_bundling_product+ '>> nth=2');
        console.log('---prodak 1----')
        console.log(Product1);
        console.log('---prodak 2----')
        console.log(Product2);     
        
        console.log('---prodak data 1----')
        console.log(bundle_data.Product1);
        console.log('---prodak data 2----')
        console.log(bundle_data.Product2);

        console.log('--- *********** ----')


        if (Product1 == bundle_data.Product1) {
            expect(Product2).toEqual(bundle_data.Product2)
            console.log(Product2 , bundle_data.Product2 )

        }
        else{
            expect(Product1).toEqual(bundle_data.Product2)
            expect(Product2).toEqual(bundle_data.Product1)
            console.log(Product1 , bundle_data.Product2 )
            console.log(Product2 , bundle_data.Product1 )

        }

        await expect(this.page.locator(this.img_information)).toHaveText('Foto Virtual Bundling (1/9) *');
        await expect(this.page.locator(this.name_bundle_field)).toHaveText(bundle_data.name);
        await expect(this.page.locator(this.description_bundle_field)).toHaveText(bundle_data.description);
        await expect(this.page.locator(this.sku_bundle_field)).toHaveText(bundle_data.SKU);
        expect(Price_int).toEqual(bundle_data.harga);
        
    }

    async editNameBundling(bundle_data_edit){
        console.log(bundle_data_edit.name);
        const name = bundle_data_edit.name.toString();
        await this.page.fill(this.name_bundle_field, name);
        console.log(name);
        await this.page.waitForTimeout(3000);
    }

    async editDescriptionBundling(bundle_data_edit){
        await this.page.fill(this.description_bundle_field, bundle_data_edit.description);
        await this.page.waitForTimeout(1000);
    }

    async editPriceBundling(bundle_data_edit){
        await this.page.fill(this.price_bundle_field, bundle_data_edit.harga);
        await this.page.waitForTimeout(1000);
    }

    async deleteProductBundling(bundle_data){
        let a = bundle_data.Product1;
        let productdelete = a.split(" - ")[0];

        await this.page.waitForTimeout(1000);
        await this.page.click(this.add_product_bundle, { timeout: 10000 });
        await this.page.waitForTimeout(1000);
      
        await this.page.fill(this.search_field_popup_add_product_bundle,productdelete);
        await this.page.waitForTimeout(3000);
        await this.page.click(this.checkbox_product_popup_add_product_bundle, { timeout: 10000 });
        await this.page.waitForTimeout(1000);

        await this.page.click(this.pilih_dan_simpan_popup_add_product_bundle, { timeout: 1000});

    }

    async deleteFirstBundlingProduct(){
        
        await this.page.click(this.product_delete, { timeout: 10000 });
        await this.page.waitForTimeout(1000);
    }

    async addNewEditBundlingProduct(bundle_data_edit, create_data){
        await this.page.waitForTimeout(1000);
        await this.page.click(this.add_product_bundle, { timeout: 10000 });
        await this.page.waitForTimeout(1000);
        // product 1
        //add
        await this.page.fill(this.search_field_popup_add_product_bundle, bundle_data_edit.Product1);
        await this.page.waitForTimeout(3000);
        await this.page.click(this.checkbox_product_popup_add_product_bundle, { timeout: 10000 });
        await this.page.waitForTimeout(1000);
        // get data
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

        await this.page.click(this.pilih_dan_simpan_popup_add_product_bundle, { timeout: 1000});
        await this.page.waitForTimeout(3000);
    }

    async clickSimpan(){
        //klik simpan
        await this.page.click(this.simpan_bundle_button, { timeout: 10000 });

        //validate sucess popup
        await expect(this.page.locator(this.popup_sucess_create_bundle)).toHaveText('Virtual Bundling berhasil dirubah!');
    }

    async validateVirtualBundlingEditPageWithEditedData(bundle_data_edit, bundle_data){
    //validate data eksisting after edit
    await this.page.waitForTimeout(1000);

    var Product1 = await this.page.textContent(this.product_name_add_bundling_product+ '>> nth=0');
    var Product2 = await this.page.textContent(this.product_name_add_bundling_product+ '>> nth=2');
    console.log('---prodak 1----')
    console.log(Product1);
    console.log('---prodak 2----')
    console.log(Product2);     
    
    let prdk1 = Product1.split(" - ")[0];
    let prdk2 = Product2.split(" - ")[0];
    console.log('---prodak 1 nerf ----')
    console.log(prdk1);
    console.log('---prodak 2 nerf ----')
    console.log(prdk2);    

    
    console.log('---prodak data 1----')
    console.log(bundle_data_edit.Product1);
    console.log('--- *********** ----')

    if (Product1 == bundle_data.Product2) {
        expect(prdk2).toEqual(bundle_data_edit.Product1)
        console.log(Product1 ,Product2 )

    }
    else{
        expect(prdk1).toEqual(bundle_data_edit.Product1)
        expect(prdk2).toEqual(bundle_data.Product2)
        console.log(Product1 , bundle_data_edit.Product1 )
        console.log(Product2 , bundle_data.Product2 )

    }
    
    var Price = await this.page.inputValue(this.price_bundle_field);
        var Price_int = Price.replace(/\D/g, "");
        console.log('---price----')
        console.log(Price_int);
        console.log('---price----')

    await expect(this.page.locator(this.img_information)).toHaveText('Foto Virtual Bundling (1/9) *');
    await expect(this.page.locator(this.name_bundle_field)).toHaveText(bundle_data_edit.name);
    await expect(this.page.locator(this.description_bundle_field)).toHaveText(bundle_data_edit.description);
    await expect(this.page.locator(this.sku_bundle_field)).toHaveText(bundle_data_edit.SKU);
    expect(Price_int).toEqual(bundle_data_edit.harga);
 }

    async resetDataEdit(bundle_data){
        //edit name to be eksisting
        console.log(bundle_data.name);
        const name = bundle_data.name.toString();
        await this.page.fill(this.name_bundle_field, name);
        console.log(name);
        await this.page.waitForTimeout(2000);

        // edit desription
        await this.page.fill(this.description_bundle_field, bundle_data.description);
        await this.page.waitForTimeout(1000);

        //edit harga 
        await this.page.fill(this.price_bundle_field, bundle_data.harga);
        await this.page.waitForTimeout(1000);

        // delete semua list prodaknya
        //delete yang pertama
        await this.page.click(this.product_delete, { timeout: 10000 });
        await this.page.waitForTimeout(1000);
        // delete yang ke dua
        await this.page.click(this.product_delete, { timeout: 10000 });
        await this.page.waitForTimeout(1000);

        await this.page.waitForTimeout(1000);
        await this.page.click(this.add_product_bundle, { timeout: 10000 });
        await this.page.waitForTimeout(1000);
        // product 1
        //add
        const prdk1 = bundle_data.Product1.toString();
        let Prdk1 = prdk1.split(" - ")[0];
        await this.page.fill(this.search_field_popup_add_product_bundle, Prdk1);
        await this.page.waitForTimeout(1000);
        await this.page.click(this.checkbox_product_popup_add_product_bundle, { timeout: 10000 });
        await this.page.waitForTimeout(1000);
        // validate
        //get data product 1
        //var name_product_popup_add_product_bundle1 = await this.page.textContent(this.name_product_popup_add_product_bundle);
        //var sku_product_popup_add_product_bundle1 = await this.page.textContent(this.sku_product_popup_add_product_bundle);
        //var stock_product_popup_add_product_bundle1 = await this.page.textContent(this.stock_product_popup_add_product_bundle);
            //var stock_product_popup_add_product_bundle1_int = parseInt(stock_product_popup_add_product_bundle1.replace(/\D/g, ""));

        //create_data.productname1 = name_product_popup_add_product_bundle1;
        //create_data.productsku1 = sku_product_popup_add_product_bundle1;
        //create_data.productqtt1 = stock_product_popup_add_product_bundle1_int;
        //console.log('---data prodak 1----')
        //console.log(create_data.productname1);
        //console.log(create_data.productsku1);
        //console.log(create_data.productqtt1);
        //console.log('---------')
        // product 2
        //add
        const prdk2 = bundle_data.Product2.toString();
        let Prdk2 = prdk2.split(" - ")[0];
        await this.page.fill(this.search_field_popup_add_product_bundle, Prdk2);
        await this.page.waitForTimeout(5000);
        await this.page.click(this.checkbox_product_popup_add_product_bundle, { timeout: 1000});
        //validate
        //get data product 2
        //var name_product_popup_add_product_bundle2 = await this.page.textContent(this.name_product_popup_add_product_bundle);
        //var sku_product_popup_add_product_bundle2 = await this.page.textContent(this.sku_product_popup_add_product_bundle);
        //var stock_product_popup_add_product_bundle2 = await this.page.textContent(this.stock_product_popup_add_product_bundle);
            //var stock_product_popup_add_product_bundle2_int = parseInt(stock_product_popup_add_product_bundle2.replace(/\D/g, ""));

        //create_data.productname2 = name_product_popup_add_product_bundle2;
        //create_data.productsku2 = sku_product_popup_add_product_bundle2;
        //create_data.productqtt2 = stock_product_popup_add_product_bundle2_int;
        //console.log('----data prodak 2----')
        //console.log(create_data.productname2);
        //console.log(create_data.productsku2);
        //console.log(create_data.productqtt2);
        //console.log('---------')

        // save product to bundle
        await this.page.waitForTimeout(3000);
        await this.page.click(this.pilih_dan_simpan_popup_add_product_bundle, { timeout: 1000});
        await this.page.waitForTimeout(3000);

    }


}
module.exports = {VirtualBundling_EditPage};