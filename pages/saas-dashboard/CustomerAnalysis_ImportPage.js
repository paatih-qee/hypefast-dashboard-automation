const { expect } = require("@playwright/test");
const fileGenerator = require('../../helper/fileGenerator')

class CustomerAnalysis_ImportPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
    // page title
    this.customer_analysis_import_page_title = '[data-testid="customer-analysis_import__title"]';
    // import section title
    this.customer_analysis_import_section_title = '[data-testid="customer-analysis_import__section__title"]';
    this.customer_analysis_import_section_subtitle = '[data-testid="customer-analysis_import__section__subtitle"]';
    // chips marketplace option
    this.chips_tokopedia = '[data-testid="customer-analysis_import__tokopedia__chips"]';
    this.chips_shopee = '[data-testid="customer-analysis_import__shopee__chips"]';
    this.chips_tiktok = '[data-testid="customer-analysis_import__tiktok__chips"]';
    this.chips_melaka_market = '[data-testid="customer-analysis_import__melaka-market__chips"]';
    this.chips_shopify = '[data-testid="customer-analysis_import__shopify__chips"]';
    this.chips_offline = '[data-testid="customer-analysis_import__offline__chips"]';
    // instructions get file template
    this.get_template_instructions_tokopedia = '[data-testid="customer-analysis_import__tokopedia__instructions"]';
    this.get_template_instructions_shopee = '[data-testid="customer-analysis_import__shopee__instructions"]';
    this.get_template_instructions_tiktok = '[data-testid="customer-analysis_import__tiktok__instructions"]';
    this.get_template_instructions_melaka_market = '[data-testid="customer-analysis_import__melaka-market__instructions"]';
    this.get_template_instructions_shopify = '[data-testid="customer-analysis_import__shopify__instructions"]';
    this.get_template_instructions_offline = '[data-testid="customer-analysis_import__offline__instructions"]';
    this.download_template_offline = '[data-testid="customer-analysis_import__download__button"]';
    // import order data section
    this.import_section_title = '[data-testid="customer-analysis_import__import-order__title"]';
    this.import_section_content = '[data-testid="customer-analysis_import__import-order__title"] ~ span > ul > li';
    this.upload_button = '[data-testid="customer-analysis_import__upload__button"]';
    this.filename_text = '[data-testid="customer-analysis_import__filename__text"]';
    this.upload_hint = 'div.items-start > svg ~ span';
    // --- warning notification bar
    this.import_keywords_warning__notification_bar='[data-testid="customer-analysis_import__warning-notification-bar"]';
    this.import_keywords_warning__notification_bar_title ='[data-testid="customer-analysis_import__warning-notification-bar__title"]';
    this.import_keywords_warning__notification_bar_content ='[data-testid="customer-analysis_import__warning-notification-bar__content"]';
    // Buttons
    this.submit_button = '[data-testid="customer-analysis_import__button__submit"]';
    this.cancel_button = '[data-testid="customer-analysis_import__button__cancel"]';
}

async validateImportPage(){
    // page title
    await this.page.waitForSelector(this.customer_analysis_import_page_title);
    await expect(this.page.locator(this.customer_analysis_import_page_title)).toHaveText('Impor Data Order');
    // import section title
    await expect(this.page.locator(this.customer_analysis_import_section_title)).toHaveText('Isi Data Order');
    await expect(this.page.locator(this.customer_analysis_import_section_subtitle)).toHaveText('Langkah Mendapatkan Dokumen');
}

async chooseMarketplace(marketplace){
    switch (marketplace){
        case ('shopee'):
            await this.page.waitForSelector(this.chips_shopee);
            await this.page.click(this.chips_shopee);
            break;
        case ('tokopedia'):
            await this.page.waitForSelector(this.chips_tokopedia);
            await this.page.click(this.chips_tokopedia);
            break;
        case ('tiktok'):
            await this.page.waitForSelector(this.chips_tiktok);
            await this.page.click(this.chips_tiktok);
            break;
        case ('shopify'):
            await this.page.waitForSelector(this.chips_shopify);
            await this.page.click(this.chips_shopify);
            break;
        case ('offline'):
            await this.page.waitForSelector(this.chips_offline);
            await this.page.click(this.chips_offline);
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, shopify or offline');
    }
}

