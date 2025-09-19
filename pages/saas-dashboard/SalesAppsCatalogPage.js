const { expect } = require("@playwright/test");

class salesAppsCatalogPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];

        this.catalog_list = '[data-testid="catalog-gallery__list"]';
    }

    async verifyCatalogDisplayedInSalesApps(catalog_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP verifyCatalogDisplayedInSalesApps-----");
        console.log("=========================================");

        await this.page.waitForSelector(this.catalog_list, { state: 'visible' });
        const catalog_name_in_list = await this.page.textContent(this.catalog_list + '>> nth=0');
        expect(catalog_name_in_list).toEqual(catalog_data.catalog_name);
        console.log("The catalog " + catalog_data.catalog_name + " is displayed in sales apps");
    }
}

module.exports = {salesAppsCatalogPage};