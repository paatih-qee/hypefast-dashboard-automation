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

async assertSuccessfullyGetCatalogList(catalogListResponse){
    expect(catalogListResponse.status_code).toEqual(200);
    expect(catalogListResponse.message).toEqual('success get catalogs');
}

async assertContentOfCatalogListNotNull(catalogListResponse) {
    expect(catalogListResponse.status_code).not.toEqual(null);
    expect(catalogListResponse.message).not.toEqual(null);
    expect(catalogListResponse.pagination.total_items).not.toEqual(null);
    expect(catalogListResponse.pagination.per_page).not.toEqual(null);
    expect(catalogListResponse.pagination.total_page).not.toEqual(null);
    // Assert list of catalog
    const get_total_catalog = (catalogListResponse.data.catalogs).length;
    for (let y = 0; y < get_total_catalog; y++)  {
        expect(catalogListResponse.data.catalogs[y].id).not.toEqual(null);
        expect(catalogListResponse.data.catalogs[y].name).not.toEqual(null);
        expect(catalogListResponse.data.catalogs[y].active).not.toEqual(null);
        expect(catalogListResponse.data.catalogs[y].view_count).not.toEqual(null);
        expect(catalogListResponse.data.catalogs[y].catalog_items_count).not.toEqual(null);
        expect(catalogListResponse.data.catalogs[y].orders_count).not.toEqual(null);
        expect(catalogListResponse.data.catalogs[y].public_url).not.toEqual(null);
        expect(catalogListResponse.data.catalogs[y].url_slug).not.toEqual(null);
        expect(catalogListResponse.data.catalogs[y].created_at).not.toEqual(null);
    }
}

async assertDataTypeContentOfCatalogList(catalogListResponse) {
    expect(typeof catalogListResponse.status_code).toEqual(typeof Number());
    expect(typeof catalogListResponse.message).toEqual(typeof String());
    expect(typeof catalogListResponse.pagination.total_items).toEqual(typeof Number());
    expect(typeof catalogListResponse.pagination.per_page).toEqual(typeof Number());
    expect(typeof catalogListResponse.pagination.total_page).toEqual(typeof Number());
    // Assert data type list of catalog
    const get_total_catalog = (catalogListResponse.data.catalogs).length;
    for (let y = 0; y < get_total_catalog; y++)  {
        expect(typeof catalogListResponse.data.catalogs[y].id).toEqual(typeof Number());
        expect(typeof catalogListResponse.data.catalogs[y].name).toEqual(typeof String());
        expect(typeof catalogListResponse.data.catalogs[y].active).toEqual(typeof Boolean());
        expect(typeof catalogListResponse.data.catalogs[y].view_count).toEqual(typeof Number());
        expect(typeof catalogListResponse.data.catalogs[y].catalog_items_count).toEqual(typeof Number());
        expect(typeof catalogListResponse.data.catalogs[y].orders_count).toEqual(typeof Number());
        expect(typeof catalogListResponse.data.catalogs[y].public_url).toEqual(typeof String());
        expect(typeof catalogListResponse.data.catalogs[y].url_slug).toEqual(typeof String());
        expect(typeof catalogListResponse.data.catalogs[y].created_at).toEqual(typeof String());
    }
}

async filterCatalogByCatalogName(cookies, catalog_name, catalog_url) {
    let response = await this.getAllCatalogList(cookies);
    let get_spesific_catalog = response.data.catalogs.filter((catalog_list) => catalog_list.name === catalog_name);
    let url_slug = get_spesific_catalog[0].url_slug
    catalog_url.url = (process.env[env+'_SAAS_DISCOVER_URL'])+'/catalog/'+url_slug;
}

async getCatalogSummaries(cookies) {
    let endpoint = '/catalogs/summaries';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('response: '+ JSON.stringify(apiResponse));
    // assertion
    expect.soft(response.status()).toEqual(200);
    return apiResponse
}

async assertSuccessfullyGetCatalogSummaries(catalogSummariesResponse) {
    expect(catalogSummariesResponse.status_code).toEqual(200);
    expect(catalogSummariesResponse.message).toEqual('catalog summary retrieved');
}

async assertContentOfCatalogSummariesNotNull(catalogSummariesResponse) {
    // Assert data summaries on this account can not be null
    expect(catalogSummariesResponse.status_code).not.toEqual(null);
    expect(catalogSummariesResponse.message).not.toEqual(null);
    expect(catalogSummariesResponse.data.order.sales_amount).not.toEqual(null);
    expect(catalogSummariesResponse.data.order.buyer_total_amount).not.toEqual(null);
    expect(catalogSummariesResponse.data.order.revenue_amount).not.toEqual(null);
    // Assert summaries on this account greater than zero
    expect(catalogSummariesResponse.data.order.sales_amount).toBeGreaterThan(0);
    expect(catalogSummariesResponse.data.order.buyer_total_amount).toBeGreaterThan(0);
    expect(catalogSummariesResponse.data.order.revenue_amount).toBeGreaterThan(0);
}

async assertDataTypeContentOfCatalogSummaries(catalogSummariesResponse) {
    expect(typeof catalogSummariesResponse.status_code).toEqual(typeof Number());
    expect(typeof catalogSummariesResponse.message).toEqual(typeof String());
    expect(typeof catalogSummariesResponse.data.order.sales_amount).toEqual(typeof Number());
    expect(typeof catalogSummariesResponse.data.order.buyer_total_amount).toEqual(typeof Number());
    expect(typeof catalogSummariesResponse.data.order.revenue_amount).toEqual(typeof Number());
}

}
module.exports = {CatalogAPI};