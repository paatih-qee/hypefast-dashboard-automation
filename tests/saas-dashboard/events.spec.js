const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {AdminEventManagementAPI} = require('../../utils/api/api-event-management/admin_events_management');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase')
const randomizer = require('../../helper/randomizer_user_saas');
let apiContext, api, login, auth, cookies
let saaSDashboard, landingPage, homePage, loginPage, editProfilePage, editProfileChangeEmailPage, eventListPage, detailEventPage, mailtrapPage, loginPopupPage

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    api = new AdminEventManagementAPI(apiContext);
    login = new SaasAPIBase(apiContext);
    auth = await api.eventBasicAuth();
    cookies = await login.loginViaAPI('verparticipate@mail.com', 'Testingdev123!');
});

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    editProfileChangeEmailPage = saaSDashboard.getChangeEmailPage();
    homePage = saaSDashboard.getHomePage();
    eventListPage = saaSDashboard.getEventListPage();
    detailEventPage = saaSDashboard.getDetailEventPage();
    landingPage = saaSDashboard.getLandingPage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    loginPopupPage = saaSDashboard.getLoginPopupPage();
});

test('Delete all existing events ( tags:@test-event-notif @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async({page})=>
{
    await api.deactiveAllEvents(auth);
});

test('View no event in list as a Guest User ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    await landingPage.goToLandingpage();
    const newTab = await landingPage.goToEventPageFromEdukasiDroplist();
    await eventListPage.validateEventListPageAsGuest(newTab);
    await eventListPage.validateNoOngoingEventsList(newTab);
});

test('View no event in list as a Verified User ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'verparticipate@mail.com', password:'Testingdev123!'};
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    const newTab = await homePage.clickDaftarWebinarMenu();
    await eventListPage.validateNoOngoingEventsList(newTab);
});

test('View no event in list as an Unverified User ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'verparticipate@mail.com', password:'Testingdev123!'};
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    const newTab = await homePage.clickDaftarWebinarMenu();
    await eventListPage.validateNoOngoingEventsList(newTab);
});

test('Create scheduled events ( tags:@test-event-notif @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async({page})=>
{
    // prepare data for next scenarios
    const random_title = await randomizer.RandomName();
    let start_time = await api.setDates(1);
    let end_time = await api.setDates(2);
    const events1 = {
        title: 'AutoEvents 1 ' + random_title,
        description: 'Sebuah Events AutoEvents 1 ' + random_title,
        location: 'Google Meet',
        link: 'https://meet.google.com/abd-lati-fff',
        start_time: start_time,
        end_time: end_time,
        type: '1'
    };

    start_time = await api.setDates(2);
    end_time = await api.setDates(3);
    const events2 = {
        title: 'AutoEvents 2 ' + random_title,
        description: 'Sebuah Events AutoEvents 2 ' + random_title,
        location: 'Google Meet',
        link: 'https://meet.google.com/adi-wibo-woo',
        start_time: start_time,
        end_time: end_time,
        type: '1'
    };
    await api.createNewEvents(auth, events1);
    await api.createNewEvents(auth, events2);
});

test('View ongoing event details as a Guest User ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const data_events = await api.getEventsLists(auth);
    await landingPage.goToLandingpage();
    const newTab = await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest(newTab);
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    const data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id);
    await detailEventPage.validateEventDetailsAsGuest(newTab,data_events_details.data);
});

test('View ongoing event details as an Non-Participant from Dashboard ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'verparticipate@mail.com', password:'Testingdev123!'};
    const data_events = await api.getEventsLists(auth);
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    const newTab = await homePage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    const data_events_details = await api.getEventsDetailsLists(auth, data_events.data[0].id,cookies);
    await detailEventPage.validateEventDetailsAsLoginUserNonParticipant(newTab,data_events_details.data);
    await loginPage.goToLoginPage();
    await homePage.clickKeluarMenu();
});

test('View ongoing event details as a Guest from Landing Page ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const data_events = await api.getEventsLists(auth);
    await landingPage.goToLandingpage();
    const newTab = await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest(newTab);
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    const data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id);
    await detailEventPage.validateEventDetailsAsGuest(newTab,data_events_details.data);
});

