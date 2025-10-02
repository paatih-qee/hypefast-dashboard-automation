const { BohoHomePage } = require('./BohoHomePage');
const { BohoProductDetailPage } = require('./BohoProductDetailPage');
const { BohoCartPage } = require('./BohoCartPage');
const { BohoCheckoutpage } = require('./BohoCheckoutPage');
const { BohoOrderPaymentPage } = require('./BohoOrderPaymentPage');
const { BohoMyAccountPage } = require('./BohoMyAccountPage');
const { BohoOrderReceivedPage } = require('./BohoOrderReceivedPage')


class BohoD2C {
  constructor(page) {
    this.page = page;
    this.bohoHomePage = new BohoHomePage(this.page)
    this.bohoProductDetailPage = new BohoProductDetailPage(this.page)
    this.bohoCartPage = new BohoCartPage(this.page)
    this.bohoCheckoutpage = new BohoCheckoutpage(this.page)
    this.bohoOrderPaymentPage = new BohoOrderPaymentPage(this.page)
    this.bohoMyAccountPage = new BohoMyAccountPage(this.page)
    this.bohoOrderReceivedPage = new BohoOrderReceivedPage(this.page)
    
  }

  getBohoMyAccountPage() {
    return this.bohoMyAccountPage;
  } 

  getBohoOrderPaymentPage() {
    return this.bohoOrderPaymentPage;
  }

  getBohoCheckoutpage() {
    return this.bohoCheckoutpage;
  }

  getBohoCartPage() {
    return this.bohoCartPage; 
  }

  getBohoHomePage() {
    return this.bohoHomePage;
  }
  getBohoProductDetailPage(){
    return this.bohoProductDetailPage;
  }

  getBohoOrderReceivedPage() {
    return this.bohoOrderReceivedPage;
  }
}
module.exports = { BohoD2C };
