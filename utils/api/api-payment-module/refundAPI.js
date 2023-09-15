const { expect } = require("@playwright/test");

class RefundsAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async createRefunds(basic_auth, refund_data) {
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + `/internal/invoices/refunds`, {
            headers: {
                'Content-type': 'application/json',
                'Authorization': basic_auth
            },
            data: {
                "user_id": refund_data.user_id,
                "reference_id": refund_data.ref_id,
                "reference_type": refund_data.ref_type,
                "description": refund_data.desc,
                "bank_code": refund_data.bank_code,
                "account_holder_name": refund_data.account_holder_name,
                "account_number": refund_data.account_number
            }
        });
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + `/internal/invoices/refunds`);
        console.log('response: '+ JSON.stringify(apiResponse));

        expect(response.status()).toEqual(201);
        expect(apiResponse.message).toEqual('success create refund');
    }

    async createWithoutBankAccountRefunds(basic_auth, refund_data) {
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + `/internal/invoices/refunds`, {
            headers: {
                'Content-type': 'application/json',
                'Authorization': basic_auth
            },
            data: {
                "user_id": refund_data.user_id,
                "reference_id": refund_data.ref_id,
                "reference_type": refund_data.ref_type,
                "description": refund_data.desc
            }
        });
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + `/internal/invoices/refunds`);
        console.log('response: '+ JSON.stringify(apiResponse));

        expect(response.status()).toEqual(422);
        expect(apiResponse.message).toEqual('missing bank account info for refund');
        expect(apiResponse.error_code).toEqual(1024);
    }

    async createRefundseWallet(basic_auth, refund_data) {
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + `/internal/invoices/refunds`, {
            headers: {
                'Content-type': 'application/json',
                'Authorization': basic_auth
            },
            data: {
                "user_id": refund_data.user_id,
                "reference_id": refund_data.ref_id,
                "reference_type": refund_data.ref_type,
                "description": refund_data.desc
            }
        });
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + `/internal/invoices/refunds`);
        console.log('response: '+ JSON.stringify(apiResponse));

        expect(response.status()).toEqual(201);
        expect(apiResponse.message).toEqual('success create refund');
    }

    async createUnpaidInvoiceRefunds(basic_auth, refund_data) {
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + `/internal/invoices/refunds`, {
            headers: {
                'Content-type': 'application/json',
                'Authorization': basic_auth
            },
            data: {
                "user_id": refund_data.user_id,
                "reference_id": refund_data.ref_id,
                "reference_type": refund_data.ref_type,
                "description": refund_data.desc,
                "bank_code": refund_data.bank_code,
                "account_holder_name": refund_data.account_holder_name,
                "account_number": refund_data.account_number
            }
        });
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + `/internal/invoices/refunds`);
        console.log('response: '+ JSON.stringify(apiResponse));

        expect(response.status()).toEqual(422);
        expect(apiResponse.message).toEqual('valid payment request for refund not found');
        expect(apiResponse.error_code).toEqual(1023);
    }
}

module.exports = {RefundsAPI}