async validateSelectedMarketplace(marketplace){
    switch (marketplace){
        case ('shopee'):
            await this.page.waitForSelector(this.chips_shopee)
            await expect(this.page.locator(this.chips_shopee)).toHaveText('Shopee');
            await expect(this.page.locator(this.chips_shopee)).toHaveAttribute('aria-current','true');
            break;
        case ('tokopedia'):
            await this.page.waitForSelector(this.chips_tokopedia)
            await expect(this.page.locator(this.chips_tokopedia)).toHaveText('Tokopedia');
            await expect(this.page.locator(this.chips_tokopedia)).toHaveAttribute('aria-current','true');
            break;
        case ('tiktok'):
            await this.page.waitForSelector(this.chips_tiktok)
            await expect(this.page.locator(this.chips_tiktok)).toHaveText('TikTok');
            await expect(this.page.locator(this.chips_tiktok)).toHaveAttribute('aria-current','true');
            break;
        case ('shopify'):
            await this.page.waitForSelector(this.chips_shopify)
            await expect(this.page.locator(this.chips_shopify)).toHaveText('Shopify');
            await expect(this.page.locator(this.chips_shopify)).toHaveAttribute('aria-current','true');
            break;
        case ('offline'):
            await this.page.waitForSelector(this.chips_offline)
            await expect(this.page.locator(this.chips_offline)).toHaveText('Offline');
            await expect(this.page.locator(this.chips_offline)).toHaveAttribute('aria-current','true');
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, shopify or offline');
    }
}

async validateInstruction(marketplace){
    await this.validateSelectedMarketplace(marketplace);
    switch (marketplace){
        case ('shopee'):
            await this.validateShopeeInstruction();
            break;
        case ('tokopedia'):
            await this.validateTokopediaInstruction();
            break;
        case ('tiktok'):
            await this.validateTikTokInstruction();
            break;
        case ('shopify'):
            await this.validateShopifyInstruction();
            break;
        case ('offline'):
            await this.validateOfflineInstruction();
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, shopify or offline');
    }
}

async validateShopeeInstruction(){
    const instructions_title = 'Langkah - langkah mendownload laporan transaksi dari toko online Shopee';
    const instructions_1 = 'Ke Shopee Seller Center.';
    const instructions_2 = 'Pilih menu Pesanan Saya.';
    const instructions_3 = 'Sebelum diexport, perhatikan batas Waktu Pesanan Dibuat.';
    const instructions_4 = 'Lalu Pilih Download.';

    await expect(this.page.locator(this.get_template_instructions_shopee + ' > span')).toContainText(instructions_title);
    await expect(this.page.locator(this.get_template_instructions_shopee + ' > ol > li').nth(0)).toContainText(instructions_1);
    await expect(this.page.locator(this.get_template_instructions_shopee + ' > ol > li').nth(1)).toContainText(instructions_2);
    await expect(this.page.locator(this.get_template_instructions_shopee + ' > ol > li').nth(2)).toContainText(instructions_3);
    await expect(this.page.locator(this.get_template_instructions_shopee + ' > ol > li').nth(3)).toContainText(instructions_4);
}

async validateTokopediaInstruction(){
    const instructions_title = 'Langkah - langkah mendownload laporan transaksi dari toko online Tokopedia';
    const instructions_1 = 'Ke Tokopedia Seller Center.';
    const instructions_2 = 'Pilih menu Pesanan Saya.';
    const instructions_3 = 'Sebelum diexport, perhatikan batas Waktu Pesanan Dibuat.';
    const instructions_4 = 'Lalu Pilih Download.';

    await expect(this.page.locator(this.get_template_instructions_tokopedia + ' > span')).toContainText(instructions_title);
    await expect(this.page.locator(this.get_template_instructions_tokopedia + ' > ol > li').nth(0)).toContainText(instructions_1);
    await expect(this.page.locator(this.get_template_instructions_tokopedia + ' > ol > li').nth(1)).toContainText(instructions_2);
    await expect(this.page.locator(this.get_template_instructions_tokopedia + ' > ol > li').nth(2)).toContainText(instructions_3);
    await expect(this.page.locator(this.get_template_instructions_tokopedia + ' > ol > li').nth(3)).toContainText(instructions_4);
}

