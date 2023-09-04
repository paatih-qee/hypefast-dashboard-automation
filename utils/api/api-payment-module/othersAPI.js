const { expect } = require("@playwright/test");

class OthersAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async paymentBasicAuth(){
        const credentials = process.env.PAYMENT_CREDENTIAL;
        const encodedCredentials = Buffer.from(credentials).toString('base64');
        const basic_auth = `Basic ${encodedCredentials}`
        return basic_auth
    }

    async checkInvoiceStatusXenditwithValidID(basic_auth, payment_requests_id, expected_response) {
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + `/internal/payment-requests/${payment_requests_id}/check-status`, {
            headers: {
                'Content-type': 'application/json',
                'Authorization': basic_auth
            }
        });

        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + `/internal/payment/payment-requests/${payment_requests_id}/check-status`);
        console.log('response: '+ JSON.stringify(apiResponse));

        expect(response.status()).toEqual(200);
        // response assertions
        expect(apiResponse.message).toEqual('success update payment status');
        expect(apiResponse.data.external_id).toEqual(expected_response.external_id);
        expect(apiResponse.data.status).toEqual(expected_response.status);
        expect(apiResponse.data.payment_link).toEqual(expected_response.payment_link);
        expect(apiResponse.data.expiry_date).toEqual(expected_response.expiry_date)
    }

    async checkInvoiceStatusXenditwithInvalidID(basic_auth, payment_requests_id) {
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + `/internal/payment-requests/${payment_requests_id}/check-status`, {
            headers: {
                'Content-type': 'application/json',
                'Authorization': basic_auth
            }
        });

        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + `/internal/payment/payment-requests/${payment_requests_id}/check-status`);
        console.log('response: '+ JSON.stringify(apiResponse));

        expect(response.status()).toEqual(400);
        //esponse assertions
        expect(apiResponse.message).toEqual('cannot accept request due to invalid parameter');
        expect(apiResponse.error_code).toEqual(1007);
    }

    async getBalanceAndAccountInfo(cookies, expected_response){
        let response = await this.apiContext.get(process.env.PAYMENT_API_BASE_URL + '/account-overview', {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            }
        });

        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/account-overview');
        console.log('response: '+ JSON.stringify(apiResponse));

        expect(response.status()).toEqual(200);

        // response assertions
        expect(apiResponse.message).toEqual('success get account overview');
        expect(apiResponse.data.balance.active).toEqual(expected_response.active_balance);
        expect(apiResponse.data.balance.on_hold).toEqual(expected_response.on_hold_balance);
        expect(apiResponse.data.balance.pending_withdrawal).toEqual(expected_response.pending_withdrawal);
        expect(apiResponse.data.bank_account).toEqual(expected_response.bank_account)
    }

}

module.exports = {OthersAPI}
