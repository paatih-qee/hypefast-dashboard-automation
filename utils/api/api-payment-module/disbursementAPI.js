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

        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/disbursement-banks');
        console.log('response: '+ JSON.stringify(apiResponse));

        expect(response.status()).toEqual(200);
        expect(apiResponse.message).toEqual('success get disbursement banks');
        expect(apiResponse.data[0].id).toEqual(1);
        expect(apiResponse.data[0].name).toEqual('BNI SYR');
        expect(apiResponse.data[0].code).toEqual('BNI_SYR');
        expect(apiResponse.data[1].id).toEqual(999);
        expect(apiResponse.data[1].name).toEqual('MANDIRI');
        expect(apiResponse.data[1].code).toEqual('MANDIRI');
    }

    async addDisbursementBankAccountDetails(cookies, bank_account){
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + '/disbursement-accounts', {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            },
            data:
            {
                "disbursement_banks_id": bank_account.id,
	            "account_holder_name": bank_account.account_name,
	            "bank_account_number": bank_account.account_number
            }
        });

        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/disbursement-accounts');
        console.log('response: '+ JSON.stringify(apiResponse));
        expect(response.status()).toEqual(200);
        expect(apiResponse.message).toEqual('success create disbursement account');

    }

    async updateDisbursementBankAccountDetails(cookies, bank_account){
        let response = await this.apiContext.patch(process.env.PAYMENT_API_BASE_URL + `/disbursement-accounts/${id}`, {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            },
            data:
            {
                "disbursement_banks_id": bank_account.id,
	            "account_holder_name": bank_account.account_name,
	            "bank_account_number": bank_account.account_number
            }
        });

        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/disbursement-accounts');
        console.log('response: '+ JSON.stringify(apiResponse));
        expect(response.status()).toEqual(200);
    }

    async invalidUpdateDisbursementBankAccountDetails(cookies, bank_account){
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + '/disbursement-accounts', {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            },
            data:
            {
                "disbursement_banks_id": bank_account.id,
	            "account_holder_name": bank_account.account_name,
	            "bank_account_number": bank_account.account_number
            }
        });

        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/disbursement-accounts');
        console.log('response: '+ JSON.stringify(apiResponse));
        expect(response.status()).toEqual(422);
        expect(apiResponse.message).toEqual('already have pending disbursement account');
        expect(apiResponse.error_code).toEqual(1016);
    }

    async verifyDisbursementBankAccount(cookies, verification_code){
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + `/disbursement-accounts/${verification_code}/verify`, {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            }
        });

        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/disbursement-accounts');
        console.log('response: '+ JSON.stringify(apiResponse));
        expect(response.status()).toEqual(200);
        expect(apiResponse.message).toEqual('success verify disbursement account');
    }

    async invalidVerificationCodeDisbursementBankAccount(cookies, verification_code){
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + `/disbursement-accounts/${verification_code}/verify`, {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            }
        });

        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/disbursement-accounts');
        console.log('response: '+ JSON.stringify(apiResponse));
        expect(response.status()).toEqual(404);
        expect(apiResponse.message).toEqual('verification code is invalid or not found');
        expect(apiResponse.error_code).toEqual(1014);
    }
}

module.exports = {DisbursementAPI}
