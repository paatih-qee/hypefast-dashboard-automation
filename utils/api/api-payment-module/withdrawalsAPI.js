const { expect } = require("@playwright/test");

class WithdrawalsAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async createWithdrawalsRequest(cookies, amount) {
        let response = await this.apiContext.get(process.env.PAYMENT_API_BASE_URL + '/withdrawals', {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            },
            data:
            {
                "amount": amount
            }
        });

        expect(response.status()).toEqual(201);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/withdrawals');
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

}

module.exports = {WithdrawalsAPI}
