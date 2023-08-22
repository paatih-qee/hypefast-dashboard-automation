const { expect } = require("@playwright/test");

class InvoicesAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async createInvoiceCheckout (cookies){
        let user_email = ''
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + '/invoices', {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            },
            data:
            // dummy
            {
                "type": "xendit",
                "invoice": {
                    "amount": 1800000,
                    "payor_email": user_email,
                    "description": "create invoice payment",
                    "success_redirect_url": "{redirect_url after success payment}",
                    "failure_redirect_url": "{redirect_url after failure payment}",
                    "channel_codes": ["BCA", "BNI", "BSI", "BRI", "MANDIRI", "CIMB", "PERMATA", "OVO", "DANA", "SHOPEEPAY", "LINKAJA", "QRIS"]
                }
            }
        });

        expect(response.status()).toEqual(201);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/invoices');
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

    async releaseInvoicePayment(cookies, invoices_id){
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + `/invoices/${invoices_id}/release`, {
            headers: {
                'Content-type': 'application/json',
                'Cookie':cookies
            }
        });

        expect(response.status()).toEqual(201);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + `/invoices/${invoices_id}/release`);
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

}

module.exports = {InvoicesAPI}