async validateTikTokInstruction(){
    const instructions_title = 'Langkah - langkah mendownload laporan dari TikTok Seller Center:';
    const instructions_1 = 'Ke TikTok Seller Center.';
    const instructions_2 = 'Pilih menu Pesanan Saya.';
    const instructions_3 = 'Sebelum diexport, perhatikan batas Waktu Pesanan Dibuat.';
    const instructions_4 = 'Lalu Pilih Download.';

    await expect(this.page.locator(this.get_template_instructions_tiktok + ' > span')).toContainText(instructions_title);
    await expect(this.page.locator(this.get_template_instructions_tiktok + ' > ol > li').nth(0)).toContainText(instructions_1);
    await expect(this.page.locator(this.get_template_instructions_tiktok + ' > ol > li').nth(1)).toContainText(instructions_2);
    await expect(this.page.locator(this.get_template_instructions_tiktok + ' > ol > li').nth(2)).toContainText(instructions_3);
    await expect(this.page.locator(this.get_template_instructions_tiktok + ' > ol > li').nth(3)).toContainText(instructions_4);
}

async validateShopifyInstruction(){
    const instructions_title = 'Langkah - langkah mendownload laporan transaksi dari Shopify.';
    const instructions_1 = 'Masuk ke Shopify Dashboard';
    const instructions_2 = 'Pilih menu Order, lalu export.';
    const instructions_3 = 'Sebelum diexport, perhatikan batas Waktu Pesanan. ';
    const instructions_4 = 'Lalu Pilih Download.';

    await expect(this.page.locator(this.get_template_instructions_shopify + ' > span')).toContainText(instructions_title);
    await expect(this.page.locator(this.get_template_instructions_shopify + ' > ol > li').nth(0)).toContainText(instructions_1);
    await expect(this.page.locator(this.get_template_instructions_shopify + ' > ol > li').nth(1)).toContainText(instructions_2);
    await expect(this.page.locator(this.get_template_instructions_shopify + ' > ol > li').nth(2)).toContainText(instructions_3);
    await expect(this.page.locator(this.get_template_instructions_shopify + ' > ol > li').nth(3)).toContainText(instructions_4);
}

async validateOfflineInstruction(){
    const instructions_title = 'Langkah - langkah mendownload laporan dari Melaka';
    const instructions_1 = 'Download template yang kami sediakan dalam bentuk dokumen CSV.';
    const instructions_2 = 'Sesuaikan isi dokumen CSV dengan kebutuhanmu.';
    const instructions_3 = 'Pilih kategori yang sesuai dari daftar yang ada di lembar ke-2 dokumen CSV.';
    const instructions_4 = 'Upload dokumen CSV yang sudah disesuaikan melalui tombol upload dokumen.';

    await expect(this.page.locator(this.get_template_instructions_offline + ' > span')).toContainText(instructions_title);
    await expect(this.page.locator(this.get_template_instructions_offline + ' > ol > li').nth(0)).toContainText(instructions_1);
    await expect(this.page.locator(this.get_template_instructions_offline + ' > ol > li').nth(1)).toContainText(instructions_2);
    await expect(this.page.locator(this.get_template_instructions_offline + ' > ol > li').nth(2)).toContainText(instructions_3);
    await expect(this.page.locator(this.get_template_instructions_offline + ' > ol > li').nth(3)).toContainText(instructions_4);
    await expect(this.page.locator(this.download_template_offline)).toHaveText('Download Template');
    await expect(this.page.locator(this.download_template_offline)).toBeEnabled();
}

async validateUploadSection(marketplace){
    const content1 = 'Pilih salah satu laporan pesanan toko online Kamu untuk melihat Analisa Pelanggan.';
    const content2 = 'Pastikan kamu memilih data milik tokomu sendiri';
    // import order data section
    await this.page.waitForSelector(this.import_section_title);
    await expect(this.page.locator(this.import_section_title)).toHaveText('Impor Data Order');
    await expect(this.page.locator(this.import_section_content).nth(0)).toHaveText(content1);
    await expect(this.page.locator(this.import_section_content).nth(1)).toHaveText(content2);
    if (marketplace === 'tokopedia' || marketplace === 'shopee') {
        await expect(this.page.locator(this.upload_hint)).toHaveText('Hanya dapat impor dokumen .xlsx dengan 100 data pertama dan status pesanan selesai.');
    } else {
        await expect(this.page.locator(this.upload_hint)).toHaveText('Hanya dapat impor dokumen .csv dengan 100 data pertama dan status pesanan selesai.');
    }
    await expect(this.page.locator(this.upload_button)).toBeEnabled();
}

