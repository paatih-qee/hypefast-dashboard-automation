const { expect } = require("@playwright/test");

class Loyalty_MainPage {

constructor(page) {
    this.page = page;
    // headers
    this.user_point = '[data-testid="claimed-voucher-card__text__points__value"]';
    this.goTo_riwayatPoint = '[data-testid="claimed-voucher-card__link__points_histories"]';
    this.voucher_tersedia_tab = '[data-testid="claimable-vouchers-tab"]';
    this.voucher_saya_tab = '[data-testid="claimed-vouchers-tab"]';
    this.voucher_tersedia_name = '[data-testid="claimed-voucher-card__text__label"]';
    this.voucher_tersedia_claim_button = '[data-testid="claimed-voucher-card__button__claim-voucher"]'
    this.required_point_voucher_tersedia = '[data-testid="claimed-voucher-card__text__required-points"]'
    this.point_value_usage = '[data-testid="point-history__value__points"]>> nth=1'
    this.gunakan_voucher_button = '[data-testid="claimed-voucher-card__button__apply-voucher"]'
    this.Back_icon_From_Riwayat_point = '[data-testid="loyalty-app__link"]'
    this.Go_To_catalog_for_use_voucher = '[data-testid="claimed-voucher-card__link__catalog-url"]'
    this.voucher_amount = '[data-testid="claimed-voucher-card__title"]'
    this.voucher_loyalty_min_order = '[data-testid="claimed-voucher-card__text__minimum-amount"]'
    this.account_page_button = '[data-testid="loyalty-app"]'
    this.logout_button = '[data-testid="loyalty-profile-settings__button__logout"]'
    this.voucher_remaining_day = '[data-testid="claimed-voucher-card__text__validity"]'
    this.voucher_remaining_quota = '[data-testid="claimed-voucher-card__text__quota"]'
    this.account_redirect_link = '[data-testid="loyalty-app__text__redirect"]';
    this.verify_phone_button = '[data-testid="loyalty-profile-settings__button_phone-verify"]';
    this.verify_title = '[data-testid="whatsapp-verification-code__title"]';
    this.change_phone_number_button = '[data-testid="whatsapp-verification-code__button__change-phone"]';
    this.resend_code_button = '[data-testid="whatsapp-verification-code__button__request-code"]';
    this.otp_code = '[data-testid="whatsapp-verification-code__input__otp-code"]';
    this.error_message_otp = '[data-testid="whatsapp-verification-code__text__error-message"]';
    this.succes_message_otp = '[data-testid="loyalty-profile-settings__text__phone__hint"]';
    this.username = '[data-testid="loyalty-profile-settings__text__namevalue"]';
    this.email = '[data-testid="loyalty-profile-settings__text__emailvalue"]';
    this.phoneNumber = '[data-testid="loyalty-profile-settings__text__phonevalue"]';
    this.dateBirth = '[data-testid="loyalty-profile-settings__text__birthdatevalue"]';
    this.pos_text_transaction_riwayat_point = '[data-testid="point-history__title"]';
    this.pos_transaction_point = '[data-testid="point-history__value__points"]';
    this.pos_order_id_in_riwayat_poin = '[data-testid="point-history__value__invoice-id"]';
    this.invoiceId = '[data-testid="point-history__value__invoice-id"]';
    this.pointInfoText= '[data-testid="point-history__title"]>> nth=0';
    this.point_value = '[data-testid="point-history__value__points"]>> nth=0';
}

async userLogOut(){
    await this.page.waitForTimeout(2000); 
    await this.page.click(this.account_page_button)
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.logout_button)
    await this.page.waitForTimeout(1000); 

}

async UserCheckRiwayatPointBeforeClaim(PointData){

}

