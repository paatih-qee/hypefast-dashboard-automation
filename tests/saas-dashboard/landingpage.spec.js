const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/SaaS-Dashboard/SaaSDashboard');

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    SaasDashboard = new SaaSDashboard(page);
    landingPage = SaasDashboard.getLandingPage();
    await landingPage.goToLandingpage();
});

test('@saas_landing Landingpage - Verify click home text link on header', async ({page})=>
{
    await landingPage.goToHomePage();
});

test('@saas_landing Landingpage - Verify click join our event text link from edukasi dropdown list on header', async ({page})=>
{
    await landingPage.goToJoinEventPageFromEdukasiDroplist();
    // wait join our event page file for assert already move to event page after click join our event text link from dropdown list edukasi
});

test('@saas_landing Landingpage - Verify click learning centre text link from edukasi dropdown list on header', async ({page})=>
{
    await landingPage.goToLearningCentrePageFromEdukasiDroplist();
    // wait learning centre page file for assert already move to event page after click learning central text link from dropdown list edukasi
});

test('@saas_landing Landingpage - Verify click masuk button on header', async ({page})=>
{
    await landingPage.goToLoginPage();
    // wait login page file for assert already move to login page after click masuk button
});

test('@saas_landing Landingpage - Verify click daftar sekarang button on header', async ({page})=>
{
    await landingPage.goToRegisterPage();
    // wait register page file for assert already move to login page after click masuk button
});

test('@saas_landing Landingpage - Verify click daftar sekarang link from banner', async ({page})=>
{
    await landingPage.goToRegisterPageFromBanner();
    // wait register page file for assert already move to login page after click masuk button
});

test('@saas_landing Landingpage - Verify click pelajari lebih lanjut button from body', async ({page})=>
{
    await landingPage.goToPelajariLebihLanjutPage();
});

test('@saas_landing Landingpage - Verify testimonials section card should be displayed on body', async ({page})=>
{
    await landingPage.verifyTestimonialsSectionCard();
});

test('@saas_landing Landingpage - Verify click mulai ceritamu button on body', async ({page})=>
{
    await landingPage.goToMulaiCeritamuPage();
    // wait register page file for assert already move to login page after click masuk button
});

test('@saas_landing Landingpage - Verify click manajemen promosi text link on body', async ({page})=>
{
    await landingPage.goToManajemenPromosiPage();
    // wait learning centre page file for assert already move to learning centre page after click manajemen promosi text link from dropdown list edukasi
});

test('@saas_landing Landingpage - Verify click hubungkan toko online text link on body', async ({page})=>
{
    await landingPage.goToHubungkanTokoOnlinePage();
    // wait learning centre page file for assert already move to learning centre page after click hubungkan toko online text link from dropdown list edukasi
});

test('@saas_landing Landingpage - Verify click manajemen stok text link on body', async ({page})=>
{
    await landingPage.goToManajemenStokPage();
    // wait learning centre page file for assert already move to learning centre page after click manajemen stok text link from dropdown list edukasi
});

test('@saas_landing Landingpage - Verify click evaluasi kinerja text link on body', async ({page})=>
{
    await landingPage.goToEvaluasiKinerjaPage();
    // wait learning centre page file for assert already move to learning centre page after click evaluasi kinerja text link from dropdown list edukasi
});

test('@saas_landing Landingpage - Verify click manajemen pesanan text link on body', async ({page})=>
{
    await landingPage.goToManajemenPesananPage();
    // wait learning centre page file for assert already move to learning centre page after click manajemen pesanan text link from dropdown list edukasi
});

test('@saas_landing Landingpage - Verify click interaksi pelanggan text link on body', async ({page})=>
{
    await landingPage.goToInteraksiPelangganPage();
    // wait learning centre page file for assert already move to learning centre page after click interaksi pelanggan text link from dropdown list edukasi
});

test('@saas_landing Landingpage - Verify click hubungi kami button on footer', async ({page})=>
{
    await landingPage.goToHubungiKamiPage();
    // wait hubungi kami page / chat box file for assert already move to login page after click hubungi kami button
});

test('@saas_landing Landingpage - Verify click join our event text link on footer', async ({page})=>
{
    await landingPage.goToEventPage();
    // wait join our event page file for assert already move to event page after click join our event text link from footer
});

test('@saas_landing Landingpage - Verify click learning centre text link on footer', async ({page})=>
{
    await landingPage.goToLearningCenterPage();
    // wait learning centre page file for assert already move to event page after click learning central text link from footer
});

test('@saas_landing Landingpage - Verify click privasi dan keamanan data text link on footer', async ({page})=>
{
    await landingPage.goToPrivasiPage();
    // wait privasi dan keamanan data page file for assert already move to event page after click privasi dan keamanan data text link from footer
});

test('@saas_landing Landingpage - Verify click syarat dan ketentuan text link on footer', async ({page})=>
{
    await landingPage.goToSyaratDanKetentuanPage();
    // wait syarat dan ketentuan page file for assert already move to event page after click syarat dan ketentuan text link from footer
});