async generateTikTokFile(filePath){
    const characters = '0123456789';
    let orderID = '';
    const charactersLength = characters.length;

    for (let i = 0; i < 18; i++) {
    const randomIndex = Math.floor(Math.random() * charactersLength);
    orderID += characters.charAt(randomIndex);
    }

    const headers = ['Order ID','Order Status','Order Substatus','Cancelation/Return Type',
    'Normal or Pre-order','SKU ID','Seller SKU','Product Name','Variation','Quantity','Sku Quantity of return',
    'SKU Unit Original Price','SKU Subtotal Before Discount','SKU Platform Discount','SKU Seller Discount',
    'SKU Subtotal After Discount','Shipping Fee After Discount','Original Shipping Fee',
    'Shipping Fee Seller Discount','Shipping Fee Platform Discount','Taxes','Order Amount',
    'Order Refund Amount','Created Time','Paid Time','RTS Time','Shipped Time','Delivered Time',
    'Cancelled Time','Cancel By','Cancel Reason','Fulfillment Type','Warehouse Name','Tracking ID',
    'Delivery Option','Shipping Provider Name','Buyer Message','Buyer Username','Recipient','Phone #',
    'Zipcode','Country','Province','Regency and City','Districts','Villages','Detail Address',
    'Additional address information','Payment Method','Weight(kg)','Product Category','Package ID',
    'Seller Note','Checked Status','Checked Marked by'];

    const values = [orderID,'Completed','Completed','','Normal',
    '1729603428883925547','PINSIL-ALIS-DISKON','Pinsil Alis Kondisi Bagus dan Berkualitas Discount',
    'Default','1','0','IDR 3.000','IDR 3.000','IDR 0','IDR 1.000','IDR 2.000','IDR 8.438','IDR 8.438',
    'IDR 0','IDR 0','IDR 0','IDR 10.438','','03/04/2023 12:20:51','03/04/2023 12:28:55',
    '03/04/2023 12:49:10','03/04/2023 17:32:05','04/04/2023 09:28:51','	','','','Fulfillment by seller',
    'Adi Warehouse','JX1695980323','Standard shipping','J&T Express','','user3270144800037','W***u M***ana',
    '(+62)857******93','	','Indonesia','Jawa Barat','Bekasi','Be**********','Ar*******','Ja********************',
    'Bl***************************','Bank Transfer','0.1','Eyebrow Pencils/Powder/Paste',
    '1153186892118657742','','Unchecked',''];

    fileGenerator.generateCSVFile(headers,values, filePath)
}

async generateShopifyFile(filePath){
    const characters = '0123456789';
    let orderID = '';
    const charactersLength = characters.length;

    for (let i = 0; i < 13; i++) {
    const randomIndex = Math.floor(Math.random() * charactersLength);
    orderID += characters.charAt(randomIndex);
    }

    const headers = ['Name','Email','Financial Status','Paid at','Fulfillment Status','Fulfilled at',
    'Accepts Marketing','Currency','Subtotal','Shipping','Taxes','Total','Discount Code','Discount Amount','Shipping Method','Created at',
    'Lineitem quantity','Lineitem name','Lineitem price','Lineitem compare at price','Lineitem sku','Lineitem requires shipping','Lineitem taxable','Lineitem fulfillment status',
    'Billing Name','Billing Street','Billing Address1','Billing Address2','Billing Company','Billing City','Billing Zip','Billing Province','Billing Country','Billing Phone',
    'Shipping Name','Shipping Street','Shipping Address1','Shipping Address2','Shipping Company','Shipping City','Shipping Zip','Shipping Province','Shipping Country','Shipping Phone',
    'Notes','Note Attributes','Cancelled at','Payment Method','Payment Reference','Refunded Amount','Vendor','Id','Tags','Risk Level','Source',
    'Lineitem discount','Tax 1 Name','Tax 1 Value','Tax 2 Name','Tax 2 Value','Tax 3 Name','Tax 3 Value','Tax 4 Name','Tax 4 Value','Tax 5 Name','Tax 5 Value',
    'Phone','Receipt Number','Duties','Billing Province Name','Shipping Province Name','Payment ID','Payment Terms Name','Next Payment Due At','Payment References'];

    const values = ['#1245','','paid','2023-05-05 11:29:19 +0700','fulfilled','2023-05-05 11:29:42 +0700','no','IDR','150','0','0','150','','0','','2023-05-05 11:29:18 +0700','A',
    'test product team c - yellow','A','','sku testing team c-yellow','TRUE','TRUE','fulfilled','Bayu Eka Sari','Kota Bogor','Kota Bogor','','','ABCD','16158','AC','ID','628321321123',
    '','','','','','','','','','','','','','manual','rVDhuBac9KEz5nlpGNd19lKhv','0','Hypefast Development Store',orderID,'','Low','shopify_draft_order','0','','','','','','','','','','','','','','','',
    'rVDhuBac9KEz5nlpGNd19lKhv','','','rVDhuBac9KEz5nlpGNd19lKhv'];

    fileGenerator.generateCSVFile(headers,values, filePath)
}

