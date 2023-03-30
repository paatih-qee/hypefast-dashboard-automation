const { expect } = require("@playwright/test");
// const CryptoJS = require('crypto-js');

class BulkAddProductToMarketplace
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async BulkAddProductTokopedia() {
    let response
    let get_shop_id
    let get_access_token
    this.env = process.env.ENV;
    // get access token for Tokopedia
    const access_token_tokopedia = await this.apiContext.get(process.env[this.env+'_API_ACCESS_TOKEN_BASE_URL']+'/api/v1/internal/token/tokopedia/'+process.env[this.env+'_API_ACCESS_TOKEN_USER_ID'],{
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Authorization':process.env[this.env+'_API_ACCESS_TOKEN_AUTHORIZATION']
        }
    });
    response = await access_token_tokopedia.json();
    get_shop_id = await response.data.shop_id;
    get_access_token = await response.data.access_token;

    // Bulk add product for Tokopedia marketplace
    const bulk_product_tokopedia = await this.apiContext.post(process.env[this.env+'_API_ADD_PRODUCT_BASE_URL']+'/v2/products/fs/'+process.env[this.env+'_API_ADD_PRODUCT_FS_ID']+'/create?shop_id='+get_shop_id,{
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Authorization':'Bearer' +' '+get_access_token,
            'Host':process.env[this.env+'_API_ADD_PRODUCT_HOST_HEADER']
        },
        data:{
            "products":
            [
               {
                  "Name":"Product Testing 1",
                  "condition":"NEW",
                  "Description":"Product Testing 1 description",
                  "sku":"TST1",
                  "price":10000,
                  "status":"LIMITED",
                  "stock":900,
                  "min_order":1,
                  "category_id":1817,
                  "price_currency":"IDR",
                  "weight":200,
                  "weight_unit":"GR",
                  "is_free_return":false,
                  "is_must_insurance":false,
                  "pictures":[
                     {
                        "file_path":"https://ecs7.tokopedia.net/img/cache/700/product-1/2017/9/27/5510391/5510391_9968635e-a6f4-446a-84d0-ff3a98a5d4a2.jpg"
                     }
                  ],
                  "wholesale":[
                     {
                        "min_qty":2,
                        "price":9500
                     },
                     {
                        "min_qty":3,
                        "price":9000
                     }
                  ],
                  "preorder":{
                     "is_active":true,
                     "duration":5,
                     "time_unit":"DAY"
                  },
                  "videos": [
                     {
                         "source": "youtube",
                         "url": "3T9DAOQIUDo"
                     }
                 ]
               },
               {
                  "Name":"Product Testing 2",
                  "condition":"NEW",
                  "Description":"Product Testing 2 description",
                  "sku":"TST1",
                  "price":10000,
                  "status":"LIMITED",
                  "stock":900,
                  "min_order":1,
                  "category_id":1817,
                  "price_currency":"IDR",
                  "weight":200,
                  "weight_unit":"GR",
                  "is_free_return":false,
                  "is_must_insurance":false,
                  "pictures":[
                     {
                        "file_path":"https://ecs7.tokopedia.net/img/cache/700/product-1/2017/9/27/5510391/5510391_9968635e-a6f4-446a-84d0-ff3a98a5d4a2.jpg"
                     }
                  ],
                  "wholesale":[
                     {
                        "min_qty":2,
                        "price":9500
                     },
                     {
                        "min_qty":3,
                        "price":9000
                     }
                  ],
                  "preorder":{
                     "is_active":true,
                     "duration":5,
                     "time_unit":"DAY"
                  },
                  "videos": [
                     {
                         "source": "youtube",
                         "url": "3T9DAOQIUDo"
                     }
                 ]
               },
               {
                  "Name":"Product Testing 3",
                  "condition":"NEW",
                  "Description":"Product Testing 3 description",
                  "sku":"TST1",
                  "price":10000,
                  "status":"LIMITED",
                  "stock":900,
                  "min_order":1,
                  "category_id":1817,
                  "price_currency":"IDR",
                  "weight":200,
                  "weight_unit":"GR",
                  "is_free_return":false,
                  "is_must_insurance":false,
                  "pictures":[
                     {
                        "file_path":"https://ecs7.tokopedia.net/img/cache/700/product-1/2017/9/27/5510391/5510391_9968635e-a6f4-446a-84d0-ff3a98a5d4a2.jpg"
                     }
                  ],
                  "wholesale":[
                     {
                        "min_qty":2,
                        "price":9500
                     },
                     {
                        "min_qty":3,
                        "price":9000
                     }
                  ],
                  "preorder":{
                     "is_active":true,
                     "duration":5,
                     "time_unit":"DAY"
                  },
                  "videos": [
                     {
                         "source": "youtube",
                         "url": "3T9DAOQIUDo"
                     }
                 ]
               },
               {
                  "Name":"Product Testing 4",
                  "condition":"NEW",
                  "Description":"Product Testing 4 description",
                  "sku":"TST1",
                  "price":10000,
                  "status":"LIMITED",
                  "stock":900,
                  "min_order":1,
                  "category_id":1817,
                  "price_currency":"IDR",
                  "weight":200,
                  "weight_unit":"GR",
                  "is_free_return":false,
                  "is_must_insurance":false,
                  "pictures":[
                     {
                        "file_path":"https://ecs7.tokopedia.net/img/cache/700/product-1/2017/9/27/5510391/5510391_9968635e-a6f4-446a-84d0-ff3a98a5d4a2.jpg"
                     }
                  ],
                  "wholesale":[
                     {
                        "min_qty":2,
                        "price":9500
                     },
                     {
                        "min_qty":3,
                        "price":9000
                     }
                  ],
                  "preorder":{
                     "is_active":true,
                     "duration":5,
                     "time_unit":"DAY"
                  },
                  "videos": [
                     {
                         "source": "youtube",
                         "url": "3T9DAOQIUDo"
                     }
                 ]
               },
               {
                  "Name":"Product Testing 5",
                  "condition":"NEW",
                  "Description":"Product Testing 5 description",
                  "sku":"TST1",
                  "price":10000,
                  "status":"LIMITED",
                  "stock":900,
                  "min_order":1,
                  "category_id":1817,
                  "price_currency":"IDR",
                  "weight":200,
                  "weight_unit":"GR",
                  "is_free_return":false,
                  "is_must_insurance":false,
                  "pictures":[
                     {
                        "file_path":"https://ecs7.tokopedia.net/img/cache/700/product-1/2017/9/27/5510391/5510391_9968635e-a6f4-446a-84d0-ff3a98a5d4a2.jpg"
                     }
                  ],
                  "wholesale":[
                     {
                        "min_qty":2,
                        "price":9500
                     },
                     {
                        "min_qty":3,
                        "price":9000
                     }
                  ],
                  "preorder":{
                     "is_active":true,
                     "duration":5,
                     "time_unit":"DAY"
                  },
                  "videos": [
                     {
                         "source": "youtube",
                         "url": "3T9DAOQIUDo"
                     }
                 ]
               },
               {
                  "Name":"Product Testing 6",
                  "condition":"NEW",
                  "Description":"Product Testing 6 description",
                  "sku":"TST1",
                  "price":10000,
                  "status":"LIMITED",
                  "stock":900,
                  "min_order":1,
                  "category_id":1817,
                  "price_currency":"IDR",
                  "weight":200,
                  "weight_unit":"GR",
                  "is_free_return":false,
                  "is_must_insurance":false,
                  "pictures":[
                     {
                        "file_path":"https://ecs7.tokopedia.net/img/cache/700/product-1/2017/9/27/5510391/5510391_9968635e-a6f4-446a-84d0-ff3a98a5d4a2.jpg"
                     }
                  ],
                  "wholesale":[
                     {
                        "min_qty":2,
                        "price":9500
                     },
                     {
                        "min_qty":3,
                        "price":9000
                     }
                  ],
                  "preorder":{
                     "is_active":true,
                     "duration":5,
                     "time_unit":"DAY"
                  },
                  "videos": [
                     {
                         "source": "youtube",
                         "url": "3T9DAOQIUDo"
                     }
                 ]
               },
               {
                  "Name":"Product Testing 7",
                  "condition":"NEW",
                  "Description":"Product Testing 7 description",
                  "sku":"TST1",
                  "price":10000,
                  "status":"LIMITED",
                  "stock":900,
                  "min_order":1,
                  "category_id":1817,
                  "price_currency":"IDR",
                  "weight":200,
                  "weight_unit":"GR",
                  "is_free_return":false,
                  "is_must_insurance":false,
                  "pictures":[
                     {
                        "file_path":"https://ecs7.tokopedia.net/img/cache/700/product-1/2017/9/27/5510391/5510391_9968635e-a6f4-446a-84d0-ff3a98a5d4a2.jpg"
                     }
                  ],
                  "wholesale":[
                     {
                        "min_qty":2,
                        "price":9500
                     },
                     {
                        "min_qty":3,
                        "price":9000
                     }
                  ],
                  "preorder":{
                     "is_active":true,
                     "duration":5,
                     "time_unit":"DAY"
                  },
                  "videos": [
                     {
                         "source": "youtube",
                         "url": "3T9DAOQIUDo"
                     }
                 ]
               },
               {
                  "Name":"Product Testing 8",
                  "condition":"NEW",
                  "Description":"Product Testing 8 description",
                  "sku":"TST1",
                  "price":10000,
                  "status":"LIMITED",
                  "stock":900,
                  "min_order":1,
                  "category_id":1817,
                  "price_currency":"IDR",
                  "weight":200,
                  "weight_unit":"GR",
                  "is_free_return":false,
                  "is_must_insurance":false,
                  "pictures":[
                     {
                        "file_path":"https://ecs7.tokopedia.net/img/cache/700/product-1/2017/9/27/5510391/5510391_9968635e-a6f4-446a-84d0-ff3a98a5d4a2.jpg"
                     }
                  ],
                  "wholesale":[
                     {
                        "min_qty":2,
                        "price":9500
                     },
                     {
                        "min_qty":3,
                        "price":9000
                     }
                  ],
                  "preorder":{
                     "is_active":true,
                     "duration":5,
                     "time_unit":"DAY"
                  },
                  "videos": [
                     {
                         "source": "youtube",
                         "url": "3T9DAOQIUDo"
                     }
                 ]
               },
               {
                  "Name":"Product Testing 9",
                  "condition":"NEW",
                  "Description":"Product Testing 9 description",
                  "sku":"TST1",
                  "price":10000,
                  "status":"LIMITED",
                  "stock":900,
                  "min_order":1,
                  "category_id":1817,
                  "price_currency":"IDR",
                  "weight":200,
                  "weight_unit":"GR",
                  "is_free_return":false,
                  "is_must_insurance":false,
                  "pictures":[
                     {
                        "file_path":"https://ecs7.tokopedia.net/img/cache/700/product-1/2017/9/27/5510391/5510391_9968635e-a6f4-446a-84d0-ff3a98a5d4a2.jpg"
                     }
                  ],
                  "wholesale":[
                     {
                        "min_qty":2,
                        "price":9500
                     },
                     {
                        "min_qty":3,
                        "price":9000
                     }
                  ],
                  "preorder":{
                     "is_active":true,
                     "duration":5,
                     "time_unit":"DAY"
                  },
                  "videos": [
                     {
                         "source": "youtube",
                         "url": "3T9DAOQIUDo"
                     }
                 ]
               },
               {
                  "Name":"Product Testing 10",
                  "condition":"NEW",
                  "Description":"Product Testing 10 description",
                  "sku":"TST1",
                  "price":10000,
                  "status":"LIMITED",
                  "stock":900,
                  "min_order":1,
                  "category_id":1817,
                  "price_currency":"IDR",
                  "weight":200,
                  "weight_unit":"GR",
                  "is_free_return":false,
                  "is_must_insurance":false,
                  "pictures":[
                     {
                        "file_path":"https://ecs7.tokopedia.net/img/cache/700/product-1/2017/9/27/5510391/5510391_9968635e-a6f4-446a-84d0-ff3a98a5d4a2.jpg"
                     }
                  ],
                  "wholesale":[
                     {
                        "min_qty":2,
                        "price":9500
                     },
                     {
                        "min_qty":3,
                        "price":9000
                     }
                  ],
                  "preorder":{
                     "is_active":true,
                     "duration":5,
                     "time_unit":"DAY"
                  },
                  "videos": [
                     {
                         "source": "youtube",
                         "url": "3T9DAOQIUDo"
                     }
                 ]
               }
            ]
         }
    });
    response = await bulk_product_tokopedia.json();
    console.log(response)
}

