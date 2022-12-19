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
async assertMasterDataProducts(apiResponse){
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
async assertSuccessfullyGetMasterDataProducts(apiResponse){
    expect(apiResponse.status_code).toEqual(200);
    expect(apiResponse.message).toEqual('Success Get Master Product List!');
}
async assertPaginationMasterDataProductsFirstPage(apiResponse){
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

async getMasterDataProductDetails(cookies,id){
    let endpoint = '/master-products/'+id;
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse =  await response.json();
    console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response: '+ JSON.stringify(apiResponse));

    return apiResponse
}
async assertSuccessfullyGetMasterDataProductsDetails(apiResponse){
    expect(apiResponse.status_code).toEqual(200);
    expect(apiResponse.message).toEqual('Get product detail success!');
}
async assertMasterDataProductDetails(apiResponse,products){
    expect(apiResponse.data.product_name).toEqual(products.product_name);
    expect(apiResponse.data.img).toEqual(products.img);
    expect(apiResponse.data.product_sku).toEqual(products.product_sku);
    expect(apiResponse.data.channel).toEqual(products.channel);
    expect(apiResponse.data.description).toEqual(products.description);
    expect(apiResponse.data.pre_order).toEqual(products.pre_order);
    expect(apiResponse.data.condition).toEqual(products.condition);
    expect(apiResponse.data.stock).toEqual(products.stock);
    expect(apiResponse.data.price).toEqual(products.price);
    expect(apiResponse.data.weight).toEqual(products.weight);
    expect(apiResponse.data.minimum_purchase).toEqual(products.minimum_purchase);
    expect(apiResponse.data.wholesale).toEqual(products.wholesale);
    expect(apiResponse.data.variants[0].id).toEqual(products.variant[0].id);
    expect(apiResponse.data.variants[0].variant_id).toEqual(products.variant[0].variant_id);
    expect(apiResponse.data.variants[0].variant_name).toEqual(products.variant[0].variant_name);
    expect(apiResponse.data.variants[0].price).toEqual(products.variant[0].price);
    expect(apiResponse.data.variants[0].stock).toEqual(products.variant[0].stock);
    expect(apiResponse.data.variants[0].img).toEqual(products.variant[0].img);
    expect(apiResponse.data.variants[0].sku).toEqual(products.variant[0].sku);
}

async postSyncMasterDataProduct(cookies,channel){
    let endpoint = '/master-products/sync';
    let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        },
        data:{
            'channel': channel
            }
    });
    let apiResponse =  await response.json();
    console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response: '+ JSON.stringify(apiResponse));

    return apiResponse
}
async assertSyncMasterDataProductIsInProgress(apiResponse){
    expect(apiResponse.status_code).toEqual(200);
    expect(apiResponse.message).toEqual('Product sync in progress');
}

