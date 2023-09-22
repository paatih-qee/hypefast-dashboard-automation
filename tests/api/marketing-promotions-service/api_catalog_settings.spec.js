const {test, request} = require('@playwright/test');
const {CatalogSettingsAPI} = require('../../../utils/api/api-marketing-promotion/catalog_settings');
const {SaasAPIBase} = require('../../../utils/api/SaasAPIBase');
const env = process.env.ENV;

let api,login

test.beforeAll(async()=>
{
    const apiContext = await request.newContext();
    api = new CatalogSettingsAPI(apiContext)
    login = new SaasAPIBase(apiContext);
});

test('Add OR Updates Catalog Shop Settings ( @api-catalog-settings )', async ({request})=>
{
    const email = process.env[env+'_DUMMY_BALANCE_2_USERNAME'];
    const password = process.env[env+'_DUMMY_BALANCE_2_PASSWORD'];
    const shops_data = {
        name:'Toko Dummy Catalogs',
        address:'Jl. Melati Raya',
        phone:'+6289797979797',
        city_id: 3171,
        zipcode:'11234',
        delivery_company_ids:'1'
    }
    const catalog_shop_info = {
        name:shops_data.name,
        logo:'https://storage.googleapis.com/stg-melaka-public-marketing-promotion/images/4108BW2ss3d/shop_logo.png',
        address:shops_data.address,
        phone:shops_data.phone,
        province:{id:31,name:"DKI JAKARTA"},
        city:{id:3171,name:"KOTA JAKARTA SELATAN"},
        zipcode:shops_data.zipcode,
        delivery_companies:[{id:1,name:"TIKI"}]
    }
    // Login to melaka dashboard
    let cookies = await login.loginViaAPI(email,password);
    await api.addOrUpdateCatalogSettings(cookies, shops_data);
    await api.getCatalogSettings(cookies,catalog_shop_info);
});