// async BulkAddProductShopee() {
//    let response
//    let endpoint = `/api/v2/product/add_item`
//    this.env = process.env.ENV;
//    const user_id = process.env[this.env+'_MELAKA_USER_ID']
//    // get access token and shop id
//    let internal_access_token = await this.getAccessTokenInternal(user_id);
//    let access_token = internal_access_token[0];
//    let shop_id = internal_access_token[1];
//    // generate signature
//    let request_params = await this.generateSignature(access_token, shop_id, endpoint);
//    // generate request params
//    request_params = request_params + "&access_token=" + access_token+ "&shop_id=" + shop_id

//    // Bulk add product for Tokopedia marketplace
//    const bulk_product_shopee = await this.apiContext.post(process.env.SHOPEE_API_URL+endpoint+'?'+request_params, {
//        headers: {
//            'Content-type':'application/json',
//            'Accept':'application/json'
//        },
//        data :
//        {
//          "description":"Product testing description 5",
//          "item_name":"Product Testing 5",
//          "category_id":100419,
//          "brand":{
//              "brand_id":0,
//              "original_brand_name":"NoBrand"
//          },
//          "logistic_info":[
//              {
//                  "sizeid":0,
//                  "shipping_fee":23.12,
//                  "enabled":true,
//                  "is_free":false,
//                  "logistic_id":8003
//              }
//          ],
//          "weight":1.1,
//          "item_status":"NORMAL",
//          "image":{
//              "image_id_list":[
//                  "a17bb867ecfe900e92e460c57b892590",
//                  "30aa47695d1afb99e296956699f67be6",
//                  "2ffd521a59da66f9489fa41b5824bb62"
//              ]
//          },
//          "dimension":{
//              "package_height":11,
//              "package_length":11,
//              "package_width":11
//          },
//          "attribute_list":[
//              {
//                  "attribute_id":100162,
//                  "attribute_value_list":[
//                      {
//                          "value_id":1453,
//                          "original_value_name":"Others",
//                          "value_unit":"Others"
//                      }
//                  ]
//              }
//          ],
//          "original_price":123.3,
//          "seller_stock": [
//              {
//                  "stock": 99
//              }
//          ],
//          "tax_info":{
//              "ncm":"123",
//              "same_state_cfop":"123",
//              "diff_state_cfop":"123",
//              "csosn":"123",
//              "origin":"1",
//              "cest":"12345",
//              "measure_unit":"1"
//          },
//          "complaint_policy":{
//              "warranty_time":"ONE_YEAR",
//              "exclude_entrepreneur_warranty":true,
//              "diff_state_cfop":true,
//              "complaint_address_id":123456,
//              "additional_information":""
//          }
//      }
//    });
//    response = await bulk_product_shopee.json();
//    console.log('Request URL:' + endpoint+'?'+request_params);
//    console.log('Status: ' + bulk_product_shopee.status())
//    console.log('Response: ' + JSON.stringify(response))
//    expect(bulk_product_shopee.status()).toEqual(200);
// }

