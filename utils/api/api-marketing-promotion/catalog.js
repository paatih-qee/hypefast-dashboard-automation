const { expect } = require("@playwright/test");

class CatalogAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getAllCatalogList(cookies){
    let endpoint = '/catalogs';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    // assertion
    expect.soft(response.status()).toEqual(200);
    return apiResponse
}

async filterCatalogByCatalogName(cookies, catalog_name, catalog_url) {
    let response = await this.getAllCatalogList(cookies);
    let get_spesific_catalog = response.data.catalogs.filter((catalog_list) => catalog_list.name === catalog_name);
    let url_slug = get_spesific_catalog[0].url_slug
    catalog_url.url = (process.env[env+'_SAAS_LANDINGPAGE_URL'])+'/catalog/'+url_slug;
}

}
module.exports = {CatalogAPI};