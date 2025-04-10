const { expect } = require("@playwright/test");

class ProductCollection_EditPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;

        this.collection_name_field = '[data-testid="edit-product-collection__input-value__collection-name"]';
        this.add_sku_button = '[data-testid="edit-product-collection__button__add-product"]';
        this.kembali_button = '[data-testid="edit-product-collection__button__cancel"]';
        this.simpan_koleksi = '[data-testid="edit-product-collection__button__submit"]';
        this.check_box_product_List = 'data-testid="edit-product-collection__checkbox"]';
        this.delete_product_list = '[data-testid="edit-product-collection__button__delete-sku-product"]';
        this.name_product_list = '[data-testid="edit-product-collection__text__sku-product-list-variant-name"]';
        this.sku_product_list = '[data-testid="edit-product-collection__text__sku-product-list-variant-sku"]';
        this.harga_product_list = '[data-testid="edit-product-collection__text__sku-product-list-variant-price"]';
        this.sku_terpilih_info_list = '[data-testid="edit-product-collection__text__sku-product-list-counter"]';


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

    async editNameCollection(collection_create, collection_edit) {
        await this.page.waitForTimeout(1500); 
        const name1 = collection_create.names.toString();
        const name = name1 + " edit";
        console.log(name);
        collection_edit.names = name;
        
        await this.page.fill(this.collection_name_field, name );
    }

    async addEditProduct(collectionData) {
        await this.page.click(this.add_sku_button, { timeout: 10000 });
        await this.page.waitForTimeout(1500); 
        await this.page.fill(this.search_product_add_product_popup ,collectionData.product);
        await this.page.waitForTimeout(1000); 
        await this.page.click(this.check_box_list_product_add_product_popup, { timeout: 10000});
        await this.page.click(this.pilih_dan_simpan_button_add_product_popup, { timeout: 10000});

    }

    async simpanEditCollection() {
        await this.page.click(this.simpan_koleksi, { timeout: 10000 });
    }

    async validateDataBeforeEditPage(collectionData) {
        await this.page.waitForTimeout(1000); 
        const textFieldHandle = await this.page.$(this.collection_name_field);
        const textFieldValue = await this.page.inputValue(this.collection_name_field)
        console.log('mamamama' + textFieldHandle);
        console.log('ibububububu' + textFieldValue);

        textFieldValue === collectionData.name;
        await expect(this.page.locator(this.name_product_list)).toHaveText(collectionData.product+' - '+collectionData.product);
    }

}
module.exports = {ProductCollection_EditPage};