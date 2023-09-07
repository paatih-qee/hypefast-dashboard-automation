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

        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/transaction-history');
        console.log('response: '+ JSON.stringify(apiResponse));
        expect(response.status()).toEqual(200);
        expect(apiResponse.message).toEqual('success get transaction history');
        expect(typeof apiResponse.data.balance_history[0].transaction_date).toEqual(typeof Date());
        expect(typeof apiResponse.data.balance_history[0].status).toEqual(typeof String());
        expect(typeof apiResponse.data.balance_history[0].amount).toEqual(typeof Number());
        expect(typeof apiResponse.data.balance_history[0].description).toEqual(typeof String());
        expect(typeof apiResponse.pagination.total_items).toEqual(typeof Number());
        expect(typeof apiResponse.pagination.per_page).toEqual(typeof Number());
        expect(typeof apiResponse.pagination.current_page).toEqual(typeof Number());
        expect(typeof apiResponse.pagination.total_page).toEqual(typeof Number());
        expect(typeof apiResponse.pagination.next_url).toEqual(typeof String());
        expect(typeof apiResponse.pagination.previous_url).toEqual(typeof String());
        expect(typeof apiResponse.pagination.from_item).toEqual(typeof Number());
        expect(typeof apiResponse.pagination.to_item).toEqual(typeof Number());
        expect(typeof apiResponse.pagination.sort).toEqual(typeof String());
    }

}

module.exports = {TransactionHistoryAPI}
