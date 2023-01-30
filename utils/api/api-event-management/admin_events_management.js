const { expect } = require("@playwright/test");
const fs = require('fs');
const path = require('path');

class AdminEventManagementAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async eventBasicAuth(){
    // Set basic authentication credentials
    const credentials = process.env.EVENT_ADMIN_CREDENTIALS;
    const encodedCredentials = Buffer.from(credentials).toString('base64');
    const basicAuth =`Basic ${encodedCredentials}`;

    return basicAuth;
}

async getEventsLists(auth){
    let endpoint = '/events?page=1&sort=asc&per_page=10';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Authorization': auth
        }
    });
    let apiResponse =  await response.json();
    console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response: '+ JSON.stringify(apiResponse));

    return apiResponse
}

async getEventsDetailsLists(auth,id,cookies=''){
    let endpoint = '/events/'+id;
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Authorization': auth,
            'Cookie': cookies
        }
    });
    let apiResponse =  await response.json();
    console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response: '+ JSON.stringify(apiResponse));

    return apiResponse
}

async getEventsParticipants(auth){
    let endpoint = '/TBC';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Authorization': auth
        }
    });
    let apiResponse =  await response.json();
    console.log('response: '+ JSON.stringify(apiResponse));

    return apiResponse
}

async updateEventsStatustoInactive(auth,id){
    let endpoint = '/admin/events/'+id;
    let response = await this.apiContext.patch(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            Accept: "*/*",
            ContentType: "multipart/form-data",
            Authorization: auth
        },
        data: {
            is_active: false,
            cancellation_reason: 'Remove for automation test purpose'
        }
    });
    let apiResponse =  await response.json();
    console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response: '+ JSON.stringify(apiResponse));

    return apiResponse
}

async createNewEvents(auth, data_events){
    let endpoint = '/admin/events';
    let file = path.resolve('./utils/source-files/banner.png');
    let image = fs.readFileSync(file);
    let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            Accept: "*/*",
            ContentType: "multipart/form-data",
            Authorization: auth
        },
        multipart: {
            file: {
                name: file,
                mimeType: 'image/png',
                buffer: image,
            },
            title: data_events.title,
            description: data_events.description,
            location: data_events.location,
            link: data_events.link,
            start_time: data_events.start_time,
            end_time: data_events.end_time,
            type: data_events.type,
            status: "active"
        }
    });
    let apiResponse =  await response.json();
    console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
    console.log('response: '+ JSON.stringify(apiResponse));

    return apiResponse
}

async setDates(additional_day){
    var currentTime = new Date();
    var year = currentTime.getFullYear();
    var months = currentTime.getMonth() + 1; // months are zero-indexed
    var days = currentTime.getDate()+additional_day;
    var hours = currentTime.getHours();
    var minutes = currentTime.getMinutes();
    var seconds = currentTime.getSeconds();
    var month = await this.validateMonth(year, months, days);
    var day = await this.validateDays(year, months, days);
    // add leading zeros if necessary
    month = (month < 10) ? "0" + month : month;
    day = (day < 10) ? "0" + day : day;
    hours = (hours < 10) ? "0" + hours : hours;
    minutes = (minutes < 10) ? "0" + minutes : minutes;
    seconds = (seconds < 10) ? "0" + seconds : seconds;
    // get the time zone offset (in minutes)
    var timeZoneOffset = currentTime.getTimezoneOffset();
    // convert the time zone offset to hours and minutes (HH:mm)
    var timeZoneOffsetHours = Math.floor(timeZoneOffset / 60);
    var timeZoneOffsetMinutes = timeZoneOffset % 60;
    // add a "+" or "-" sign to the time zone offset
    var timeZoneSign = (timeZoneOffset < 0) ? "+" : "-";
    // add leading zeros if necessary
    timeZoneOffsetHours = (timeZoneOffsetHours < 10) ? "0" + (Math.abs(timeZoneOffsetHours)) : (Math.abs(timeZoneOffsetHours));
    timeZoneOffsetMinutes = (timeZoneOffsetMinutes < 10) ? "0" + timeZoneOffsetMinutes : timeZoneOffsetMinutes;
    // combine the date and time components into the desired format
    var dateTimeString = year + "-" + month + "-" + day + "T" + hours + ":" + minutes + ":" + seconds + timeZoneSign + timeZoneOffsetHours + ":" + timeZoneOffsetMinutes;
    console.log(dateTimeString);
    return dateTimeString;
}

async validateDays(year, month, day){
    let total_day = new Date(year, month, 0).getDate();

    if (day > total_day) {
        return day = day - total_day
    } else {
        return day
    }
}

async validateMonth(year, month, day){
    let total_day = new Date(year, month, 0).getDate();

    if (day > total_day) {
        return month = month + 1
    } else {
        return month
    }
}

async deactiveAllEvents(auth){
    var response = await this.getEventsLists(auth);
    var events_number = (response.data).length ;
    if ( events_number > 0){
        for (let i = 0 ; i < events_number; i++){
            await this.updateEventsStatustoInactive(auth,response.data[i].id);
        }
    } else {
        console.log('already have no events list')
    }
    console.log('delete events')
}

}
module.exports = {AdminEventManagementAPI};