const { CessaHomePage } = require('./CessaHomePage');
const { CessaProductDetailPage } = require('./CessaProductDetailPage');
const { CessaCartPage } = require('./CessaCartPage');
const { CessaCheckoutpage } = require('./CessaCheckoutPage');
const { CessaOrderPaymentPage } = require('./CessaOrderPaymentPage');
const {CessaMyAccountPage} = require('./CessaMyAccountPage');
const {CessaOrderReceivedPage} = require('./CessaOrderReceivedPage');

class CessaD2C {
  constructor(page) {
    this.page = page;
    this.cessaOrderReceivedPage = new CessaOrderReceivedPage(this.page)
    this.cessaHomePage = new CessaHomePage(this.page);
    this.cessaProductDetailPage = new CessaProductDetailPage(this.page);
    this.cessaCartPage = new CessaCartPage(this.page);
    this.cessaCheckoutPage = new CessaCheckoutpage(this.page);
    this.cessaOrderPaymentPage = new CessaOrderPaymentPage(this.page);
    this.cessaMyAccountPage = new CessaMyAccountPage(this.page);
  }

  getCessaOrderReceivedPage() {
    return this.cessaOrderReceivedPage;
  }

  getCessaMyAccountPage() {
    return this.cessaMyAccountPage;
  }

  getCessaOrderPaymentPage() {
    return this.cessaOrderPaymentPage;
  }
  getCessaCheckoutPage() {
    return this.cessaCheckoutPage;
  }

  getCessaHomePage() {
    return this.cessaHomePage;
  }

  getCessaProductDetailPage(){
    return this.cessaProductDetailPage;
  }

  getCessaCartPage() {
    return this.cessaCartPage;
  }

}
module.exports = { CessaD2C };