async generateOfflineFile(filePath){
    const characters = '0123456789';
    let orderID = '';
    const charactersLength = characters.length;

    for (let i = 0; i < 18; i++) {
    const randomIndex = Math.floor(Math.random() * charactersLength);
    orderID += characters.charAt(randomIndex);
    }

    const headers = ['Tanggal','Email','Nama','Produk','Jumlah Item','Harga Per Item','Harga Total','Alamat Pengiriman','Provinsi','Kota','Kode Pos','Nomor Hp'];
    const values = ['22/05/2023','testbulk@gmail.com','test','Baju','10','44000','18','test','Jawa Barat','Bekasi','14341','6286669968990'];

    fileGenerator.generateCSVFile(headers,values, filePath)
}

async generateShopeeFile(filePath){
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let no_pesanan = '';
    const charactersLength = characters.length;

    for (let i = 0; i < 15; i++) {
        no_pesanan += characters.charAt(Math.floor(Math.random() * charactersLength));
    }

    const headers = ['No. Pesanan','Status Pesanan','Alasan Pembatalan','Status Pembatalan/ Pengembalian',
    'No. Resi','Opsi Pengiriman','Antar ke counter/ pick-up','Pesanan Harus Dikirimkan Sebelum (Menghindari keterlambatan)',
    'Waktu Pengiriman Diatur','Waktu Pesanan Dibuat','Waktu Pembayaran Dilakukan','SKU Induk','Nama Produk',
    'Nomor Referensi SKU','Nama Variasi','Harga Awal','Harga Setelah Diskon','Jumlah','Total Harga Produk',
    'Total Diskon','Diskon Dari Penjual','Diskon Dari Shopee','Berat Produk','Jumlah Produk di Pesan','Total Berat',
    'Voucher Ditanggung Penjual','Cashback Koin','Voucher Ditanggung Shopee','Paket Diskon','Paket Diskon (Diskon dari Shopee)',
    'Paket Diskon (Diskon dari Penjual)','Potongan Koin Shopee','Diskon Kartu Kredit','Ongkos Kirim Dibayar oleh Pembeli',
    'Estimasi Potongan Biaya Pengiriman','Ongkos Kirim Pengembalian Barang','Total Pembayaran','Perkiraan Ongkos Kirim',
    'Catatan dari Pembeli','Catatan','Username (Pembeli)','Nama Penerima','No. Telepon','Alamat Pengiriman','Kota/Kabupaten',
    'Provinsi','Waktu Pesanan Selesai'];

    const values = [no_pesanan,'Selesai','','','SD-2-0HY7CRH3H1ZBXP82IFX1','Same Day-GrabExpress Sameday','Pickup','2023-04-03 23:30','2023-04-01 16:19','2023-04-01 11:41','2023-04-01 11:42','samesku01','voucher shopee 2','samesku01','','5.000','5.000','1','5.000','0','0','0','100 gr','1','100 gr','3.000','0','0','N','0','0','0','0','15.000','0','0','18.000','15.000','','','riyuzenhomestuff','W******a','******93','Pe******','KOTA BEKASI','JAWA BARAT','2023-04-03 08:06'];
    const sheetName = 'shopee';
    fileGenerator.generateXLSX(headers, values, sheetName, filePath);
}