// async generateSignature(access_token,shop_id,endpoint) {
//    const partnerId = process.env.SHOPEE_PARTNER_ID;
//    const partnerKey = process.env.SHOPEE_PARTNER_KEY;
//    const apiPath = endpoint;
//    const timestamp = Math.round(new Date().getTime()/1000);
//    const baseString = `${partnerId}${apiPath}${timestamp}${access_token}${shop_id}`

//    const hmac = CryptoJS.HmacSHA256(baseString, partnerKey);
//    const signature = CryptoJS.enc.Hex.stringify(hmac);
//    var requestParams = "partner_id=" + partnerId + "&sign=" + signature + "&timestamp=" + timestamp

//    return requestParams;
//  }

// async getAccessTokenInternal(user_id){
//    const httpCredentials = { username: process.env.BASIC_HFUSERNAME, password: process.env.BASIC_HFPASSWORD};
//    const auth = btoa(`${httpCredentials.username}:${httpCredentials.password}`);

//    let endpoint = `/internal/token/shopee/${user_id}`;
//    let response = await this.apiContext.get(process.env.MARKETPLACE_CONNECTION_API_BASE_URL + endpoint, {
//        headers: {
//            'Content-type':'application/json',
//            'Accept':'application/json',
//            'Authorization':'Basic '+ auth
//        }
//    });

//    const body = JSON.parse(await response.text());
//    const access_token = body.data.access_token ;
//    const shop_id = body.data.shop_id ;
//    // assertion
//    expect(response.status()).toBe(200);
//    expect(body.status_code).toBe(200);
//    expect(body.message).toBe(`success`);

//    return [access_token, shop_id]
// }

async ReadDataFromCsv() {
   const csv = require('csv-parser')
   const fs = require('fs')
   const results = [];

   fs.createReadStream('./utils/source-files/data.csv')
   .pipe(csv())
   .on('data', (data) => results.push(data))
   .on('end', () => {
      console.log(results);
   });
}

}
module.exports = {BulkAddProductToMarketplace};