async UserUseVoucher(VoucherData, OrderData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserUseVoucher-----");
    console.log("=========================================");
    await this.page.click(this.voucher_saya_tab);

    await this.page.waitForTimeout(2000); 
    //await this.page.evaluate(() => {window.scrollBy(0, 500);});
    await this.page.evaluate(async () => {
        await new Promise((resolve) => {
            let totalHeight = 0;
            const distance = 100; // Jarak scroll per langkah (dalam piksel)
            const timer = setInterval(() => {
                const scrollHeight = document.body.scrollHeight;
                window.scrollBy(0, distance); // Scroll ke bawah
                totalHeight += distance;
                // Jika sudah mencapai bagian bawah, hentikan scroll
                if (totalHeight >= scrollHeight) {
                    clearInterval(timer);
                    resolve();
                }
            }, 100); // Interval waktu antara setiap scroll (dalam milidetik)
        });
    });

    const count = await this.page.locator(this.voucher_tersedia_name).count();
    console.log("<<<count>>>", count)
    for (let a = 0; a < count; a++) 
    {
        const text =  await this.page.locator(this.voucher_tersedia_name).nth(a).textContent();
        console.log(text)
        if (text === VoucherData.voucher_name) 
        {
            await this.page.waitForTimeout(2000);
            await this.page.click(this.gunakan_voucher_button+">> nth="+a, {timeout:20000});
            await this.page.waitForTimeout(1000); 
            //await this.page.click(this.Go_To_catalog_for_use_voucher,{timeout:20000});
            //await this.page.waitForTimeout(5000); 

            const href = await this.page.$eval('[data-testid="claimed-voucher-card__link__catalog-url"]', (element) => {
                const link = element.closest('a');  // Mengambil elemen <a> terdekat
                return link ? link.getAttribute('href') : null;  // Mengambil href dari <a> terdekat
              });
            console.log('Href:', href);  // Menampilkan href di console

            const url = new URL(href);  // Membuat objek URL dari href
            const voucherCode = url.searchParams.get('voucherCode');  // Ambil nilai dari query parameter voucherCode
            // Menampilkan nilai voucherCode
            console.log('Voucher Code:', voucherCode);
            OrderData.voucherCode = voucherCode

            // Membuka URL yang didapat di tab baru
            await this.page.goto(href, {timeout:60000});

            break
        } 
        
    }

}

async UserCheckRiwayatPointAfterClaim(VoucherData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserCheckRiwayatPointAfterClaim-----");
    console.log("=========================================");
    await this.page.click(this.voucher_saya_tab);

    await this.page.waitForTimeout(2000); 
    await this.page.evaluate(async () => {
        await new Promise((resolve) => {
            let totalHeight = 0;
            const distance = 100; 
            const timer = setInterval(() => {
                const scrollHeight = document.body.scrollHeight;
                window.scrollBy(0, -distance); 
                totalHeight += distance;
                if (totalHeight >= scrollHeight) {
                    clearInterval(timer);
                    resolve();
                }
            }, 100); 
        });
    });

    await this.page.waitForTimeout(1000); 

    await this.page.click(this.goTo_riwayatPoint);
    await this.page.waitForTimeout(2000); 
    var point_value_usage =  await this.page.textContent(this.point_value_usage);
    var points_value_usage =parseInt(point_value_usage.replace(/\D/g, ""))
    console.log('points_value_usage = ', point_value_usage)

    expect(VoucherData.required_point).toEqual(points_value_usage)
   
    await this.page.click(this.Back_icon_From_Riwayat_point);

    await this.page.waitForTimeout(2000); 


}

async UserGoToVoucherTersediaTab(){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserGoToVoucherTersediaTab-----");
    console.log("=========================================");
    await this.page.click(this.voucher_tersedia_tab);
    await this.page.waitForTimeout(2000); 
}

async UserGoToVoucherSayaTab(){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserGoToVoucherSayaTab-----");
    console.log("=========================================");
    await this.page.click(this.voucher_saya_tab);
    await this.page.waitForTimeout(2000); 
}

async UserCheckInitialPointThatTheyHave(PointData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserCheckInitialPointThatTheyHave-----");
    console.log("=========================================");
    await this.page.waitForTimeout(2000); 

    var point =  await this.page.textContent(this.user_point);
    var points =parseInt(point.replace(/\D/g, ""))
    PointData.initial_point = points
    console.log('PointData.initial_point = ', PointData.initial_point)

}

