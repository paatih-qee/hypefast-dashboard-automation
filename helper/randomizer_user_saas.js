const RandomName = async ()  => {
    var randomName = "Random ";
    var possible = "abcdefghijklmnopqrstuvwxyz";

    for (var i = 0; i < 5; i++)
    randomName += possible.charAt(Math.floor(Math.random() * possible.length));
   return randomName;
}

const RandomChar = async ()  => {
    var possible = "abcdefghijklmnopqrstuvwxyz";
    var randomName1 = '';
    var randomName2 = '';
    var randomName = '';

    for (var i = 0; i < 5; i++){
    randomName1 += possible.charAt(Math.floor(Math.random() * possible.length));
    randomName2 += possible.charAt(Math.floor(Math.random() * possible.length));
    }
    
    randomName = randomName1 + " " + randomName2
    return randomName;
}

const RegisterRandomName = async ()  => {
    var randomName = "Reg name ";
    var possible = "abcdefghijklmnopqrstuvwxyz";

    for (var i = 0; i < 5; i++)
    randomName += possible.charAt(Math.floor(Math.random() * possible.length));
   return randomName;
}

const RandomPhoneNumber = async ()  => {
    const phone_number = "+6281281"+Math.floor(100000 + Math.random() * 900000)+""
    return phone_number;
}

const RandomEmail = async ()  => {
    var randomEmail = '';
    var characters       = 'abcdefghijklmnopqrstuvwxyz';
    var charactersLength = characters.length;
    for ( var i = 0; i < 5; i++ ) {
      randomEmail += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    randomEmail = 'test_' + randomEmail + '@mail.com';
   return randomEmail;
}

const RandomPassword = async ()  => {
    const random_password = 'QWer' + (Math.floor(Math.random()*9000) + 1000);
    return random_password;
}

const RandomShopVoucherName = async ()  => {
    const voucher_name = "Automation Shop Voucher "+Math.random().toString(36).substring(3,9)+""
    return voucher_name;
}

const RandomProductVoucherName = async ()  => {
    const voucher_name = "Automation Product Voucher "+Math.random().toString(36).substring(3,9)+""
    return voucher_name;
}

const RandomVoucherCode = async ()  => {
    const voucher_code = Math.random().toString(36).substring(4,9)
    return voucher_code.toUpperCase();
}

const RandomDiscountName = async ()  => {
    const voucher_name = "Automation Discount "+Math.random().toString(36).substring(3,9)+""
    return voucher_name;
}

module.exports = {RegisterRandomName, RandomPhoneNumber, RandomEmail, RandomPassword, RandomName, RandomShopVoucherName, RandomProductVoucherName, RandomVoucherCode, RandomDiscountName, RandomChar};