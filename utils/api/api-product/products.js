const { expect } = require("@playwright/test");

class ProductsAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getAllProductsList(cookies){
    let endpoint = '/inventory/master-products?per_page=100&page=1';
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

async assertSuccessfullyGetProductsList(productsListResponse){
    expect(productsListResponse.status_code).toEqual(200);
    expect(productsListResponse.message).toEqual('Success Get Product List!');
}

async assertContentOfProducsListNotNull(productsListResponse) {
    expect(productsListResponse.status_code).not.toEqual(null);
    expect(productsListResponse.message).not.toEqual(null);
    expect(productsListResponse.pagination.total_items).not.toEqual(null);
    expect(productsListResponse.pagination.per_page).not.toEqual(null);
    expect(productsListResponse.pagination.total_page).not.toEqual(null);
    // Assert list of catalog
    const get_total_product = (productsListResponse.data).length;
    for (let y = 0; y < get_total_product; y++)  {
        expect(productsListResponse.data[y].master_product_id).not.toEqual(null);
        expect(productsListResponse.data[y].product_name).not.toEqual(null);
        expect(productsListResponse.data[y].product_sku).not.toEqual(null);
        expect(productsListResponse.data[y].last_stock_in_at).not.toEqual(null);
        expect(productsListResponse.data[y].last_stock_out_at).not.toEqual(null);
        expect(productsListResponse.data[y].min_last_purchase_price).not.toEqual(null);
        expect(productsListResponse.data[y].max_last_purchase_price).not.toEqual(null);
        expect(productsListResponse.data[y].is_single_item).not.toEqual(null);
        expect(productsListResponse.data[y].total_variant_stock).not.toEqual(null);
    }
}

async assertDataTypeContentOfProductsList(productsListResponse) {
    expect(typeof productsListResponse.status_code).toEqual(typeof Number());
    expect(typeof productsListResponse.message).toEqual(typeof String());
    expect(typeof productsListResponse.pagination.total_items).toEqual(typeof Number());
    expect(typeof productsListResponse.pagination.per_page).toEqual(typeof Number());
    expect(typeof productsListResponse.pagination.total_page).toEqual(typeof Number());
    // Assert data type list of catalog
    const get_total_product = (productsListResponse.data).length;
    for (let y = 0; y < get_total_product; y++)  {
        expect(typeof productsListResponse.data[y].master_product_id).toEqual(typeof Number());
        expect(typeof productsListResponse.data[y].product_name).toEqual(typeof String());
        expect(typeof productsListResponse.data[y].product_sku).toEqual(typeof String());
        expect(typeof productsListResponse.data[y].last_stock_in_at).toEqual(typeof String());
        expect(typeof productsListResponse.data[y].last_stock_out_at).toEqual(typeof String());
        expect(typeof productsListResponse.data[y].min_last_purchase_price).toEqual(typeof Number());
        expect(typeof productsListResponse.data[y].max_last_purchase_price).toEqual(typeof Number());
        expect(typeof productsListResponse.data[y].is_single_item).toEqual(typeof Boolean());
        expect(typeof productsListResponse.data[y].total_variant_stock).toEqual(typeof Number());
    }
}

}
module.exports = {ProductsAPI};