async UserClaimVoucher(VoucherData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserClaimVoucher-----");
    console.log("=========================================");

    await this.page.waitForTimeout(2000); 
    // await this.page.evaluate(() => {
    //     window.scrollBy(0, 5500);
    //   });

    await this.page.evaluate(async () => {
        await new Promise((resolve) => {
            let totalHeight = 0;
            const distance = 100; // Jarak scroll per langkah (dalam piksel)
            const timer = setInterval(() => {
                const scrollHeight = document.body.scrollHeight;
                window.scrollBy(0, distance); // Scroll ke bawah
                totalHeight += distance;
                // Jika sudah mencapai bagian bawah, hentikan scroll
                if (totalHeight >= scrollHeight) {
                    clearInterval(timer);
                    resolve();
                }
            }, 100); // Interval waktu antara setiap scroll (dalam milidetik)
        });
    });
    
      await this.page.waitForTimeout(2000); 

    const count = await this.page.locator(this.voucher_tersedia_name).count();
    console.log("<<<count>>>", count)
    for (let a = 0; a < count; a++) 
    {
        const text =  await this.page.locator(this.voucher_tersedia_name).nth(a).textContent();
        console.log(text)
        if (text === VoucherData.voucher_name) 
        {
            await this.page.waitForTimeout(2000);
            await this.page.click(this.voucher_tersedia_claim_button+">> nth="+a, {timeout:20000});
            await this.page.waitForTimeout(6000); 
            var name =  await this.page.textContent(this.voucher_tersedia_name+">> nth="+a);
            
            var required_point =  await this.page.textContent(this.required_point_voucher_tersedia+">> nth="+a);
            var required_points =parseInt(required_point.replace(/\D/g, ""))
            VoucherData.required_point = required_points
            console.log('VoucherData.required_point = ', VoucherData.required_point)

            
            var voucher_amount =  await this.page.textContent(this.voucher_amount+">> nth="+a);
            var voucher_amounts =parseInt(voucher_amount.replace(/\D/g, ""))
            VoucherData.voucher_amount = voucher_amounts
            console.log('VoucherData.voucher_amount = ', VoucherData.voucher_amount)


            console.log(name)
            console.log(required_point)
            } 
            
    }
}

async UserCheckPointAfterClaim(PointData, VoucherData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserCheckPointAfterClaim-----");
    console.log("=========================================")
    await this.page.waitForTimeout(3000); 

    var point_after =  await this.page.textContent(this.user_point);
    var points_after =parseInt(point_after.replace(/\D/g, ""))
    PointData.after_claim_point = points_after
    console.log('PointData.after_claim_point = ', PointData.after_claim_point)

    VoucherData.required_point 
    console.log('VoucherData.required_point = ', VoucherData.required_point)

    PointData.initial_point
    console.log('PointData.initial_point = ', PointData.initial_point)

    var remaining_point = PointData.initial_point - VoucherData.required_point
    console.log('remaining_point = ', remaining_point)
    await this.page.waitForTimeout(1000); 

    expect(remaining_point).toEqual(PointData.after_claim_point)
}

async UserCheckVoucherSucessClaim(VoucherData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserCheckVoucherSucessClaim-----");
    console.log("=========================================")
    
    await this.page.click(this.voucher_saya_tab);

    await this.page.waitForTimeout(2000); 
    await this.page.evaluate(async () => {
        await new Promise((resolve) => {
            let totalHeight = 0;
            const distance = 100; 
            const timer = setInterval(() => {
                const scrollHeight = document.body.scrollHeight;
                window.scrollBy(0, distance); 
                totalHeight += distance;
                if (totalHeight >= scrollHeight) {
                    clearInterval(timer);
                    resolve();
                }
            }, 100); 
        });
    });

    await this.page.waitForTimeout(2000); 

    const count = await this.page.locator(this.voucher_tersedia_name).count();
    console.log("<<<count>>>", count)

    let VoucherCount = 0;

    for (let a = 0; a < count; a++) 
    {
        const text =  await this.page.locator(this.voucher_tersedia_name).nth(a).textContent();
        console.log(text)
        
        if (text === VoucherData.voucher_name) {
            VoucherCount++; // Tambahkan counter jika teks adalah AUTO VOUCHER
        }
    }
    console.log("Jumlah AUTO VOUCHER:", VoucherCount);
    VoucherData.total_voucher = VoucherCount

    var total_voucher = VoucherData.total_initial_voucher + 1
    console.log("Jumlah total_voucher :", total_voucher);

    expect(total_voucher).toEqual(VoucherData.total_voucher)

}

