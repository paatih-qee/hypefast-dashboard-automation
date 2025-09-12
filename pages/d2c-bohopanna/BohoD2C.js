const { BohoHomePage } = require('./BohoHomePage');
const { BohoProductDetailPage } = require('./BohoProductDetailPage');


class BohoD2C {
  constructor(page) {
    this.page = page;
    this.bohoHomePage = new BohoHomePage(this.page)
    this.bohoProductDetailPage = new BohoProductDetailPage(this.page)
    
  }

  getBohoHomePage() {
    return this.bohoHomePage;
  }
  getBohoProductDetailPage(){
    return this.bohoProductDetailPage;
  }
}
module.exports = { BohoD2C };
