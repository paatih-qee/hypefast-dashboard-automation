const { expect } = require("@playwright/test");

class RefundsAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async createRefunds(cookies, payment_requests_id) {
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + `refunds/${payment_requests_id}`, {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            }
        });

        expect(response.status()).toEqual(201);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + `refunds/${payment_requests_id}`);
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

}

module.exports = {RefundsAPI}
