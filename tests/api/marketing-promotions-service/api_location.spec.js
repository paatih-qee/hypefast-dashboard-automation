const {test, request} = require('@playwright/test');
const {LocationAPI} = require('../../../utils/api/api-marketing-promotion/location');

let api

test.beforeAll(async()=>
{
    const apiContext = await request.newContext();
    api = new LocationAPI(apiContext)
});

test('GET - List Provinces ( @api-locations )', async ({request})=>
{
    await api.getProvinceLists();
});

test('GET - List Cities Based on Province ( @api-locations )', async ({request})=>
{
    // check cities link province id default = 0, aceh = 11, sumatera utara = 12, DKI = 31, JABAR = 32, JATENG = 33, JATIM = 35
    await api.getCitiesList();
    await api.getCitiesList(11);
    await api.getCitiesList(12);
    await api.getCitiesList(31);
    await api.getCitiesList(32);
    await api.getCitiesList(33);
    await api.getCitiesList(35);
});

test('GET - List Cities Based on Province and Search ( @api-locations )', async ({request})=>
{
    const expected_result = [{"id":1,"name":"JAKARTA"},{"id":3174,"name":"KOTA JAKARTA BARAT"},{"id":3173,"name":"KOTA JAKARTA PUSAT"},{"id":3171,"name":"KOTA JAKARTA SELATAN"},{"id":3172,"name":"KOTA JAKARTA TIMUR"},{"id":3175,"name":"KOTA JAKARTA UTARA"}]
    const expected_result1 = [{"id":3174,"name":"KOTA JAKARTA BARAT"}]
    const expected_result2 = [{"id":3175,"name":"KOTA JAKARTA UTARA"}]
    const expected_result3 = [{"id":3101,"name":"KABUPATEN KEPULAUAN SERIBU"}]
    // check jakarta cities
    await api.getCitiesListBySearch(31, 'Jakarta', expected_result);
    await api.getCitiesListBySearch(31, 'Barat', expected_result1);
    await api.getCitiesListBySearch(31, 'KOTA JAKARTA UTARA', expected_result2);
    await api.getCitiesListBySearch(31, 'pulau', expected_result3);
    await api.getCitiesListBySearch(31, 'Indramayu', []);
});