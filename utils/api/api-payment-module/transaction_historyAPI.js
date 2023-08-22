const { expect } = require("@playwright/test");

class TransactionHistoryAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async getBalanceHistory(cookies) {
        let response = await this.apiContext.get(process.env.PAYMENT_API_BASE_URL + '/transaction-history', {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            }
        });

        expect(response.status()).toEqual(200);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/transaction-history');
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

}

module.exports = {TransactionHistoryAPI}
