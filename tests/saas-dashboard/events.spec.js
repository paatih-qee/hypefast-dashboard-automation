const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('./../../utils/api/SaasAPIBase');
const {AdminEventManagementAPI} = require('./../../utils/api/api-event-management/AdminEventsManagementAPI');
const randomizer = require('../../helper/randomizer_user_saas');
let cookies;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    api = new AdminEventManagementAPI(apiContext);
    email = 'admin';
    password = 'admin123';
    cookies = await login.loginViaAPI(email,password);
});

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    editProfilePage = saasDashboard.getEditProfilePage();
    editProfileChangeEmailPage = saasDashboard.getChangeEmailPage();
    homePage = saaSDashboard.getHomePage();
    eventListPage = saaSDashboard.getEventListPage();
    detailEventPage = saaSDashboard.getDetailEventPage();
    landingPage = SaasDashboard.getLandingPage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
});

test.skip('View no event in list as a Guest User ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    await landingPage.goToLandingpage();
    await landingPage.goToEventPageFromEdukasiDroplist();
    await eventListPage.validateEventListPageAsGuest();
    await eventListPage.validateNoOngoingEventsList();
});

test.skip('View no event in list as a Verified User ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await loginPage.clickDaftarWebinarMenu();
    await eventListPage.validateNoOngoingEventsList();
});

test.skip('View no event in list as an Unverified User ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''};
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await loginPage.clickDaftarWebinarMenu();
    await eventListPage.validateNoOngoingEventsList();
});

test.skip('View ongoing event details as a Guest User ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const events1 = {title: '',
        description: '',
        location: '',
        link: '',
        start_time: '',
        end_time: '',
        type: ''
    };
    const events2 = {title: '',
        description: '',
        location: '',
        link: '',
        start_time: '',
        end_time: '',
        type: ''
    };

    await api.createNewEvents(cookies, events1);
    await api.createNewEvents(cookies, events2);
    const data_events = await api.getEventsLists(cookies,'ongoing');
    await landingPage.goToLandingpage();
    await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsGuest(data_events[0]);
});

test.skip('View ongoing event details as an Non-Participant from Dashboard ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''};
    const data_events = await api.getEventsLists(cookies,'ongoing');
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await loginPage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsNonParticipant(data_events[0]);
    await loginPage.goToLoginPage();
    await homePage.clickKeluarMenu();
});

test.skip('View ongoing event details as an Non-Participant from Landing Page ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const data_events = await api.getEventsLists(cookies,'ongoing');
    await landingPage.goToLandingpage();
    await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsNonParticipant(data_events[0]);
});

test.skip('View ongoing event details as a Participant from Dashboard ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''};
    const data_events = await api.getEventsLists(cookies,'ongoing');
    // access from as Logged-in User
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await loginPage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsParticipant();
    await loginPage.goToLoginPage();
    await homePage.clickKeluarMenu();
});

test.skip('View ongoing event details as a Participant from Landing Page ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''};
    const data_events = await api.getEventsLists(cookies,'ongoing');
    // access from LandingPage
    await landingPage.goToLandingpage();
    await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsNonParticipant(data_events[0]);
    await detailEventPage.clickDaftarWebinar();
    await detailEventPage.loginWithValidCredentials(account.email, account.password);
    await detailEventPage.validateEventDetailsAsParticipant(data_events[0]);
    await loginPage.goToLoginPage();
    await homePage.clickKeluarMenu();
});

test.skip('Participate to an Events as a Logged-in User ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''};
    const data_events = await api.getEventsLists(cookies,'ongoing');
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await loginPage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsNonParticipant(data_events[0]);
    await detailEventPage.clickDaftarWebinar();
    await detailEventPage.validateSnackbarSuccessParticipating();
    await detailEventPage.validateEventDetailsAsParticipant(data_events[0]);
});

test.skip('Participate to an Events as a Non Logged-in User ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''};
    const data_events = await api.getEventsLists(cookies,'ongoing');
    await landingPage.goToLandingpage();
    await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsGuest(data_events[0]);
    await detailEventPage.clickDaftarWebinar();
    await detailEventPage.loginWithValidCredentials(account.email, account.password);
    await detailEventPage.validateSnackbarSuccessParticipating();
    await detailEventPage.validateEventDetailsAsParticipant(data_events[0]);
});

test.skip('Participate to an Events as an Unregistered User ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    const data_events = await api.getEventsLists(cookies,'ongoing');
    await landingPage.goToLandingpage();
    await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsGuest(data_events[0]);
    await detailEventPage.clickDaftarWebinar();
    await detailEventPage.registerToParticipatingEvents(user);
    await detailEventPage.validateSnackbarSuccessParticipating();
    await detailEventPage.validateEventDetailsAsParticipant(data_events[0]);
});

test.skip('Receive email notification when success participate an events( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const data_events = await api.getEventsLists(cookies,'ongoing');
    const subject_email = 'Pendaftaran webinar berhasil!'
    await mailtrapPage.verifyParticipateEvents(subject_email,data_events);
});

