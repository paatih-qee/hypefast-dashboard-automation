const { expect } = require("@playwright/test");

class DiscountAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getDiscountDetails(cookies, discount_id){
    let endpoint = '/discounts/'+discount_id;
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

async getDiscountDetailsProductList(cookies, discount_id){
    let endpoint = '/discounts/'+discount_id+'/products';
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

async getDiscountDetails(cookies, discount_id){
    let endpoint = '/discounts/'+discount_id;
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

async getAllDiscountList(cookies){
    let endpoint = '/master-promotions?channel=&type=discount';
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
}

async getDiscountWithStatus(cookies,state){
    let endpoint = '/master-promotions?channel=&type=discount&status='+state;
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

async deleteDiscount(cookies,id){
    let endpoint = '/discounts/'+id;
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
        console.log('DISCOUNT SUCCESSFULLY DELETED')
    } else {
        console.log('FAILED TO DELETE DISCOUNT, PLEASE CHECK THIS ISSUE')
    }

    console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response status : '+ status);
    console.log('response: '+ JSON.stringify(apiResponse));
    // assertion
    //expect.soft(response.status()).toEqual(200);
}

async endDiscount(cookies,id){
    let endpoint = '/discounts/'+id+'/end';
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
        console.log('DISCOUNT SUCCESSFULLY ENDED')
    } else {
        console.log('FAILED TO ENDED DISCOUNT, PLEASE CHECK THIS ISSUE')
    }

    console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response status : '+ status);
    console.log('response: '+ JSON.stringify(apiResponse));

    // assertion
    // expect.soft(response.status()).toEqual(200);
}

async deleteAllDiscount(cookies,state){
    var response = await this.getDiscountWithStatus(cookies,state);
    var parent_discount = (response.data).length ;
    if ( parent_discount > 0){
        for (let i = 0 ; i < parent_discount; i++){
            var child_discount = (response.data[i].details).length;
            for (let j = 0 ; j <  child_discount ; j++) {
                await this.deleteDiscount(cookies,response.data[i].details[j].id);
            }
        }
    } else {
        console.log('already has no scheduled discount in list');
    }
    console.log('delete discount')
}

async endAllOngoingDiscount(cookies){
    var state = 'running'
    var response = await this.getDiscountWithStatus(cookies,state);
    var parent_discount = (response.data).length ;
    if ( parent_discount > 0){
        for (let i = 0 ; i < parent_discount; i++){
            var child_discount = (response.data[i].details).length;
            for (let j = 0 ; j <  child_discount ; j++) {
                await this.endDiscount(cookies,response.data[i].details[j].id);
            }
        }
    } else {
        console.log('already has no running discount in list');
    }
    console.log('end discount')
}


}
module.exports = {DiscountAPI};