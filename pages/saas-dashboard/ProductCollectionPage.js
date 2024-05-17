const { expect } = require("@playwright/test");

class ProductCollectionPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;

        this.create_collection_button = '[data-testid="product-collections__button__add-collection"]';
        this.search_collection = '[data-testid="product-collections__field__search"]';
        this.list_collection_name = '[data-testid="product-collections__text__collection-name"]';
        this.list_collection_product = '[data-testid="product-collections__text__product-title"]';
        this.list_collection_sku = '[data-testid="product-collections__text__product-sku"]';
        this.pilih_action_list_button = '[data-testid="product-collections__button__select-action"]';
        this.ubah_action_collection_list = '[data-testid="product-collections__button__update-collections"]';
        this.delete_action_collection_list = '[data-testid="product-collections__button__delete-action"]';
        this.confirm_delete_collection_popup = '[data-testid="product-collections__confirm-button"]';
        this.cancel_delete_collection_popup = '[data-testid="product-collections__close"]';
        this.search_no_result = '[data-testid="product-collections__text__no-result"]';
        this.total_product_in_collection = '[data-testid="product-collections__text__collection-total-product"]';


        this.snackbar_sucess_add_collection_catalog = '[data-testid="create-product-collection__notification__success"]';
        this.snackbar_sucess_edit_collection_catalog = '[data-testid="edit-product-collection__notification__success"]';
        this.snackbar_sucess_delete_collection_catalog = '[data-testid="product-collections__notification__success-delete"]';
    }

    async goToAddCollection() {
        await this.page.click(this.create_collection_button, { timeout: 10000 });
    }

    async searchCollection (collection_create) {
        await this.page.waitForTimeout(1000); 
        await this.page.fill(this.search_collection ,collection_create.names);
        await this.page.waitForTimeout(1000); 
        await expect(this.page.locator(this.list_collection_name)).toHaveText(collection_create.names);
    }

    async searchEditCollection (collection_edit) {
        await this.page.waitForTimeout(1000); 
        await this.page.fill(this.search_collection ,collection_edit.names);
        await this.page.waitForTimeout(1000); 
        await expect(this.page.locator(this.list_collection_name)).toHaveText(collection_edit.names);
    }
    async searchDeleteCollection (collection_edit) {
        await this.page.waitForTimeout(1000); 
        await this.page.fill(this.search_collection ,collection_edit.names);
        await this.page.waitForTimeout(1000); 
        await expect(this.page.locator(this.search_no_result)).toHaveText('Maaf, tidak ada hasil yang ditampilkan');
    }
    
    async goToEditCollectionPage () {
        await this.page.waitForTimeout(1000); 
        await this.page.click(this.pilih_action_list_button, { timeout: 10000 });
        await this.page.click(this.ubah_action_collection_list, { timeout: 10000 });
    }

    async deleteCollection () {
        await this.page.waitForTimeout(1000); 
        await this.page.click(this.pilih_action_list_button, { timeout: 10000 });
        await this.page.click(this.delete_action_collection_list, { timeout: 10000 });
        await this.page.waitForTimeout(500); 
        await this.page.click(this.confirm_delete_collection_popup, { timeout: 10000 });
        
    }

    async sucessNotificationAddCollectionDisplayed () {
        await this.page.waitForTimeout(500); 
        await expect(this.page.locator(this.snackbar_sucess_add_collection_catalog)).toHaveText('Kategori Produk berhasil ditambahkan!');
    }

    async sucessNotificationEditCollectionDisplayed (collection_edit) {
        await this.page.waitForTimeout(500); 
        await expect(this.page.locator(this.snackbar_sucess_edit_collection_catalog)).toHaveText('Koleksi ' + collection_edit.names + ' berhasil diubah!');
    }

    async sucessNotificationDeleteEditedCollectionDisplayed (collection_edit) {
        await this.page.waitForTimeout(500); 
        await expect(this.page.locator(this.snackbar_sucess_delete_collection_catalog)).toHaveText('Koleksi ' + collection_edit.names + ' berhasil dihapus!');
    }

    async validateNewCollection(collectionData, collection_getdata) {
        await this.page.waitForTimeout(500);
        await expect(this.page.locator(this.list_collection_name)).toHaveText(collectionData.name);
        await expect(this.page.locator(this.list_collection_product)).toHaveText(collection_getdata.productname1+' - '+collection_getdata.productname1);
        await expect(this.page.locator(this.list_collection_sku)).toHaveText(collection_getdata.sku1);

        // ini : 1 sku terpilih vs isi 1 product
        const totalSkuCreate = collection_getdata.totalProduct.replace('SKU terpilih', '').trim();
        var totalProductCollection = await this.page.textContent(this.total_product_in_collection);
        const totalProductCollectionCreate = totalProductCollection.replace(' Produk', '').trim();
        const totalProductCollectionCreatenumber = totalProductCollectionCreate.replace('Isi: ', '').trim();

        console.log(totalSkuCreate);
        console.log(totalProductCollectionCreatenumber)
        expect(totalSkuCreate).toEqual(totalProductCollectionCreatenumber)
    }

  

    

}
module.exports = {ProductCollectionPage};