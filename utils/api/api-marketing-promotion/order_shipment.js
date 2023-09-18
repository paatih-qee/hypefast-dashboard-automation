const { expect } = require("@playwright/test");
const env = process.env.ENV;

class OrderShipmentAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async updateOrderDeliveryStatus(status){
    // TODO function update status
}
}

module.exports = {OrderShipmentAPI};
