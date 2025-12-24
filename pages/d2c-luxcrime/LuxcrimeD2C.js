const { LuxcrimeHomePage } = require('./LuxcrimeHomePage');
const { LuxcrimeProductDetailPage } = require('./LuxcrimeProductDetailPage');
const { LuxcrimeCartPage } = require('./LuxcrimeCartPage');
const { LuxcrimeCheckoutPage } = require('./LuxcrimeCheckoutPage');
const { LuxcrimeOrderPaymentPage } = require('./LuxcrimeOrderPaymentPage');
const { LuxcrimeMyAccountPage } = require('./LuxcrimeMyAccountPage');
const { LuxcrimeOrderReceivedPage } = require('./LuxcrimeOrderReceivedPage');

class LuxcrimeD2C {
  constructor(page) {
    this.page = page;
    this.luxcrimeOrderReceivedPage = new LuxcrimeOrderReceivedPage(this.page)
    this.luxcrimeHomePage = new LuxcrimeHomePage(this.page);
    this.luxcrimeProductDetailPage = new LuxcrimeProductDetailPage(this.page);
    this.luxcrimeCartPage = new LuxcrimeCartPage(this.page);
    this.luxcrimeCheckoutPage = new LuxcrimeCheckoutPage(this.page);
    this.luxcrimeOrderPaymentPage = new LuxcrimeOrderPaymentPage(this.page);
    this.luxcrimeMyAccountPage = new LuxcrimeMyAccountPage(this.page);
  }

  getLuxcrimeOrderReceivedPage() {
    return this.luxcrimeOrderReceivedPage;
  }

  getLuxcrimeMyAccountPage() {
    return this.luxcrimeMyAccountPage;
  }

  getLuxcrimeOrderPaymentPage() {
    return this.luxcrimeOrderPaymentPage;
  }

  getLuxcrimeCheckoutPage() {
    return this.luxcrimeCheckoutPage;
  }

  getLuxcrimeHomePage() {
    return this.luxcrimeHomePage;
  }

  getLuxcrimeProductDetailPage(){
    return this.luxcrimeProductDetailPage;
  }

  getLuxcrimeCartPage() {
    return this.luxcrimeCartPage;
  }
  
}

module.exports = { LuxcrimeD2C };