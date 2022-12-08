const { expect } = require("@playwright/test");

class VoucherAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getVoucherCodePrefix(cookies){
    let endpoint = '/vouchers/code-prefix';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('status: '+ response.status());
    console.log('response: '+ JSON.stringify(apiResponse));

    // assertion
    expect(response.status()).toEqual(200);
}

async getVoucherProduct(cookies){
    let endpoint = '/voucher/product';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('status: '+ response.status());
    console.log('response: '+ JSON.stringify(apiResponse));

    // assertion
    expect(response.status()).toEqual(200);
}

async getVoucherShop(cookies){
    let endpoint = '/promotion/voucher/shop';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('status: '+ response.status());
    console.log('response: '+ JSON.stringify(apiResponse));

    // assertion
    expect(response.status()).toEqual(200);
}

async getDuplicateVoucher(cookies, voucher_id){
    let endpoint = '/voucher/' + voucher_id + '/duplicate';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('status: '+ response.status());
    console.log('response: '+ JSON.stringify(apiResponse));

    // assertion
    expect(response.status()).toEqual(200);
}

async getVoucherDetailProductList(cookies,voucher_id){
    let endpoint = '/vouchers/'+voucher_id+'/products';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('status: '+ response.status());
    console.log('response: '+ JSON.stringify(apiResponse));

    // assertion
    expect(response.status()).toEqual(200);

}

async deleteVoucher(cookies,voucher_id){
    let endpoint = '/voucher/'+voucher_id;
    let response = await this.apiContext.delete(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();

    // assertion
    expect(response.status()).toEqual(200);
}

async getVoucherDetails(cookies, voucher_id){
    let endpoint = '/vouchers/' + voucher_id;
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('status: '+ response.status());
    console.log('response: '+ JSON.stringify(apiResponse));

    // assertion
    expect(response.status()).toEqual(200);

}

// E2E Shop Voucher //
async createVoucherShop(cookies){
    let endpoint = '/vouchers/' + voucher_id;
    let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('status: '+ response.status());
    console.log('response: '+ JSON.stringify(apiResponse));

    // assertion
    expect(response.status()).toEqual(200);
}

async getDetailsVoucherShop(cookies,id){}

async editDetailsVoucherShop(cookies,id){}

async deleteVoucherShop(cookies,id){}

async getVoucherShopAlreadyDeleted(cookies,id){}

// E2E Product Voucher //
async createVoucherProduct(cookies){}

async getDetailsVoucherProduct(cookies,id){}

async editDetailsVoucherProduct(cookies,id){}

async deleteVoucherProduct(cookies,id){}

async getVoucherProductAlreadyDeleted(cookies,id){}

}
module.exports = {VoucherAPI};