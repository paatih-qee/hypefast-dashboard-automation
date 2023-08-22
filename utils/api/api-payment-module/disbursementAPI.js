const { expect } = require("@playwright/test");

class DisbursementAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async getDisbursementBankList (cookies){
        let response = await this.apiContext.get(process.env.PAYMENT_API_BASE_URL + '/disbursement-banks', {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            }
        });

        expect(response.status()).toEqual(200);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/disbursement-banks');
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

    async addDisbursementBankAccountDetails(cookies, bank_account){
        let disbursement_banks_id = '';
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + '/disbursement-accounts', {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            },
            data:
            {
                "disbursement_banks_id": disbursement_banks_id,
	            "account_holder_name": bank_account.account_name,
	            "bank_account_number": bank_account.account_number
            }
        });

        expect(response.status()).toEqual(201);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/disbursement-accounts');
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

    async updateDisbursementBankAccountDetails(cookies, bank_account, id){
        let disbursement_banks_id = '';
        let response = await this.apiContext.patch(process.env.PAYMENT_API_BASE_URL + `/disbursement-accounts/${id}`, {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            },
            data:
            {
                "disbursement_banks_id": disbursement_banks_id,
	            "account_holder_name": bank_account.account_name,
	            "bank_account_number": bank_account.account_number
            }
        });

        expect(response.status()).toEqual(201);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/disbursement-accounts');
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

}

module.exports = {DisbursementAPI}
