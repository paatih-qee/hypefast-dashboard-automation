const {Discount_CreateDiscountPage} = require('./Discount_CreateDiscountPage');
const {HomePage} = require('./HomePage');
const {LoginPage} = require('./LoginPage');
const {Promotion_DiscountPage} = require('./Promotion_DiscountPage');
const {Promotion_VoucherPage} = require('./Promotion_VoucherPage');
const {Voucher_CreateVoucherPage} = require('./Voucher_CreateVoucherPage');
const {Discount_DuplicateDiscountPromotionPage} = require('./Discount_DuplicateDiscountPromotionPage');
const {Voucher_EditVoucherPage} = require('./Voucher_EditVoucherPage');
const {Discount_EditDiscountPage} = require('./Discount_EditDiscountPage');

class MarketingDashboard {
constructor(page) {
    this.page = page;
    this.discount_CreateDiscountPage = new Discount_CreateDiscountPage(this.page);
    this.homePage = new HomePage(this.page);
    this.loginPage = new LoginPage(this.page);
    this.promotion_DiscountPage = new Promotion_DiscountPage(this.page);
    this.promotion_VoucherPage = new Promotion_VoucherPage(this.page);
    this.voucher_CreateVoucherPage = new Voucher_CreateVoucherPage(this.page);
    this.discount_DuplicateDiscountPromotionPage = new Discount_DuplicateDiscountPromotionPage(this.page);
    this.voucher_EditVoucherPage = new Voucher_EditVoucherPage(this.page);
    this.discount_EditDiscountPage = new Discount_EditDiscountPage(this.page);
}

getDiscount_EditDiscountPage (){
    return this.discount_EditDiscountPage;
}
getDiscount_CreateDiscountPage(){
    return this.discount_CreateDiscountPage;
}
getHomePage(){
    return this.homePage;
}
getLoginPage(){
    return this.loginPage;
}
getPromotion_DiscountPage(){
    return this.promotion_DiscountPage;
}
getPromotion_VoucherPage(){
    return this.promotion_VoucherPage;
}
getVoucher_CreateVoucherPage(){
    return this.voucher_CreateVoucherPage;
}
getDiscount_DuplicateDiscountPromotionPage(){
    return this.discount_DuplicateDiscountPromotionPage;
}
getVoucher_EditVoucherPage(){
    return this.voucher_EditVoucherPage;
}
}
module.exports = {MarketingDashboard};