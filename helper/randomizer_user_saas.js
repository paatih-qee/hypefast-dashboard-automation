const RandomName = async ()  => {
    var randomName = "SDET Random ";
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

const RandomSku = async () => {
    var possible = "abcdefghijklmnopqrstuvwxyz";
    var randomSku1 = '';
    var randomSku2 = '';
    var randomSku = '';

    for (var i = 0; i < 5; i++){
        randomSku1 += possible.charAt(Math.floor(Math.random() * possible.length));
        randomSku2 += possible.charAt(Math.floor(Math.random() * possible.length));
    }

    randomSku = randomSku1 + "-" + randomSku2
    return randomSku;
}

const RegisterRandomName = async ()  => {
    var randomName = "Reg name ";
    var possible = "abcdefghijklmnopqrstuvwxyz";

    for (var i = 0; i < 5; i++)
    randomName += possible.charAt(Math.floor(Math.random() * possible.length));
   return randomName;
}

const RandomPhoneNumber = async ()  => {
    const phone_number1 = "+62866"+Math.floor(100000 + Math.random() * 900000)+""
    console.log(phone_number1 + "pertama");
    let str = phone_number1;
    let phone_number = str.replace(/0/g, "2");
    console.log("--------");
    console.log(phone_number);
    console.log("--------");

    return phone_number;
}

const phonNumber = async () => {
    const phone_number = "8666"+Math.floor(100000 + Math.random() * 900000)+""
    return phone_number;
}

const RandomRecipientPhone = async ()  => {
    return "+62866" + Math.floor(10000000 + Math.random() * 999999) +""
}

const RandomEmail = async ()  => {
    var randomEmail = '';
    var characters       = 'abcdefghijklmnopqrstuvwxyz';
    var charactersLength = characters.length;
    for ( var i = 0; i < 6; i++ ) {
      randomEmail += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    randomEmail = 'test_' + randomEmail + '@sdet.com';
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

const RandomNIK = async ()  => {
    var nik = ''
    for (var i = 0; i < 6; i++) {
        nik += Math.floor(Math.random() * 10);
    }
    nik += Math.floor(Math.random() * 100).toString().padStart(2, '0');
    nik += Math.floor(Math.random() * 31).toString().padStart(2, '0');
    nik += Math.floor(Math.random() * 12).toString().padStart(2, '0');
    nik += Math.floor(Math.random() * (2003 - 1950) + 1950);

    return nik;
}

const RandomNIB = async ()  => {
    var nib = ''
    for (var i = 0; i < 13; i++) {
        nib += Math.floor(Math.random() * 10);
      }

    return nib;
}

const RandomVirtualProductBundlingname = async () => {
    const bundling_name = "ZZ Bundling "+Math.random().toString(36).substring(3,9)+""
    return bundling_name;
}

const RandomCatalogName = async ()  => {
    const catalog_name = "Catalog "+Math.random().toString(36).substring(3,9)+""
    return catalog_name;
}

const RandomVoucherName = async ()  => {
    const voucher_name = "Voucher "+Math.random().toString(36).substring(3,9)+""
    return voucher_name;
}

const RandomPromotionName = async ()  => {
    const catalog_name = "Promotion "+Math.random().toString(36).substring(3,9)+""
    return catalog_name;
}

const RandomProductName = async ()  => {
    const product_name = "Product melaka "+Math.random().toString(36).substring(3,9)+""
    return product_name;
}

const RandomChat = async ()  => {
    const product_name = "Autochat"+Math.random().toString(36).substring(3,9)+""
    return product_name;
}

const RandomBusinessName = async ()  => {
    var randomBusinessName = '';
    var characters       = 'abcdefghijklmnopqrstuvwxyz';
    var charactersLength = characters.length;
    for ( var i = 0; i < 5; i++ ) {
      randomBusinessName += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    randomBusinessName = 'Bisnis ' + randomBusinessName;
   return randomBusinessName;
}

const RandomNewPhoneNumber = async ()  => {
    const phone_number = "835"+Math.floor(Math.random() * 1000000000).toString().substr(0, 9)
    return phone_number;
}

const generateRandomPhoneNumber = async () => {
    const prefix = '0899'; 
    let phoneNumber = prefix;

    for (let i = 0; i < 8; i++) {
        phoneNumber += Math.floor(Math.random() * 10);
    }
    return phoneNumber; 
};

module.exports = {phonNumber, RandomVoucherName, RandomVirtualProductBundlingname, RegisterRandomName, RandomPhoneNumber, RandomEmail, RandomPassword, RandomName, RandomShopVoucherName, RandomProductVoucherName, RandomVoucherCode, RandomDiscountName, RandomChar, RandomNIK, RandomNIB, RandomCatalogName, RandomRecipientPhone, RandomSku, RandomProductName, RandomPromotionName, RandomChat, RandomBusinessName, RandomNewPhoneNumber, generateRandomPhoneNumber};