test('Participate to an Events as a Non Logged-in User( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'verparticipate@mail.com', password:'Testingdev123!'};
    const data_events = await api.getEventsLists(auth);
    var data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id,cookies);

    // access from LandingPage
    await landingPage.goToLandingpage();
    const newTab = await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest(newTab);
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsLoginUserNonParticipant(newTab, data_events_details.data);
    await detailEventPage.clickDaftarWebinar(newTab);
    await loginPopupPage.loginWithValidCredentials(newTab,account.email, account.password);
    await detailEventPage.validateSuccessParticipatePopupAndSeeDetails(newTab);
    data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id,cookies);
    await detailEventPage.validateEventDetailsAsParticipant(newTab, data_events_details.data);
    await loginPage.goToLoginPage();
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
    await homePage.clickKeluarMenu();
});

test('Participate to an Events as a Unverified Logged-in User ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    var apiContext2 = await request.newContext();
    var loginb = new SaasAPIBase(apiContext2);
    const account = {email:'unverparticipant@mail.com', password:'Testingdev123!'};
    const cookies_b = await loginb.loginViaAPI(account.email,account.password);
    const data_events = await api.getEventsLists(auth);
    var data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id,cookies_b);

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    const newTab = await homePage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsLoginUserNonParticipant(newTab, data_events_details.data);
    await detailEventPage.clickDaftarWebinar(newTab);
    //await detailEventPage.validateSnackbarSuccessParticipating(newTab);
    data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id,cookies_b);
    await detailEventPage.validateEventDetailsAsParticipant(newTab, data_events_details.data);
});

test('View ongoing event details as a Participant from Dashboard ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'verparticipate@mail.com', password:'Testingdev123!'};
    const data_events = await api.getEventsLists(auth);
    var data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id,cookies);
    // access from as Logged-in User
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    const newTab = await homePage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsParticipant(newTab, data_events_details.data);
    await loginPage.goToLoginPage();
    await homePage.clickKeluarMenu();
});

test('Share via WhatsApp as a Guest User ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const data_events = await api.getEventsLists(auth);
    const data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id);

    await landingPage.goToLandingpage();
    const newTab = await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest(newTab);
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsGuest(newTab,data_events_details.data);
    await detailEventPage.clickShareViaWhatsapp(newTab);
});

test('Share via WhatsApp as a Logged-in User Non Participant ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'saprul@mail.com', password:'Testingdev123!'};
    const data_events = await api.getEventsLists(auth);
    const data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id);

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    const newTab = await homePage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab,data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsLoginUserNonParticipant(newTab, data_events_details.data);
    await detailEventPage.clickShareViaWhatsapp(newTab);
});

test('Share via WhatsApp as a Logged-in User Participant ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'verparticipate@mail.com', password:'Testingdev123!'};
    const data_events = await api.getEventsLists(auth);
    const data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id,cookies);

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    const newTab = await homePage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsParticipant(newTab, data_events_details.data);
    await detailEventPage.clickShareViaWhatsapp(newTab);
});

test('Share via Email as a Guest User ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const data_events = await api.getEventsLists(auth);
    const data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id);

    await landingPage.goToLandingpage();
    const newTab = await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest(newTab);
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsGuest(newTab,data_events_details.data);
    await detailEventPage.clickShareViaEmail(newTab);
});

test('Share via Email as a Logged-in User Non Participant ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'saprul@mail.com', password:'Testingdev123!'};
    const data_events = await api.getEventsLists(auth);
    const data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id);

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    const newTab = await homePage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsLoginUserNonParticipant(newTab, data_events_details.data);
    await detailEventPage.clickShareViaEmail(newTab);
});

test('Share via Email as a Logged-in User Participant ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'verparticipate@mail.com', password:'Testingdev123!'};
    const data_events = await api.getEventsLists(auth);
    const data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id,cookies);
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    const newTab = await homePage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsParticipant(newTab, data_events_details.data);
    await detailEventPage.clickShareViaEmail(newTab);
});