async UserCheckVoucherSayaBeforeClaim(VoucherData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserCheckVoucherSayaBeforeClaim-----");
    console.log("=========================================")
    await this.page.click(this.voucher_saya_tab);

    await this.page.waitForTimeout(2000); 
    //await this.page.evaluate(() => {window.scrollBy(0, 500);});
    await this.page.evaluate(async () => {
        await new Promise((resolve) => {
            let totalHeight = 0;
            const distance = 100; // Jarak scroll per langkah (dalam piksel)
            const timer = setInterval(() => {
                const scrollHeight = document.body.scrollHeight;
                window.scrollBy(0, distance); // Scroll ke bawah
                totalHeight += distance;
                // Jika sudah mencapai bagian bawah, hentikan scroll
                if (totalHeight >= scrollHeight) {
                    clearInterval(timer);
                    resolve();
                }
            }, 100); // Interval waktu antara setiap scroll (dalam milidetik)
        });
    });

    await this.page.waitForTimeout(2000); 

    const count = await this.page.locator(this.voucher_tersedia_name).count();
    console.log("<<<count>>>", count)

    let VoucherCount = 0;

    for (let a = 0; a < count; a++) 
    {
        const text =  await this.page.locator(this.voucher_tersedia_name).nth(a).textContent();
        console.log(text)
        
        if (text === VoucherData.voucher_name) {
            VoucherCount++; // Tambahkan counter jika teks adalah AUTO VOUCHER
        }
    }
    console.log("Jumlah AUTO VOUCHER:", VoucherCount);
    VoucherData.total_initial_voucher = VoucherCount
}

async userVerifyPhoneNumberFromAccountRedirectLink(){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserVerfikasiNomorTelepon-----");
    console.log("=========================================");

    await this.page.waitForTimeout(2000);
    await this.page.click(this.account_redirect_link);

    await this.page.waitForSelector(this.verify_phone_button);
    await this.page.click(this.verify_phone_button);
    await this.page.waitForTimeout(1000);
}

async userInputVerificationCode(userData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserInputVerifikasiNomorTelfon-----");
    console.log("=========================================");

    await expect(this.page.locator(this.verify_title)).toContainText('Verifikasi Nomor');
    
    await this.page.locator(this.change_phone_number_button).isVisible();
    await this.page.locator(this.resend_code_button).isVisible();
    
    const otpCodeInput = await this.page.$$(this.otp_code);
    
    if (otpCodeInput.length !== userData.otpCode.length) {
        throw new Error('Jumlah input OTP tidak sesuai dengan jumlah digit OTP yang diberikan');
    }

    for(let i = 0; i < userData.otpCode.length; i++){
        await otpCodeInput[i].fill(userData.otpCode[i]);
        await this.page.waitForTimeout(500);
    }
}

async verifySuccesMessageOtp(){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserVerifikasiSuksesMessage-----");
    console.log("=========================================");
    await expect(this.page.locator(this.succes_message_otp)).toContainText('Nomor telepon sudah terverifikasi.');
}


