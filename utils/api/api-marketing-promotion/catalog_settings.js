const { expect } = require("@playwright/test");
const fs = require('fs');
const path = require('path');
const env = process.env.ENV;

class CatalogSettingsAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getCatalogSettings(cookies,catalog_shop_info){
    let endpoint = '/catalogs/shops';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });

    let apiResponse =  await response.json();
    console.log('response: '+ JSON.stringify(apiResponse));

    expect(response.status()).toEqual(200);
    expect(apiResponse.message).toEqual('Successfully get shops');
    expect(apiResponse.data.name).toEqual(catalog_shop_info.name);
    expect(apiResponse.data.logo).toEqual(catalog_shop_info.logo);
    expect(apiResponse.data.address).toEqual(catalog_shop_info.address);
    expect(apiResponse.data.phone).toEqual(catalog_shop_info.phone);
    expect(apiResponse.data.province.id).toEqual(catalog_shop_info.province.id);
    expect(apiResponse.data.province.name).toEqual(catalog_shop_info.province.name);
    expect(apiResponse.data.city.id).toEqual(catalog_shop_info.city.id);
    expect(apiResponse.data.city.name).toEqual(catalog_shop_info.city.name);
    expect(apiResponse.data.zipcode).toEqual(catalog_shop_info.zipcode);
    expect(apiResponse.data.delivery_companies).toMatchObject(catalog_shop_info.delivery_companies);
}

async addOrUpdateCatalogSettings(cookies,data){
    let endpoint = '/catalogs/shops';
    let file = path.resolve('./utils/source-files/logo.png');
    let image = fs.readFileSync(file);
    let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            Accept: "*/*",
            ContentType: "multipart/form-data",
            Cookie: cookies
        },
        multipart: {
            logo:{
                name: file,
                mimeType: 'image/png',
                buffer: image,
            },
            name: data.name,
            address:data.address,
            phone: data.phone,
            city_id: data.city_id,
            zipcode: data.zipcode,
            delivery_company_ids: data.delivery_company_ids
        }
    });
    let apiResponse =  await response.json();
    console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response: '+ JSON.stringify(apiResponse));
    expect(response.status()).toEqual(201);

    return apiResponse
}


}
module.exports = {CatalogSettingsAPI};