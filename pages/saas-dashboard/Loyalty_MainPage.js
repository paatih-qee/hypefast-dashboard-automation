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
    this.account_page_button = '[data-testid="loyalty-app"]'
    this.logout_button = '[data-testid="loyalty-profile-settings__button__logout"]'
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

}
module.exports = {Loyalty_MainPage};