async generateTokopediaFile(filePath){
    const characters = '0123456789';
    let invoice = '';
    const charactersLength = characters.length;

    for (let i = 0; i < 10; i++) {
        invoice += characters.charAt(Math.floor(Math.random() * charactersLength));
    }

    const additionalRows = [
        ['Nama Toko:', 'Dummy'],
        ['Tanggal:', 'Dari 28-07-2023 Hingga 04-08-2023'],
        ['Tanggal Penarikan Laporan:', '31 Jul 2023 10:18:25'],
        []
      ];
    const headers = ['Nomor','Nomor Invoice','Tanggal Pembayaran','Status Terakhir','Tanggal Pesanan Selesai','Waktu Pesanan Selesai','Tanggal Pesanan Dibatalkan','Waktu Pesanan Dibatalkan','Nama Produk','Tipe Produk','Nomor SKU','Catatan Produk Pembeli','Catatan Produk Penjual','Jumlah Produk Dibeli','Harga Awal (IDR)','Diskon Produk (IDR)','Harga Jual (IDR)','Jumlah Subsidi Tokopedia (IDR)','Nilai Voucher Toko Terpakai (IDR)','Jenis Voucher Toko Terpakai','Kode Voucher Toko Yang Digunakan','Biaya Pengiriman Tunai (IDR)','Biaya Asuransi Pengiriman (IDR)','Total Biaya Pengiriman (IDR)','Total Penjualan (IDR)','Nama Pembeli','No Telp Pembeli','Nama Penerima','No Telp Penerima','Alamat Pengiriman','Kota','Provinsi','Nama Kurir','Tipe Pengiriman (regular, same day, etc)','No Resi / Kode Booking','Tanggal Pengiriman Barang','Waktu Pengiriman Barang','Nama Campaign','Tipe Bebas Ongkir (Bebas Ongkir, Bebas Ongkir DT)','COD'];
    const values = ['1','INV/20230602/MPL/'+invoice,'02-06-2023 02:21:16','Pesanan Selesai','04-06-2023','17:22:35','','','paint remover cat besi almu velg plat Sapporo 1/4 liter 250ml','Produk Reguler','ego-paint-remover-sapporo-250','','','1','28000','0','28000','0','0','','','Non Tunai','Non Tunai','Non Tunai','28000','Dib** Muri**** Afa***','*********5667','Dib** Muri**** Afa***','*********5667','Ga** H.J*** No.*** RT.0******* Lent*** Agu** Jaga********** Jaka*** Sela*** DK* Jaka*** (Pat**** Agu** Sepa************* 126**','Kota Administrasi Jakarta Selatan','DKI Jakarta','Kurir Rekomendasi(Reguler)','Regular','TKP01-GQED9D2','02-06-2023','10:57:59','','Bebas Ongkir','Tidak'];
    let sheetName = 'tokopedia';
    fileGenerator.generateXLSX(headers, values, sheetName, filePath, additionalRows);
}

async uploadOrderEntriesFile(marketplace){
    let filePath = '';
    let filename = '';
    switch (marketplace){
        case ('shopee'):
            filePath = './utils/source-files';
            filename = 'shopee.xlsx';
            this.generateShopeeFile(filePath);
            await this.page.waitForTimeout(2000);
            filePath = './utils/source-files/shopee.xlsx';
            break;
        case ('tokopedia'):
            filePath = './utils/source-files';
            filename = 'tokopedia.xlsx';
            this.generateTokopediaFile(filePath);
            await this.page.waitForTimeout(2000);
            filePath = './utils/source-files/tokopedia.xlsx';
            break;
        case ('tiktok'):
            filePath = './utils/source-files/tiktok.csv';
            filename = 'tiktok.csv';
            this.generateTikTokFile(filePath);
            await this.page.waitForTimeout(2000);
            break;
        case ('shopify'):
            filePath = './utils/source-files/shopify.csv';
            filename = 'shopify.csv';
            this.generateShopifyFile(filePath);
            await this.page.waitForTimeout(2000);
            break;
        case ('offline'):
            filePath = './utils/source-files/offline.csv';
            filename = 'offline.csv';
            this.generateOfflineFile(filePath);
            await this.page.waitForTimeout(2000);
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, shopify or offline');
    }
    // Locate the file input element and set the file path to upload
    await this.page.locator(this.upload_button).setInputFiles(filePath);
    await expect(this.page.locator(this.filename_text)).toContainText(filename);
}

