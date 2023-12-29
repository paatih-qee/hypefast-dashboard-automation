const { expect } = require("@playwright/test");

class SubAccountAPI {
    constructor(apiContext) {
        this.apiContext = apiContext;
    }

    async editSubAccountAccessToAllAccess(cookies, user_id){
        let endpoint = '/user-accounts/subaccounts/' + user_id;
        let response = await this.apiContext.put(process.env.MARKETING_API_BASE_URL + endpoint, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            },
            data:{
                "name": "Sub Account 4B",
                "email": "sub.account4b@sdet.com",
                "accesses": [
                    "main_dashboard:all",
                    "payment:all",
                    "pos:all",
                    "order:view",
                    "order:action",
                    "produk:view",
                    "produk:action",
                    "stock:view",
                    "stock:action",
                    "accounting_journal:all",
                    "reports_list:all",
                    "customer_analysis:all",
                    "price_monitoring:all",
                    "catalog:all",
                    "broadcast_campaign:all",
                    "promotion:all",
                    "marketplace_connection:view",
                    "marketplace_connection:action",
                    "shop_monitoring:all"
                ],
            }
        });

        const apiResponse = await response.json();
        console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
        console.log('response: '+ JSON.stringify(apiResponse));

        expect(response.status()).toEqual(200);
    }
}
module.exports = {SubAccountAPI};