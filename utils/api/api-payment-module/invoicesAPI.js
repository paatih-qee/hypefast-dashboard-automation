const { expect } = require("@playwright/test");

class InvoicesAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async createPaymentInvoice (basic_auth, invoices) {
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + '/internal/invoices', {
            headers: {
                'Content-type': 'application/json',
                'Authorization': basic_auth
            },
            data:
            {
                "type": "xendit",
                "invoice": {
                  "user_id": invoices.user_id,
                  "invoice_ref": invoices.ref, // random ex : CTLOG-9989293
                  "reference_id": invoices.ref_id, // static
                  "reference_type": invoices.ref_type, // static
                  "payor_name": invoices.payor_name,
                  "payor_phone_number": invoices.payor_phone,
                  "payor_email": invoices.payor_email,
                  "invoice_duration": 3600,
                  "amount": invoices.amount,
                  "description": "create invoice payment testing",
                  "success_redirect_url": 'www.google.com/search?q=success',
                  "failure_redirect_url": 'www.google.com/search?q=failed'
                }
            }
        });

        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/invoices');
        console.log('response: '+ JSON.stringify(apiResponse));

        expect(response.status()).toEqual(200);
        expect(apiResponse.message).toEqual('success create invoice')
    }

    async createPaymentInvoiceWithExistingInvoiceRef (basic_auth, invoices) {
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + '/internal/invoices', {
            headers: {
                'Content-type': 'application/json',
                'Authorization': basic_auth
            },
            data:
            {
                "type": "xendit",
                "invoice": {
                  "user_id": invoices.user_id,
                  "invoice_ref": 'CTLOG-12345679', // random ex : CTLOG-9989293
                  "reference_id": invoices.ref_id, // static
                  "reference_type": invoices.ref_type, // static
                  "payor_name": invoices.payor_name,
                  "payor_phone_number": invoices.payor_phone,
                  "payor_email": invoices.payor_email,
                  "invoice_duration": 3600,
                  "amount": invoices.amount,
                  "description": "create invoice payment testing",
                  "success_redirect_url": 'www.google.com/search?q=success',
                  "failure_redirect_url": 'www.google.com/search?q=failed'
                }
            }
        });

        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/invoices');
        console.log('response: '+ JSON.stringify(apiResponse));

        expect(response.status()).toEqual(422);
        expect(apiResponse.message).toEqual('cannot proceed because invoice with same invoice_ref is already exist');
        expect(apiResponse.error_code).toEqual(1011)
    }

    async createPaymentInvoiceWithInvalidParams(basic_auth) {
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + '/internal/invoices', {
            headers: {
                'Content-type': 'application/json',
                'Authorization': basic_auth
            },
            data:
            {
                "type": "xendit",
                "invoice": {
                  "user_id": '',
                  "invoice_ref": '',
                  "reference_id": '', // static
                  "reference_type": '', // static
                  "payor_name": '',
                  "payor_phone_number": '',
                  "payor_email": '',
                  "invoice_duration": 0,
                  "amount": 0,
                  "description": '',
                  "success_redirect_url": '',
                  "failure_redirect_url": ''
                }
            }
        });

        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + '/invoices');
        console.log('response: '+ JSON.stringify(apiResponse));

        expect(response.status()).toEqual(400);
        expect(apiResponse.message).toEqual('Error on request body validation');
        expect(apiResponse.error_code).toEqual(1005);
        // assert list invalid field
        expect(apiResponse.errors[0].field).toEqual('CreateInvoiceRequest.Invoice.UserID');
        expect(apiResponse.errors[1].field).toEqual('CreateInvoiceRequest.Invoice.InvoiceRef');
        expect(apiResponse.errors[2].field).toEqual('CreateInvoiceRequest.Invoice.ReferenceID');
        expect(apiResponse.errors[3].field).toEqual('CreateInvoiceRequest.Invoice.ReferenceType');
        expect(apiResponse.errors[4].field).toEqual('CreateInvoiceRequest.Invoice.PayorName');
        expect(apiResponse.errors[5].field).toEqual('CreateInvoiceRequest.Invoice.PayorPhoneNumber');
        expect(apiResponse.errors[6].field).toEqual('CreateInvoiceRequest.Invoice.PayorEmail');
        expect(apiResponse.errors[7].field).toEqual('CreateInvoiceRequest.Invoice.InvoiceDuration');
        expect(apiResponse.errors[8].field).toEqual('CreateInvoiceRequest.Invoice.Amount');
        expect(apiResponse.errors[9].field).toEqual('CreateInvoiceRequest.Invoice.Description');
        expect(apiResponse.errors[10].field).toEqual('CreateInvoiceRequest.Invoice.SuccessRedirectURL');
        expect(apiResponse.errors[11].field).toEqual('CreateInvoiceRequest.Invoice.FailureRedirectURL');

        for (let i = 0; i <=11; i++) {
            expect(apiResponse.errors[i].tag).toEqual('required');
            expect(apiResponse.errors[i].value).toEqual('');
        }
    }

    async releaseInvoicePayment(basic_auth, invoices_id){
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + `/internal/invoices/${invoices_id}/release`, {
            headers: {
                'Content-type': 'application/json',
                'Authorization': basic_auth
            }
        });

        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + `/internal/invoices/${invoices_id}/release`);
        console.log('response: '+ JSON.stringify(apiResponse));
        expect(response.status()).toEqual(200);
        expect(apiResponse.message).toEqual('success release payment');
    }

    async releaseInvalidInvoicePayment(basic_auth){
        const invoices_id = '1000000002'
        let response = await this.apiContext.post(process.env.PAYMENT_API_BASE_URL + `/internal/invoices/${invoices_id}/release`, {
            headers: {
                'Content-type': 'application/json',
                'Authorization': basic_auth
            }
        });

        const apiResponse = await response.json();

        console.log('URL: '+ process.env.PAYMENT_API_BASE_URL + `/internal/invoices/${invoices_id}/release`);
        console.log('response: '+ JSON.stringify(apiResponse));
        expect(response.status()).toEqual(422);
        expect(apiResponse.message).toEqual('invalid invoice status for release payment');
        expect(apiResponse.error_code).toEqual(1018);
    }

}

module.exports = {InvoicesAPI}
