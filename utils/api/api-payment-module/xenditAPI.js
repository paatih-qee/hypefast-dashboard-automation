const { expect } = require("@playwright/test");

class XenditAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async createInvoicePayment(id, external_id){
        let user_id = ''
        let user_email = ''
        let paid_at = '2020-01-14T02:32:50.912Z'
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + '/xendit/invoices', {
            headers: {
                'Content-type': 'application/json'
            },
            data:
            {
                // dummy
                "id": id,
                "external_id": external_id,
                "user_id": user_id,
                "is_high": false,
                "payment_method": "BANK_TRANSFER",
                "status": "PAID",
                "merchant_name": "Xendit",
                "amount": 88888,
                "paid_amount": 88888,
                "bank_code": "MANDIRI",
                "paid_at": paid_at,
                "payer_email": user_email,
                "description": "Invoice callback test",
                "created": paid_at,
                "updated": paid_at,
                "currency": "IDR",
                "payment_channel": "MANDIRI",
                "payment_destination": "8458478548758748"
            }
        });

        expect(response.status()).toEqual(201);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/xendit/invoices');
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

    async refundInvoicePayment(id, reference_id){
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + '/xendit/refunds', {
            headers: {
                'Content-type': 'application/json'
            },
            data:
            {
                // dummy
                "payment_request_id": id,
                "reference_id": reference_id,
                "currency":"IDR",
                "reason":"CANCELLATION"
            }
        });

        expect(response.status()).toEqual(201);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/xendit/refunds');
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

    async disbursementInvoicePayment(){
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + '/xendit/disbursements', {
            headers: {
                'Content-type': 'application/json'
            },
            data:
            {
                // dummy
                "externalID": 'disb-1475459775872',
                "amount": 90000,
                "bankCode": 'BCA',
                "accountHolderName": 'MICHAEL CHEN',
                "accountNumber": '1234567890',
                "description": 'Reimbursement for shoes'
            }
        });

        expect(response.status()).toEqual(201);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/xendit/disbursements');
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

}
module.exports = {XenditAPI}
