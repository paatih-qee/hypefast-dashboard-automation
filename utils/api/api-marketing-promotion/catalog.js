const { expect } = require("@playwright/test");
const env = process.env.ENV;

class CatalogAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getAllCatalogList(cookies){
    let endpoint = '/catalogs?per_page=100&page=1';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('URL Get All Catalog : '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response: '+ JSON.stringify(apiResponse));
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
    console.log('URL Get Catalog Summaries : '+ process.env.MARKETING_API_BASE_URL + endpoint);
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

async postCreateCatalog(cookies, catalog_data){
    let endpoint = '/catalogs';
    let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        },
        data:{
            "items": [
              {
                "id": await catalog_data.product_id,
                "master_product_variant_id": await catalog_data.master_product_variant,
                "name": `${await catalog_data.master_product_name}`,
                "sku": `${await catalog_data.master_product_sku}`,
                "image": `${await catalog_data.product_image}`,
                "price": await catalog_data.product_price,
                "tiered_prices": []
              }
            ],
            "name": `${await catalog_data.catalog_name}`
          }
    });
    let apiResponse =  await response.json();
    console.log('URL Create Catalog : '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response: '+ JSON.stringify(apiResponse));
    // assertion
    expect.soft(response.status()).toEqual(201);

    return apiResponse
}

async assertSuccessfullyCreateCatalog(responseCreateCatalog) {
    expect(responseCreateCatalog.status_code).toEqual(201);
    expect(responseCreateCatalog.message).toEqual('catalog created');
}

async assertCatalogData(responseGetCatalog, catalog_name) {
    // Get spesific catalog catalog name
    let get_spesific_catalog = responseGetCatalog.data.catalogs.filter((catalog_list) => catalog_list.name === catalog_name);
    // Assert data catalog
    expect(get_spesific_catalog[0].name).toEqual(catalog_name);
    expect(get_spesific_catalog[0].active).toEqual(true);
    expect(get_spesific_catalog[0].view_count).toEqual(0);
    expect(get_spesific_catalog[0].catalog_items_count).toEqual(1);
    expect(get_spesific_catalog[0].orders_count).toEqual(0);
}
    