test('Add Events Agenda to Google Calendar ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'verparticipate@mail.com', password:'Testingdev123!'};
    const data_events = await api.getEventsLists(auth);
    const data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id,cookies);
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    const newTab = await homePage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsParticipant(newTab, data_events_details.data);
    await detailEventPage.clickAddToCalendar(newTab);
});

test('Failed to participate to an Events as a Non Logged-in User ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const data_events = await api.getEventsLists(auth);
    const data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id);
    await landingPage.goToLandingpage();
    const newTab = await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest(newTab);
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsGuest(newTab,data_events_details.data);
    await detailEventPage.clickDaftarWebinar(newTab);
    await loginPopupPage.failedLoginWithInvalidCredentials(newTab);
});

test('Failed to participate to an Events as a Unregistered User ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    const user = {name: await randomizer.RandomName(), email: await randomizer.RandomEmail(), phone: await randomizer.RandomPhoneNumber(), password: await randomizer.RandomPassword()};
    const data_events = await api.getEventsLists(auth);
    const data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id);
    await landingPage.goToLandingpage();
    const newTab = await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest(newTab);
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsGuest(newTab,data_events_details.data);
    await detailEventPage.clickDaftarWebinar(newTab);
    await loginPopupPage.failedregisterToParticipatingEvents(newTab,user);
});

test('Participate to an Events as an Unregistered User ( tags: @melaka-events @melaka-smoke-test-serial-events @melaka-jobs)', async ({page})=>
{
    var apiContext3 = await request.newContext();
    var loginc = new SaasAPIBase(apiContext3);
    const user = {name: await randomizer.RandomName(), email: await randomizer.RandomEmail(), phone: await randomizer.RandomPhoneNumber(), password: await randomizer.RandomPassword()}
    const data_events = await api.getEventsLists(auth);
    var data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id);

    await landingPage.goToLandingpage();
    const newTab = await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest(newTab);
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsGuest(newTab,data_events_details.data);
    await detailEventPage.clickDaftarWebinar(newTab);
    await loginPopupPage.registerToMelakaWithValidData(newTab,user);
    //await detailEventPage.validateSnackbarSuccessParticipating(newTab);
    const user_cookies = await loginc.loginViaAPI(user.email, user.password);
    data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id,user_cookies);
    await detailEventPage.validateEventDetailsAsParticipant(newTab, data_events_details.data);
});

test('[Defect SAAS-5687] Participate to an Events as an Unregistered User and validate header ( tags: @melaka-events @melaka-nightly-serial-events @melaka-jobs)', async ({page})=>
{
    var apiContext3 = await request.newContext();
    var loginc = new SaasAPIBase(apiContext3);
    const user = {name: await randomizer.RandomName(), email: await randomizer.RandomEmail(), phone: await randomizer.RandomPhoneNumber(), password: await randomizer.RandomPassword()}
    const data_events = await api.getEventsLists(auth);
    var data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id);

    await landingPage.goToLandingpage();
    const newTab = await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest(newTab);
    await eventListPage.validateOngoingEventsList(newTab, data_events);
    await eventListPage.clickLihatWebinar(newTab, data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsGuest(newTab,data_events_details.data);
    await detailEventPage.clickDaftarWebinar(newTab);
    await loginPopupPage.registerToMelakaWithValidData(newTab, user);
    //await detailEventPage.validateSnackbarSuccessParticipating(newTab); // Defect SAAS-5687
    const user_cookies = await loginc.loginViaAPI(user.email, user.password);
    data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id,user_cookies);
    await detailEventPage.validateEventDetailsAsParticipant(newTab, data_events_details.data);
    await landingPage.validateHeaderAsLogin(newTab);
});

test.skip('Receive email notification when success participate an events( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const data_events = await api.getEventsLists(auth);
    const subject_email = 'Pendaftaran webinar berhasil!'
    await mailtrapPage.verifyParticipateEvents(subject_email,data_events);
});

test.skip('Add to calendar from email notification ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const data_events = await api.getEventsLists(auth);
    const subject_email = 'Pendaftaran webinar berhasil!'
    await mailtrapPage.verifyParticipateEvents(subject_email,data_events);
    await mailtrapPage.addToCalendarFromEmail();
});

