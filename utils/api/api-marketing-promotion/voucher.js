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

// Cleanup Voucher

async getAllVouchersByStatus(cookies,state){
    let endpoint = '/master-promotions?channel=&type=shop_voucher%2Cproduct_voucher&status='+state;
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
    expect.soft(response.status()).toEqual(200);
    return apiResponse
}

async deleteVouchers(cookies,id){
    let endpoint = '/vouchers/'+id;
    let response = await this.apiContext.delete(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });

    let apiResponse = await response.json();
    let status = await response.status();

    if (status === 200) {
        console.log('VOUCHER SUCCESSFULLY DELETED')
    } else {
        console.log('FAILED TO DELETE VOUCHER, PLEASE CHECK THIS ISSUE')
    }

    console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response status : '+ status);
    console.log('response: '+ JSON.stringify(apiResponse));

    // expect.soft(response.status()).toEqual(200);
}

async endVouchers(cookies,id){
    let endpoint = '/vouchers/'+id+'/end';
    let response = await this.apiContext.patch(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });

    let apiResponse = await response.json();
    let status = await response.status();

    if (status === 200) {
        console.log('VOUCHER SUCCESSFULLY ENDED')
    } else {
        console.log('FAILED TO ENDED VOUCHER, PLEASE CHECK THIS ISSUE')
    }

    console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response status : '+ status);
    console.log('response: '+ JSON.stringify(apiResponse));

    // expect.soft(response.status()).toEqual(200);
}

async deleteAllVouchers(cookies, state){
    var response = await this.getAllVouchersByStatus(cookies,state);
    var parent_discount = (response.data).length ;
    if ( parent_discount > 0){
        for (let i = 0 ; i < parent_discount; i++){
            var child_discount = (response.data[i].details).length;
            for (let j = 0 ; j <  child_discount ; j++) {
                await this.deleteVouchers(cookies,response.data[i].details[j].id);
            }
        }
    } else {
        console.log(`already has no ${state} vouchers in list`);
    }
    console.log('vouchers deleted')
}

async endAllOngoingVouchers(cookies){
    var state = 'running'
    var response = await this.getAllVouchersByStatus(cookies,state);
    var parent_discount = (response.data).length ;
    if ( parent_discount > 0){
        for (let i = 0 ; i < parent_discount; i++){
            var child_discount = (response.data[i].details).length;
            for (let j = 0 ; j <  child_discount ; j++) {
                await this.endVouchers(cookies,response.data[i].details[j].id);
            }
        }
    } else {
        console.log('already has no running vouchers in list');
    }
    console.log('vouchers ended')
}

}
module.exports = {VoucherAPI};