test.skip('Add to calendar from email notification ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const data_events = await api.getEventsLists(cookies,'ongoing');
    const subject_email = 'Pendaftaran webinar berhasil!'
    await mailtrapPage.verifyParticipateEvents(subject_email,data_events);
    await mailtrapPage.addToCalendarFromEmail();
});

test.skip('Open detail events from email notification ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const data_events = await api.getEventsLists(cookies,'ongoing');
    const subject_email = 'Pendaftaran webinar berhasil!'
    await mailtrapPage.verifyParticipateEvents(subject_email,data_events);
    await mailtrapPage.openDetailsEventFromEmail();
});

test.skip('Share via WhatsApp as a Guest User ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const data_events = await api.getEventsLists(cookies,'ongoing');
    await landingPage.goToLandingpage();
    await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsGuest(data_events[0]);
    await detailEventPage.clickShareViaWhatsapp();
});

test.skip('Share via WhatsApp as a Logged-in User Non Participant ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''};
    const data_events = await api.getEventsLists(cookies,'ongoing');
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await loginPage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsNonParticipant(data_events[0]);
    await detailEventPage.clickShareViaWhatsapp();
});

test.skip('Share via WhatsApp as a Logged-in User Participant ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''};
    const data_events = await api.getEventsLists(cookies,'ongoing');
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await loginPage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsParticipant();
    await detailEventPage.clickShareViaWhatsapp();
});

test.skip('Share via Email as a Guest User ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const data_events = await api.getEventsLists(cookies,'ongoing');
    await landingPage.goToLandingpage();
    await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsGuest(data_events[0]);
    await detailEventPage.clickShareViaEmail();
});

test.skip('Share via Email as a Logged-in User Non Participant ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''};
    const data_events = await api.getEventsLists(cookies,'ongoing');
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await loginPage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsNonParticipant(data_events[0]);
    await detailEventPage.clickShareViaEmail();
});

test.skip('Share via Email as a Logged-in User Participant ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''};
    const data_events = await api.getEventsLists(cookies,'ongoing');
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await loginPage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsNonParticipant(data_events[0]);
    await detailEventPage.clickShareViaEmail();
});

test.skip('Add Events Agenda to Google Calendar ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''};
    const data_events = await api.getEventsLists(cookies,'ongoing');
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await loginPage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsNonParticipant(data_events[0]);
    await detailEventPage.clickAddToCalendar();
});

test.skip('Failed to participate to an Events as a Non Logged-in User ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const data_events = await api.getEventsLists(cookies,'ongoing');
    await landingPage.goToLandingpage();
    await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsGuest(data_events[0]);
    await detailEventPage.clickDaftarWebinar();
    await detailEventPage.failedLoginWithInvalidCredentials();
});

test.skip('Failed to participate to an Events as a Unregistered User ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()};
    const data_events = await api.getEventsLists(cookies,'ongoing');
    await landingPage.goToLandingpage();
    await landingPage.goToEventPage();
    await eventListPage.validateEventListPageAsGuest();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsGuest(data_events[0]);
    await detailEventPage.clickDaftarWebinar();
    await detailEventPage.failedregisterToParticipatingEvents(user);
});

test.skip('Participate to an Events then Changes Email ( tags: @melaka-events @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:''};
    const updated_account = {email:'', password:''};
    const data_events = await api.getEventsLists(cookies,'ongoing');
    // participate events
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await loginPage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsNonParticipant(data_events[0]);
    await detailEventPage.clickDaftarWebinar();
    await detailEventPage.validateSnackbarSuccessParticipating();
    await detailEventPage.validateEventDetailsAsParticipant(data_events[0]);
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
    await loginPage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsParticipant();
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
    const data_events = await api.getEventsLists(cookies,'ongoing');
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
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsGuest(data_events[0]);
    await detailEventPage.clickDaftarWebinar();
    await detailEventPage.loginWithValidCredentials(updated_account.email, updated_account.password);
    await detailEventPage.validateSnackbarSuccessParticipating();
    await detailEventPage.validateEventDetailsAsParticipant(data_events[0]);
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
    const data_events = await api.getEventsLists(cookies,'ongoing');
    // participate events as account X
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(accountX.email, accountX.password);
    await loginPage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsNonParticipant(data_events[0]);
    await detailEventPage.clickDaftarWebinar();
    await detailEventPage.validateSnackbarSuccessParticipating();
    await detailEventPage.validateEventDetailsAsParticipant(data_events[0]);
    // change email to account Y
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(accountX.email, accountX.password);
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(accountY.email);
    await editProfilePage.verifyEmailSuccesUpdated(accountY.email);
    await loginPage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsParticipant();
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
    await loginPage.clickDaftarWebinarMenu();
    await eventListPage.validateOngoingEventsList(data_events);
    await eventListPage.clickLihatWebinar(data_events[0].title);
    await detailEventPage.validateEventDetailsAsNonParticipant(data_events[0]);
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