test.skip('Open detail events from email notification ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const data_events = await api.getEventsLists(auth);
    const subject_email = 'Pendaftaran webinar berhasil!'
    await mailtrapPage.verifyParticipateEvents(subject_email,data_events.data[0]);
    await mailtrapPage.openDetailsEventFromEmail();
});

test.skip('Participate to an Events then Changes Email ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''};
    const updated_account = {email:'', password:''};
    const data_events = await api.getEventsLists(auth);
    const data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id);
    // participate events
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsLoginUserNonParticipant(data_events_details.data);
    await detailEventPage.clickDaftarWebinar();
    await detailEventPage.validateSnackbarSuccessParticipating();
    await detailEventPage.validateEventDetailsAsParticipant(data_events_details.data);
    // change email
    await loginPage.goToLoginPage();
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(updated_account.email);
    await editProfilePage.verifyEmailSuccesUpdated(updated_account.email);
    await editProfilePage.clickLogoutButton();
    // view as participants
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(updated_account.email, updated_account.password);
    await homePage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsParticipant(data_events_details.data);
    // change email back to old email
    await loginPage.goToLoginPage();
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(account.email);
    await editProfilePage.verifyEmailSuccesUpdated(account.email);
    await editProfilePage.clickLogoutButton();
});

test.skip('User Login to Melaka (email X) and change to new email (email Y) then user logout and participate to events ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''};
    const updated_account = {email:'', password:''};
    const data_events = await api.getEventsLists(auth);
    const data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id);

    // change email
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(updated_account.email);
    await editProfilePage.verifyEmailSuccesUpdated(updated_account.email);
    await editProfilePage.clickLogoutButton();
    // participate events
    await landingPage.goToLandingpage();
    await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsGuest(newTab,data_events_details.data);
    await detailEventPage.clickDaftarWebinar();
    await loginPopupPage.loginWithValidCredentials(updated_account.email, updated_account.password);
    await detailEventPage.validateSnackbarSuccessParticipating();
    await detailEventPage.validateEventDetailsAsParticipant(data_events_details.data);
    // change email back to old email
    await loginPage.goToLoginPage();
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(account.email);
    await editProfilePage.verifyEmailSuccesUpdated(account.email);
    await editProfilePage.clickLogoutButton();
});

test.skip('User A Login to Melaka (email X) and participating to an events then change to new email (email Y), User B Login to Melaka (email Z) and change email to email X then cek the events ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const accountX = {email:'', password:''};
    const accountY = {email:'', password:''};
    const accountZ = {email:'', password:''};
    const data_events = await api.getEventsLists(auth);
    const data_events_details = await api.getEventsDetailsLists(auth,data_events.data[0].id);

    // participate events as account X
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(accountX.email, accountX.password);
    await homePage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsLoginUserNonParticipant(data_events_details.data);
    await detailEventPage.clickDaftarWebinar();
    await detailEventPage.validateSnackbarSuccessParticipating();
    await detailEventPage.validateEventDetailsAsParticipant(data_events_details.data);
    // change email to account Y
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(accountX.email, accountX.password);
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(accountY.email);
    await editProfilePage.verifyEmailSuccesUpdated(accountY.email);
    await homePage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsParticipant(data_events_details.data);
    await loginPage.goToLoginPage();
    await homePage.clickKeluarMenu();
    // account Z change email to account X
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(accountZ.email, accountZ.password);
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(accountX.email);
    await editProfilePage.verifyEmailSuccesUpdated(accountX.email);
    await loginPage.goToLoginPage();
    await homePage.clickKeluarMenu();
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(accountX.email, accountX.password);
    await homePage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events.data[0].title);
    await detailEventPage.validateEventDetailsAsLoginUserNonParticipant(data_events_details.data);
    // change email back to old email (X->Z, Y->X)
    await loginPage.goToLoginPage();
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(accountZ.email);
    await editProfilePage.verifyEmailSuccesUpdated(accountZ.email);
    await editProfilePage.clickLogoutButton();
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(accountY.email, accountY.password);
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(accountX.email);
    await editProfilePage.verifyEmailSuccesUpdated(accountX.email);
    await loginPage.goToLoginPage();
    await homePage.clickKeluarMenu();
});
