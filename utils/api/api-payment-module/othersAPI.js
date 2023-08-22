const { expect } = require("@playwright/test");

class OthersAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async checkInvoiceStatusXendit(cookies, payment_requests_id) {
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + `/internal/payment/payment-requests/${payment_requests_id}/check-status`, {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            }
        });

        expect(response.status()).toEqual(201);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + `/internal/payment/payment-requests/${payment_requests_id}/check-status`);
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

    async getBalanceAndAccountInfo(cookies){
        let response = await this.apiContext.get(process.env.PAYMENT_API_BASE_URL + '/account-overview', {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            }
        });

        expect(response.status()).toEqual(200);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/account-overview');
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

}

module.exports = {OthersAPI}