async verifyDataUser(userData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserVerifikasiDataUser-----");
    console.log("=========================================");
    
    const usernameText = await this.page.locator(this.username).textContent();
    console.log('name = ', usernameText.trim(), 'userData name = ', userData.name);

    const emailText = await this.page.locator(this.email).textContent();
    console.log('email = ', emailText.trim(), 'userData email = ', userData.email);

    const phoneNumberText = await this.page.locator(this.phoneNumber).textContent();
    const formattedPhoneNumber = phoneNumberText.replace(/^\+62/, '0');
    console.log('formattedPhoneNumber = ', formattedPhoneNumber, 'userData phoneNumber = ', userData.phoneNumber);

    const dateString = await this.page.locator(this.dateBirth).textContent();
    const date = new Date(dateString);
    const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    const formattedDate = localDate.toISOString().split('T')[0];
    console.log('formattedDate = ', formattedDate, 'userDataDateOfBirth = ', userData.dateOfBirth);

    await expect(usernameText.trim()).toBe(userData.name);
    await expect(emailText.trim()).toBe(userData.email);
    await expect(formattedPhoneNumber).toBe(userData.phoneNumber);
    await expect(formattedDate).toBe(userData.dateOfBirth);
}

    async UserCheckVoucherTersediaBeforeClaim(VoucherData, voucher_data){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP UserCheckVoucherTersediaBeforeClaim-----");
        console.log("=========================================")
        await this.page.click(this.voucher_tersedia_tab);
    
        await this.page.waitForTimeout(2000); 
        //await this.page.evaluate(() => {window.scrollBy(0, 500);});
        await this.page.evaluate(async () => {
            await new Promise((resolve) => {
                let totalHeight = 0;
                const distance = 100; // Jarak scroll per langkah (dalam piksel)
                const timer = setInterval(() => {
                    const scrollHeight = document.body.scrollHeight;
                    window.scrollBy(0, distance); // Scroll ke bawah
                    totalHeight += distance;
                    // Jika sudah mencapai bagian bawah, hentikan scroll
                    if (totalHeight >= scrollHeight) {
                        clearInterval(timer);
                        resolve();
                    }
                }, 100); // Interval waktu antara setiap scroll (dalam milidetik)
            });
        });
    
        await this.page.waitForTimeout(2000); 
    
        const count = await this.page.locator(this.voucher_tersedia_name).count();
        console.log("<<<count>>>", count)
    
        let VoucherCount = 0;
        let voucherFound = false;
    
        for (let a = 0; a < count; a++) 
        {
            const text =  await this.page.locator(this.voucher_tersedia_name).nth(a).textContent();
            console.log(text)
            
            if (text === VoucherData.voucher_name) {
                VoucherCount++; // Tambahkan counter jika teks adalah sesuai dengan yang dibuat
                await this.page.waitForTimeout(2000);
                
                console.log("=====Voucher yang dibuat telah ditampilkan!=====")
                console.log("Validate data untuk : ", text)

                var voucherAmount =  await this.page.textContent(this.voucher_amount+">> nth="+a);
                var voucherAmount_int = voucherAmount.replace(/\D/g, "");
                console.log("Voucher loyalty discount amount = " + voucherAmount_int);
                expect(voucher_data.value).toEqual(voucherAmount_int)

                var voucherMinOrder =  await this.page.textContent(this.voucher_loyalty_min_order+">> nth="+a);
                var voucher_loyalty_min_order_int = voucherMinOrder.replace(/\D/g, "");
                console.log("Voucher loyalty min order = " + voucher_loyalty_min_order_int);
                expect(voucher_data.minimum_pembelian_value).toEqual(voucher_loyalty_min_order_int)

                var voucherRequiredPoint =  await this.page.textContent(this.required_point_voucher_tersedia+">> nth="+a);
                var voucherRequiredPoint_int = voucherRequiredPoint.replace(/\D/g, "");
                console.log("Voucher required point = " + voucherRequiredPoint_int);
                expect(voucher_data.loyalty_min_point).toEqual(voucherRequiredPoint_int)

                var voucherRemainingDay =  await this.page.textContent(this.voucher_remaining_day+">> nth="+a);
                var voucherRemainingDay_int = parseInt(voucherRemainingDay.replace(/\D/g, "")); 
                console.log("Voucher loyalty remaining day = " + voucherRemainingDay_int);
                expect(voucher_data.total_days).toEqual(voucherRemainingDay_int);

                var voucherRemainingQuota =  await this.page.textContent(this.voucher_remaining_quota+">> nth="+a);
                var voucherRemainingQuota_number = voucherRemainingQuota.replace(/\D+/g, '');
                console.log("Voucher loyalty remaining quota = " + voucherRemainingQuota_number);
                expect(voucher_data.voucher_quota).toEqual(voucherRemainingQuota_number);

                voucherFound = true;
                break; 
            }
        }
        if (!voucherFound) {
            throw new Error(`Voucher dengan nama ${VoucherData.voucher_name} tidak ditemukan!`);
        }    
        console.log("Jumlah voucher yang dibuat:", VoucherCount);
        VoucherData.total_initial_voucher = VoucherCount
    } 

    async goToVoucherMenuDashboard(voucher_menu_url) {
        await this.page.waitForTimeout(1000); 
        console.log('Voucher url = '+voucher_menu_url.url)
        await this.page.goto(voucher_menu_url.url, {timeout:60000});
        await this.page.waitForTimeout(1000); 
    
        console.log(`----------- Successfully open Voucher Menu URL-------------`);
    }

    async buyerValidateVoucherInVoucherSaya(VoucherData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP buyerValidateVoucherInVoucherSaya-----");
        console.log("=========================================");
        
        await this.page.waitForTimeout(1000); 

        const count = await this.page.locator(this.voucher_tersedia_name).count();
        console.log("Total seluruh voucher di loyalty voucher saya : ", count)//total seluruh voucher yang ada di voucher saya

        const voucherNames = [];
        for (let a = 0; a < count; a++) 
        {
            const voucher_name = await this.page.locator(this.voucher_tersedia_name).nth(a).textContent();
            const gunakan_voucher_button = await this.page.locator(this.gunakan_voucher_button).nth(a).isVisible();
            
            if (gunakan_voucher_button) {
                voucherNames.push(voucher_name);
            }
        }

        const voucherCount = {};
        //Menghitung kemunculan setiap voucher
        voucherNames.forEach(voucher => {
            if (!voucherCount[voucher]) {
                voucherCount[voucher] = 1;
            } else {
                voucherCount[voucher] += 1;
            }
        });
        console.log("Jumlah setiap voucher saya yang enable atau dapat digunakan: ", voucherCount);
        VoucherData.voucher_count_in_loyalty = voucherCount;

        //Menghitung jumlah voucher yang enable atau dapat digunakan
        let totalVoucherEnableCount = 0;
        for (let voucher in voucherCount) {
            totalVoucherEnableCount += voucherCount[voucher];
        }
        console.log("Total voucher yang enable atau dapat digunakan: ", totalVoucherEnableCount); //total voucher yang bisa digunakan di voucher saya
        expect(totalVoucherEnableCount).toEqual(VoucherData.total_voucher_digunakan)

        return voucherCount;
    }

    async validateVoucherCounts(VoucherData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP validateVoucherCounts-----");
        console.log("=========================================");

        const loyaltyVoucherCount = VoucherData.voucher_count_in_loyalty;
        const listVoucherCount = VoucherData.voucher_count_in_list;

        for (const voucher in loyaltyVoucherCount) {
            // Memastikan voucher yang sama juga ada di voucher_count_in_list
            if (listVoucherCount.hasOwnProperty(voucher)) {
                //Bandingkan jumlah voucher
                const loyaltyCount = loyaltyVoucherCount[voucher];
                const listCount = listVoucherCount[voucher];
    
                if (loyaltyCount !== listCount) {
                    throw new Error(`Voucher '${voucher}': memiliki jumlah di loyalty ${loyaltyCount}, dan di catalog list ${listCount}`);
                }
            } 
        }
        console.log(">>>>Total voucher yang ada di voucher saya dan di voucher list catalog tersebut sudah sesuai<<<<");
    }

    async buyerValidateTotalPointInLoyaltyPageAfterPosTransaction(loyalty_point){
        console.log("==============================================================");
        console.log("ANDA BERADA DI STEP buyerValidateTotalPointAfterPosTransaction");
        console.log("==============================================================");

        console.log("=============Loyalty Page=============")

        await this.page.waitForTimeout(5000); 
        var total_point =  await this.page.textContent(this.user_point);
        var total_point_int = parseInt(total_point.replace(/\D/g, ""))
        console.log("Total point setelah transaksi POS = " + total_point_int)
        expect(total_point_int).toBe(loyalty_point.total_point_after_transaction)
        console.log("Total point customer di loyalty sudah sesuai dengan yang di POS")
    }

    async buyerValidateRiwayatPointAfterPosTransaction(transaction_data, loyalty_point){
        console.log("==============================================================");
        console.log("ANDA BERADA DI STEP buyerValidateRiwayatPointAfterPosTransaction");
        console.log("==============================================================");

        console.log("=============Riwayat Point Page=============")

        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.pos_text_transaction_riwayat_point+">> nth=0")).toHaveText('Selamat! Kamu dapat poin untuk pembelian di Melaka PoS');
        
        const pos_order_id =  await this.page.textContent(this.pos_order_id_in_riwayat_poin+">> nth=0");
        const pos_order_id_text = pos_order_id.replace(/\s+/g, '');
        console.log("POS Order ID = " + pos_order_id_text)
        expect(pos_order_id_text).toBe(transaction_data.no_order)

        const user_get_point_pos_transaction =  await this.page.textContent(this.pos_transaction_point+">> nth=0");
        const user_get_point_pos_transaction_int = parseInt(user_get_point_pos_transaction.replace(/\D/g, ""))
        console.log("Poin dari transaksi POS = " + user_get_point_pos_transaction_int)
        expect(user_get_point_pos_transaction_int).toBe(loyalty_point.get_loyalty_point_value) 
    }

    async buyerClickBackButtonFromRiwayatPoint(){
        await this.page.click(this.Back_icon_From_Riwayat_point);
        await this.page.waitForTimeout(2000); 
    }

    async buyerValidateTotalPointAfterPosFullReturn(loyalty_point, transaction_data){
        console.log("==============================================================");
        console.log("ANDA BERADA DI STEP buyerValidateTotalPointAfterPosReturn");
        console.log("==============================================================");

        console.log("=============Loyalty Page=============")

        await this.page.waitForTimeout(3000); 
        var total_point =  await this.page.textContent(this.user_point);
        var total_point_int = parseInt(total_point.replace(/\D/g, ""))
        console.log("Total point setelah retur POS = " + total_point_int)
        expect(total_point_int).toBe(loyalty_point.total_point_after_retur)
        console.log("Total point customer di loyalty sudah sesuai dengan yang di POS")

        await this.page.click(this.goTo_riwayatPoint);
        await this.page.waitForTimeout(3000); 

        console.log("=============Riwayat Point Page=============")

        await expect(this.page.locator(this.pos_text_transaction_riwayat_point+">> nth=0")).toHaveText('Oops! Poin kamu berkurang karena adanya pengembalian di Melaka PoS');
        
        const pos_order_id =  await this.page.textContent(this.pos_order_id_in_riwayat_poin+">> nth=0");
        const pos_order_id_text = pos_order_id.replace(/\s+/g, '');
        console.log("POS Order ID = " + pos_order_id_text)
        expect(pos_order_id_text).toBe(transaction_data.no_order)

        const pos_retur_point =  await this.page.textContent(this.pos_transaction_point+">> nth=0");
        const pos_retur_point_int = parseInt(pos_retur_point.replace(/\D/g, ""))
        console.log("Poin yang dikurangi dari retur POS = " + pos_retur_point_int)
        expect(pos_retur_point_int).toBe(loyalty_point.get_loyalty_point_value)
    }
    async goToRiwayatPoint() {
        console.log("----------- Step: goToRiwayatPoint ------------");
        await this.page.waitForTimeout(1000);
        await this.page.click(this.goTo_riwayatPoint);
        console.log("Navigated to Riwayat Poin.");
    }

    async verifyPointValue(OrderPointData) {
        console.log("----------- Step: verifyPointValue -------------");
      
        const pointText = await this.page.textContent(this.point_value);
        const pointInHistory = parseInt(pointText.replace(/\D/g, ""), 10);
      
        console.log("Point shown in history:", pointInHistory);
        console.log("Expected point from OrderPointData :", OrderPointData.pointEarned);
      
        // Assert that the point matches the expected value
        expect(pointInHistory).toEqual(OrderPointData.pointEarned);

        // Get order ID (invoice ID) from point history
        const invoiceIdText = (await this.page.textContent(this.invoiceId)).trim(); 

        console.log("Order ID shown in history:", invoiceIdText);
        console.log("Expected Order ID from OrderPointData:", OrderPointData.orderId);

        // Assert order ID matches
        expect(invoiceIdText).toEqual(OrderPointData.orderId);

        await expect(this.page.locator(this.pointInfoText)).toContainText('Poin aktif & otomatis bertambah setelah konfirmasi penerimaan produk via email. Cek email kamu secara berkala ya!');
    }

}


module.exports = {Loyalty_MainPage};
