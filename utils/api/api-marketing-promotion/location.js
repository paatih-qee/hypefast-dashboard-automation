const { expect } = require("@playwright/test");
const {listProvinces} = require('../../../helper/data-object/dataObject');
const {listCities} = require('../../../helper/data-object/dataObject')

class LocationAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getProvinceLists(){
    let array_of_province = listProvinces();
    let endpoint = '/public/locations/provinces';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json'
        }
    });

    let apiResponse =  await response.json();
    console.log('response: '+ JSON.stringify(apiResponse));

    expect(response.status()).toEqual(200);
    expect(apiResponse.message).toEqual('Successfully get provinces');
    expect(apiResponse.data.provinces).toMatchObject(array_of_province);
}

async getCitiesList(province_id = 0){
    let array_of_cities = listCities(province_id);
    let endpoint = '/public/locations/cities?province_id='+province_id;
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json'
        }
    });

    let apiResponse =  await response.json();
    console.log('response: '+ JSON.stringify(apiResponse));

    expect(response.status()).toEqual(200);
    expect(apiResponse.message).toEqual('cities retrieved');
    expect(apiResponse.data.cities).toMatchObject(array_of_cities);
}

async getCitiesListBySearch(province_id, query, expected_result){
    let encodedQuery = encodeURI(query);
    let endpoint = '/public/locations/cities?province_id='+province_id+'&search='+encodedQuery;
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json'
        }
    });

    let apiResponse =  await response.json();
    console.log('response: '+ JSON.stringify(apiResponse));

    expect(response.status()).toEqual(200);
    expect(apiResponse.message).toEqual('cities retrieved');
    expect(apiResponse.data.cities).toMatchObject(expected_result);
}

}
module.exports = {LocationAPI};