async uploadFile(path){
    // upload file
    await this.page.locator(this.upload_button).setInputFiles(path);
}

async validateUploadWithInvalidMultiColumnValue(path,filename,invalid_column){
    let title = 'Ada kesalahan impor dokumen';
    let content = `Kesalahan pada baris ke 2 (${invalid_column}). Silakan periksa kembali dokumen Kamu.`;
    await this.uploadFile(path);

    await expect(this.page.locator(this.filename_text)).toHaveText(filename);
    await this.clickSimpan();
    // --- warning notification bar
    await this.page.waitForTimeout(10000)
    await this.page.waitForSelector(this.import_keywords_warning__notification_bar);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_title)).toHaveText(title);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_content)).toHaveText(content);
}

async validateUploadWithInvalidMultiRowValue(path,filename,invalid_row){
    let title = 'Ada kesalahan impor dokumen';
    let content = `Ada kesalahan pada baris ke ${invalid_row}. Silakan periksa kembali dokumen Kamu.`;
    await this.uploadFile(path);

    await expect(this.page.locator(this.filename_text)).toHaveText(filename);
    await this.clickSimpan();
    // --- warning notification bar
    await this.page.waitForTimeout(10000)
    await this.page.waitForSelector(this.import_keywords_warning__notification_bar);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_title)).toHaveText(title);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_content)).toHaveText(content);
}

async validateUploadWithInvalidFormat(path,filename){
    let title = 'Ups, format isi dokumen salah!';
    let content = 'Dapatkan template dengan mengikuti langkah - langkah dalam mendownload laporan. Jika masalah masih berlanjut, mohon hubungi admin untuk mendapatkan bantuan.';
    await this.uploadFile(path);

    await expect(this.page.locator(this.filename_text)).toHaveText(filename);
    await this.clickSimpan();
    // --- warning notification bar
    await this.page.waitForSelector(this.import_keywords_warning__notification_bar);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_title)).toHaveText(title);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_content)).toHaveText(content);
}

async validateUploadWithInvalidFileExtention(path){
    let filename = 'bannerv2.png';
    let title = 'Ada kesalahan impor dokumen';
    let content = 'Mohon impor dokumen menggunakan ekstensi .csv atau .xlsx';
    await this.uploadFile(path);
    await expect(this.page.locator(this.filename_text)).toHaveText(filename);
    // --- warning notification bar
    await this.page.waitForSelector(this.import_keywords_warning__notification_bar);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_title)).toHaveText(title);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_content)).toHaveText(content);
}

async validateUploadWithInvalidFileSize(path,filename){
    let title = 'Ukuran file terlalu besar!';
    let content = 'File yang diupload melebihi 5mb, gunakan file berukuran maksimal 5MB.';
    await this.uploadFile(path);
    await expect(this.page.locator(this.filename_text)).toHaveText(filename);
    // --- warning notification bar
    await this.page.waitForSelector(this.import_keywords_warning__notification_bar);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_title)).toHaveText(title);
    await expect(this.page.locator(this.import_keywords_warning__notification_bar_content)).toHaveText(content);
}

async clickDownload(){
    const downloadPromise = this.page.waitForEvent('download');
    await this.page.click(this.download_template_offline);
    const download = await downloadPromise;
    console.log(download.url());
    expect(download.url()).toBe('https://dashboard.staging.melaka.io/files/templates/import-order-melaka-template.csv')
}

async clickSimpan(){
    await this.page.click(this.submit_button);
}

async clickBatal(){
    await this.page.click(this.cancel_button);
}

async validateDownloadSuccess(){
    await this.page.waitForSelector(this.success_snackbar);
    await expect(this.page.locator(this.success_snackbar)).toHaveText('Download template berhasil!');
}

}
module.exports = {CustomerAnalysis_ImportPage};