async getProductsListOnPromotionStep2(cookies,channel,type){
    channel === 'tokopedia,shopee' ? 'tokopedia%2Cshopee' : channel ;
    let endpoint = '/promotions/products?start_time=2030-01-01T00%3A00%3A00%2B07%3A00&end_time=2030-01-02T00%3A00%3A00%2B07%3A00'+'&channels='+channel+'&type='+type;
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse =  await response.json();
    console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response: '+ JSON.stringify(apiResponse));

    return apiResponse
}
async assertSuccessfullyGetProductListOnPromotionStep2(apiResponse){
    expect(apiResponse.status_code).toEqual(200);
    expect(apiResponse.message).toEqual('Get product list success!');
}
async assertProductsListOnPromotionStep2(apiResponse){
    // assertion data type
    expect(typeof apiResponse.data[0].nama).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces).toEqual(typeof Object());
    // tokopedia
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.brand).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.marketplace_product_id).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.name).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.channel).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.price_detail.max).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.price_detail.min).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.stock_detail.max).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.stock_detail.min).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.sku).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.img).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants.id).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants.variant_id).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants.variant_name).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants.price).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants.stock).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants.enabled).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants.img).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants.sku).toEqual(typeof String());
}
async assertProductsListTokopediaOnPromotionStep2(apiResponse){
    // assertion data type
    expect(typeof apiResponse.data[0].name).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces).toEqual(typeof Object());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia).toEqual(typeof Object());
    // tokopedia
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.brand).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.marketplace_product_id).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.name).toEqual(typeof String());
    expect(apiResponse.data[0].marketplaces.tokopedia.channel).toEqual('tokopedia');
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.price_detail.max).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.price_detail.min).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.stock_detail.max).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.stock_detail.min).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.sku).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.img).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants[0].id).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants[0].variant_id).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants[0].variant_name).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants[0].price).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants[0].stock).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants[0].enabled).toEqual(typeof Boolean());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants[0].img).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.tokopedia.variants[0].sku).toEqual(typeof String());
}
async assertProductsListShopeeOnPromotionStep2(apiResponse){
    // assertion data type
    expect(typeof apiResponse.data[0].name).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces).toEqual(typeof Object());
    expect(typeof apiResponse.data[0].marketplaces.shopee).toEqual(typeof Object());
    // tokopedia
    expect(typeof apiResponse.data[0].marketplaces.shopee.brand).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.shopee.marketplace_product_id).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.shopee.name).toEqual(typeof String());
    expect(apiResponse.data[0].marketplaces.shopee.channel).toEqual('shopee');
    expect(typeof apiResponse.data[0].marketplaces.shopee.price_detail.max).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.shopee.price_detail.min).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.shopee.stock_detail.max).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.shopee.stock_detail.min).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.shopee.sku).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.shopee.img).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.shopee.variants[0].id).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.shopee.variants[0].variant_id).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.shopee.variants[0].variant_name).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.shopee.variants[0].price).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.shopee.variants[0].stock).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].marketplaces.shopee.variants[0].enabled).toEqual(typeof Boolean());
    expect(typeof apiResponse.data[0].marketplaces.shopee.variants[0].img).toEqual(typeof String());
    expect(typeof apiResponse.data[0].marketplaces.shopee.variants[0].sku).toEqual(typeof String());
}
async foundProductIndexes(apiResponse,channel){
    let  shopee_indexes = -1;
    let  tokopedia_indexes = -1;
    const marketplace = apiResponse.data.map(function(o) { return o.marketplaces; });
    const tokopedia = marketplace.map(function(o) { return o.tokopedia; });
    const shopee = marketplace.map(function(o) { return o.shopee; });
    const shopee_index = tokopedia.reduce((r, n, i) => { n === undefined && r.push(i); return r;}, []);
    const tokopedia_index = shopee.reduce((r, n, i) => { n === undefined && r.push(i); return r;}, []);
    if (channel === 'shopee'){
        for (var i=0; i<shopee_index.length;i++){
            if ( shopee[shopee_index[i]].channel == 'shopee') {
                shopee_indexes = shopee_index[i];
                return shopee_indexes;
                break;
            }
        }
    } else if (channel === 'tokopedia'){
        for (var i=0; i<tokopedia_index.length;i++){
            if ( tokopedia[tokopedia_index[i]].channel == 'tokopedia') {
                tokopedia_indexes = tokopedia_index[i];
                return tokopedia_indexes;
                break;
            }
        }
    } else {
        return -1;
    }
}
async assertProductsListAllOnPromotionStep2(apiResponse){
    let shopee = await this.foundProductIndexes(apiResponse,'shopee');
    let tokopedia = await this.foundProductIndexes(apiResponse,'tokopedia');
    console.log(apiResponse.data[tokopedia]);
    console.log(apiResponse.data[shopee]);
    // assertion data type tokopedia
    expect(typeof apiResponse.data[tokopedia].name).toEqual(typeof String());
    expect(typeof apiResponse.data[tokopedia].marketplaces).toEqual(typeof Object());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia).toEqual(typeof Object());
    // tokopedia
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.brand).toEqual(typeof String());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.marketplace_product_id).toEqual(typeof Number());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.name).toEqual(typeof String());
    expect(apiResponse.data[tokopedia].marketplaces.tokopedia.channel).toEqual('tokopedia');
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.price_detail.max).toEqual(typeof Number());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.price_detail.min).toEqual(typeof Number());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.stock_detail.max).toEqual(typeof Number());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.stock_detail.min).toEqual(typeof Number());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.sku).toEqual(typeof String());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.img).toEqual(typeof String());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.variants[0].id).toEqual(typeof Number());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.variants[0].variant_id).toEqual(typeof Number());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.variants[0].variant_name).toEqual(typeof String());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.variants[0].price).toEqual(typeof Number());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.variants[0].stock).toEqual(typeof Number());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.variants[0].enabled).toEqual(typeof Boolean());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.variants[0].img).toEqual(typeof String());
    expect(typeof apiResponse.data[tokopedia].marketplaces.tokopedia.variants[0].sku).toEqual(typeof String());
    // assertion data type shopee
    expect(typeof apiResponse.data[shopee].name).toEqual(typeof String());
    expect(typeof apiResponse.data[shopee].marketplaces).toEqual(typeof Object());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee).toEqual(typeof Object());
    // shopee
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.brand).toEqual(typeof String());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.marketplace_product_id).toEqual(typeof Number());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.name).toEqual(typeof String());
    expect(apiResponse.data[shopee].marketplaces.shopee.channel).toEqual('shopee');
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.price_detail.max).toEqual(typeof Number());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.price_detail.min).toEqual(typeof Number());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.stock_detail.max).toEqual(typeof Number());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.stock_detail.min).toEqual(typeof Number());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.sku).toEqual(typeof String());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.img).toEqual(typeof String());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.variants[0].id).toEqual(typeof Number());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.variants[0].variant_id).toEqual(typeof Number());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.variants[0].variant_name).toEqual(typeof String());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.variants[0].price).toEqual(typeof Number());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.variants[0].stock).toEqual(typeof Number());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.variants[0].enabled).toEqual(typeof Boolean());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.variants[0].img).toEqual(typeof String());
    expect(typeof apiResponse.data[shopee].marketplaces.shopee.variants[0].sku).toEqual(typeof String());
}
}
module.exports = {MasterProductsAPI};