const { expect } = require("@playwright/test");

class MasterProductsAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getListMasterDataProducts(cookies){
    let endpoint = '/master-products';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse =  await response.json();
    console.log('response: '+ JSON.stringify(apiResponse));

    return apiResponse
}

async assertMasterProductsData(apiResponse){
    // assertion data type
    expect(typeof apiResponse.data[1].master_product_id).toEqual(typeof Number());
    expect(typeof apiResponse.data[1].total_stock).toEqual(typeof Number());
    expect(typeof apiResponse.data[1].tokopedia).toEqual(typeof Object());
    expect(typeof apiResponse.data[1].shopee).toEqual(typeof Object());
    // tokopedia products
    expect(typeof apiResponse.data[1].tokopedia.database_id).toEqual(typeof Number());
    expect(typeof apiResponse.data[1].tokopedia.marketplace_product_id).toEqual(typeof Number());
    expect(typeof apiResponse.data[1].tokopedia.name).toEqual(typeof String());
    expect(typeof apiResponse.data[1].tokopedia.sku).toEqual(typeof String());
    expect(typeof apiResponse.data[1].tokopedia.product_img).toEqual(typeof String());
    expect(typeof apiResponse.data[1].tokopedia.product_category).toEqual(typeof String());
    expect(typeof apiResponse.data[1].tokopedia.is_single_item).toEqual(typeof Boolean());
    expect(typeof apiResponse.data[1].tokopedia.total_variant_stock).toEqual(typeof Number());
    // tokopedia product variants
    expect(typeof apiResponse.data[1].tokopedia.variants[0].id).toEqual(typeof Number());
    expect(typeof apiResponse.data[1].tokopedia.variants[0].variant_id).toEqual(typeof Number());
    expect(typeof apiResponse.data[1].tokopedia.variants[0].variant_name).toEqual(typeof String());
    expect(typeof apiResponse.data[1].tokopedia.variants[0].price).toEqual(typeof Number());
    expect(typeof apiResponse.data[1].tokopedia.variants[0].stock).toEqual(typeof Number());
    expect(typeof apiResponse.data[1].tokopedia.variants[0].img).toEqual(typeof String());
    expect(typeof apiResponse.data[1].tokopedia.variants[0].sku).toEqual(typeof String());
    // shopee products
    expect(typeof apiResponse.data[1].shopee.database_id).toEqual(typeof Number());
    expect(typeof apiResponse.data[1].shopee.marketplace_product_id).toEqual(typeof Number());
    expect(typeof apiResponse.data[1].shopee.name).toEqual(typeof String());
    expect(typeof apiResponse.data[1].shopee.sku).toEqual(typeof String());
    expect(typeof apiResponse.data[1].shopee.product_img).toEqual(typeof String());
    expect(typeof apiResponse.data[1].shopee.product_category).toEqual(typeof String());
    expect(typeof apiResponse.data[1].shopee.is_single_item).toEqual(typeof Boolean());
    expect(typeof apiResponse.data[1].shopee.total_variant_stock).toEqual(typeof Number());
    // shopee product variants
    expect(typeof apiResponse.data[1].shopee.variants[0].id).toEqual(typeof Number());
    expect(typeof apiResponse.data[1].shopee.variants[0].variant_id).toEqual(typeof Number());
    expect(typeof apiResponse.data[1].shopee.variants[0].variant_name).toEqual(typeof String());
    expect(typeof apiResponse.data[1].shopee.variants[0].price).toEqual(typeof Number());
    expect(typeof apiResponse.data[1].shopee.variants[0].stock).toEqual(typeof Number());
    expect(typeof apiResponse.data[1].shopee.variants[0].img).toEqual(typeof String());
    expect(typeof apiResponse.data[1].shopee.variants[0].sku).toEqual(typeof String());
}

async assertSuccessfullyGetMasterProducts(apiResponse){
    expect(apiResponse.status_code).toEqual(200);
    expect(apiResponse.message).toEqual('Success Get Master Product List!');
}

async assertPaginationMasterProductsFirstPage(apiResponse){
    expect(apiResponse.pagination.total_items).toEqual(95);
    expect(apiResponse.pagination.per_page).toEqual(5);
    expect(apiResponse.pagination.current_page).toEqual(1);
    expect(apiResponse.pagination.total_page).toEqual(19);
    expect((apiResponse.pagination.next_url).includes('/api/v1/master-products?')).toBeTruthy();
    expect((apiResponse.pagination.next_url).includes('page=2')).toBeTruthy();
    expect(apiResponse.pagination.previous_url).toEqual('');
    expect(apiResponse.pagination.from_item).toEqual(0);
    expect(apiResponse.pagination.to_item).toEqual(4);
    expect(apiResponse.pagination.sort).toEqual('id ASC');
}

}
module.exports = {MasterProductsAPI};