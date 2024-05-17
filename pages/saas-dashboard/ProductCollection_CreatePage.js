const { expect } = require("@playwright/test");

class ProductCollection_CreatePage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;

        this.collection_name_field = '[data-testid="create-product-collection__input-value__collection-name"]';
        this.add_sku_button = '[data-testid="create-product-collection__button__add-product"]';
        this.kembali_button = '[data-testid="create-product-collection__button__cancel"]';
        this.simpan_koleksi = '[data-testid="create-product-collection__button__submit"]';
        this.check_box_product_List = 'data-testid="create-product-collection__checkbox"]';
        this.delete_product_list = '[data-testid="create-product-collection__button__delete-sku-product"]';
        this.name_product_list = '[data-testid="create-product-collection__text__sku-product-list-variant-name"]';
        this.sku_product_list = '[data-testid="create-product-collection__text__sku-product-list-variant-sku"]';
        this.harga_product_list = '[data-testid="create-product-collection__text__sku-product-list-variant-price"]';
        this.sku_terpilih_info_list = '[data-testid="create-product-collection__text__sku-product-list-counter"]';
        this.total_product_terpilih_create_page = '[data-testid="create-product-collection__text__product-list-counter"]';

        //popup add sku list product
        this.search_product_add_product_popup = '[data-testid="create-product-collection__field__choose-sku-popup-search"]';
        this.check_box_pilih_semua_add_product_popup = '[data-testid="create-product-collection__checkbox__choose-sku-popup-choose-all"]';
        this.check_box_list_product_add_product_popup = '[data-testid="create-product-collection__checkbox__choose-sku-popup-product-checkbox"]';
        this.name_product_list_add_product_popup = '[data-testid="create-product-collection__text__choose-sku-popup-product-name"]';
        this.sku_product_list_add_product_popup = '[data-testid="create-product-collection__text__choose-sku-popup-product-sku"]';
        this.stock_product_list_add_product_popup = '[data-testid="create-product-collection__text__choose-sku-popup-product-total-stock"]';
        this.total_sku_terpilih_info_add_product_popup = '[data-testid="create-product-collection__text__choose-sku-popup-selected-sku-counter"]';
        this.pilih_dan_simpan_button_add_product_popup = '[data-testid="create-catalog-melaka-promotion__button__choose-sku-popup-save"]';
        this.tutup_button_add_product_popup = '[data-testid="create-product-collection__button__choose-sku-popup-close"]';
   
    }

    async inputCollectionName(collectionData, collection_create) {
        console.log(collectionData.name);
        const name = collectionData.name.toString();
        console.log(name);
        collection_create.names = name;
        
        await this.page.fill(this.collection_name_field, name );
    }

    async addProduct1(collectionData, collection_getdata) {
        await this.page.click(this.add_sku_button, { timeout: 10000 });
        await this.page.waitForTimeout(1500); 
        await this.page.fill(this.search_product_add_product_popup ,collectionData.product);
        await this.page.waitForTimeout(1000); 
        await this.page.click(this.check_box_list_product_add_product_popup, { timeout: 10000});
        //ambil data prodak yang di pilih 
        var product_name1 = await this.page.textContent(this.name_product_list_add_product_popup);
        var product_sku1 = await this.page.textContent(this.sku_product_list_add_product_popup);
        await this.page.click(this.pilih_dan_simpan_button_add_product_popup, { timeout: 10000});
        collection_getdata.productname1 = product_name1;
        collection_getdata.sku1 = product_sku1;
    }


    async validateDataProduct1(collection_getdata){
        await this.page.waitForTimeout(1000); 
        await expect(this.page.locator(this.name_product_list)).toHaveText(collection_getdata.productname1+' - '+collection_getdata.productname1);
        await expect(this.page.locator(this.sku_product_list)).toHaveText(collection_getdata.sku1);
        var totalProduct = await this.page.textContent(this.total_product_terpilih_create_page);        
        collection_getdata.totalProduct = totalProduct;
    }

    async simpanCollection() {
        await this.page.click(this.simpan_koleksi, { timeout: 10000 });
    }

}
module.exports = {ProductCollection_CreatePage};