async deleteCatalog(cookies, responseGetCatalog, catalog_name){
    // Get catalog id filter based on catalog name
    let get_spesific_catalog = responseGetCatalog.data.catalogs.filter((catalog_list) => catalog_list.name === catalog_name);
    let catalog_id = get_spesific_catalog[0].id
    // Delete catalog
    let endpoint = '/catalogs/'+catalog_id;
    let response = await this.apiContext.delete(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('URL Delete Catalog : '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response: '+ JSON.stringify(apiResponse));
    // assertion
    expect.soft(response.status()).toEqual(200);

    return apiResponse
}

async UpdateStatusCatalog(cookies, responseGetCatalog, catalog_name, status){
    // Get catalog id filter based on catalog name
    let get_spesific_catalog = responseGetCatalog.data.catalogs.filter((catalog_list) => catalog_list.name === catalog_name);
    let catalog_id = get_spesific_catalog[0].id
    // Update status catalog
    let endpoint = '/catalogs/'+catalog_id+'/active';
    let response = await this.apiContext.put(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        },
        data:{
            "active": status
          }
    });
    let apiResponse =  await response.json();
    console.log('URL Update Status Catalog : '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response: '+ JSON.stringify(apiResponse));
    // assertion
    expect.soft(response.status()).toEqual(200);

    return apiResponse
}

async assertSuccessUpdateCatalog(responseUpdateStatusCatalog, status) {
    expect(responseUpdateStatusCatalog.status_code).toEqual(200);
    if (status == 'true') {
        expect(responseUpdateStatusCatalog.message).toEqual('catalog successfully activated');
    } else {
        expect(responseUpdateStatusCatalog.message).toEqual('catalog successfully deactivated');
    }
}

async getContentOfPublicCatalog(cookies, responseGetCatalog, catalog_name) {
    // Get catalog id filter based on catalog name
    let get_spesific_catalog = responseGetCatalog.data.catalogs.filter((catalog_list) => catalog_list.name === catalog_name);
    let catalog_id = get_spesific_catalog[0].id
    let endpoint = '/public/catalogs/'+catalog_id;
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('URL Get Content Public Of Catalog : '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response: '+ JSON.stringify(apiResponse));
    // assertion
    expect.soft(response.status()).toEqual(200);
    
    return apiResponse
}

async assertSuccessfullyGetContentOfPublicCatalog(responseGetContentOfPublicCatalog) {
    expect(responseGetContentOfPublicCatalog.status_code).toEqual(200);
    expect(responseGetContentOfPublicCatalog.message).toEqual('catalog retrieved');
}

async assertDataTypeContentOfContentPublicCatalog(responseGetContentOfPublicCatalog) {
    expect(typeof responseGetContentOfPublicCatalog.status_code).toEqual(typeof Number());
    expect(typeof responseGetContentOfPublicCatalog.message).toEqual(typeof String());
    // Assert catalog data
    expect(typeof responseGetContentOfPublicCatalog.data.id).toEqual(typeof Number());
    expect(typeof responseGetContentOfPublicCatalog.data.name).toEqual(typeof String());
    expect(typeof responseGetContentOfPublicCatalog.data.store_name).toEqual(typeof String());
    expect(typeof responseGetContentOfPublicCatalog.data.created_at).toEqual(typeof String());
    expect(typeof responseGetContentOfPublicCatalog.data.checkout_rule.config.minimum_quantity).toEqual(typeof Number());
    // Assert data catalog items
    const get_total_catalog_items = (responseGetContentOfPublicCatalog.data.items).length;
    for (let y = 0; y < get_total_catalog_items; y++)  {
        expect(typeof responseGetContentOfPublicCatalog.data.items[y].id).toEqual(typeof Number());
        expect(typeof responseGetContentOfPublicCatalog.data.items[y].name).toEqual(typeof String());
        expect(typeof responseGetContentOfPublicCatalog.data.items[y].sku).toEqual(typeof String());
        expect(typeof responseGetContentOfPublicCatalog.data.items[y].stock).toEqual(typeof Number());
        expect(typeof responseGetContentOfPublicCatalog.data.items[y].image_url).toEqual(typeof String());
        expect(typeof responseGetContentOfPublicCatalog.data.items[y].original_price).toEqual(typeof Number());
        expect(typeof responseGetContentOfPublicCatalog.data.items[y].discounted_price).toEqual(typeof Number());
        expect(typeof responseGetContentOfPublicCatalog.data.items[y].created_at).toEqual(typeof String());
    }
}

async postCheckoutCatalog(cookies, responseGetCatalog, responseGetContentOfPublicCatalog, catalog_name, recipient, checkout_data) {
    // Get catalog id filter based on catalog name
    let get_spesific_catalog = responseGetCatalog.data.catalogs.filter((catalog_list) => catalog_list.name === catalog_name);
    let catalog_id = get_spesific_catalog[0].id

    // Get random catalogs item id and catalog items data
    const get_total_catalog_items = (responseGetContentOfPublicCatalog.data.items).length;
    let index = Math.floor((Math.random() * get_total_catalog_items));
    const items_id = responseGetContentOfPublicCatalog.data.items[index].id
    const items_name = responseGetContentOfPublicCatalog.data.items[index].name
    const items_sku = responseGetContentOfPublicCatalog.data.items[index].sku
    const items_stocks = responseGetContentOfPublicCatalog.data.items[index].stock
    const items_original_price = responseGetContentOfPublicCatalog.data.items[index].original_price
    const items_discounted_price = responseGetContentOfPublicCatalog.data.items[index].discounted_price

    const total_price_expected = items_original_price * await checkout_data.quantity
    console.log('Items Id : ' + items_id)
    console.log('Items Name : ' + items_name)
    console.log('Items SKU : ' + items_sku)
    console.log('Items Stock : ' + items_stocks)
    console.log('Items Original Price : ' + items_original_price)
    console.log('Items Discounted Price : ' + items_discounted_price)
    console.log('Quantity : ' + await checkout_data.quantity)
    console.log('Total Checkout Price : ' + total_price_expected)

    let endpoint = '/public/checkout';
    let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        },
        data:{
            "recipient": {
              "name": `${await recipient.name}`,
              "phone_number": `${await recipient.phone_number}`,
              "address": {
                "full_address": `${await recipient.address}`,
                "city_id": await recipient.city_id,
                "zip_code": `${await recipient.zip_code}`
              }
            },
            "catalog": [
              {
                "id": catalog_id,
                "notes": `${await checkout_data.notes}`,
                "total": total_price_expected,
                "items": [
                  {
                    "id": items_id,
                    "quantity": await checkout_data.quantity
                  }
                ]
              }
            ]
          }
    });
    let apiResponse =  await response.json();
    console.log('URL Create Catalog : '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response : '+ JSON.stringify(apiResponse));
    console.log('Order id : '+ apiResponse.data.orders[0].id)
    // assertion
    expect.soft(response.status()).toEqual(201);

    return apiResponse
}

}
module.exports = {CatalogAPI};
