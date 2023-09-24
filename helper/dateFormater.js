function formatDate(datetime){
    var date = new Date(datetime);
    var days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', "Jum'at", 'Sabtu'];
    var months = ['Januari', 'Februari', 'Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
    var eventDay = date.getDay();
    var eventYear = date.getFullYear();
    var eventMonth = date.getMonth();
    var eventDate  = (date.getDate()<10?'0':'') + date.getDate();
    var eventDateFormat = days[eventDay] + ', ' + eventDate + ' ' + months[eventMonth] + ' ' + eventYear;
    return eventDateFormat
}

function formatTime(datetime){
    var date = new Date(datetime)
    var hours = (date.getHours()<10?'0':'') + date.getHours();
    var minutes = (date.getMinutes()<10?'0':'') + date.getMinutes();
    var eventTimeFormat = hours+ ':' + minutes + ' WIB';

    return eventTimeFormat
}

function DefaultDate(date) {
    const monthNames = ["Jan", "Feb", "Mar","Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    let start_date = new Date()
    start_date.setDate(start_date.getDate() + date);
    let set_date = String(start_date.getDate()).padStart(2, '0') + "-" + monthNames[String(start_date.getMonth() + 1).padStart(2, '0') - 1] + "-" + (start_date.getFullYear());

    return set_date
}

function getCurrentMonth() {
    const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const currentDate = new Date();
    const currentMonth = months[currentDate.getMonth()];
    return currentMonth
}

function getCurrentMonth3Digits() {
    const months = ["Jan", "Feb", "Mar","Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    const currentDate = new Date();
    const currentMonth = months[currentDate.getMonth()];
    return currentMonth
}

function getCurrentYear() {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    return currentYear;
}

function formatDateWith3DigitMonth(date) {
    const months = [ "Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    return `${day} ${month} ${year}`;
}

function generateDateAgo(daysAgo) {
    const today = new Date();
    const targetDate = new Date(today);
    targetDate.setDate(today.getDate() - daysAgo);

    return targetDate;
}

const hintFilterAccjur = async ()  => {
    var mapsMonthHint = new Map();
    mapsMonthHint.set(1, "Mulai Minggu, 01 Januari - Selasa, 31 Januari 2023");
    mapsMonthHint.set(2, "Mulai Rabu, 01 Februari - Selasa, 28 Februari 2023");
    mapsMonthHint.set(3, "Mulai Rabu, 01 Maret - Jum'at, 31 Maret 2023");
    mapsMonthHint.set(4, "Mulai Sabtu, 01 April - Minggu, 30 April 2023");
    mapsMonthHint.set(5, "Mulai Senin, 01 Mei - Rabu, 31 Mei 2023");
    mapsMonthHint.set(6, "Mulai Kamis, 01 Juni - Jumat, 30 Juni 2023");
    mapsMonthHint.set(7, "Mulai Sabtu, 01 Juli - Senin, 31 Juli 2023");
    mapsMonthHint.set(8, "Mulai Selasa, 01 Agustus - Kamis, 31 Agustus 2023");
    mapsMonthHint.set(9, "Mulai Jum'at, 01 September - Sabtu, 30 September 2023");
    mapsMonthHint.set(10, "Mulai Minggu, 01 Oktober - Selasa, 31 April 2023");
    mapsMonthHint.set(11, "Mulai Rabu, 01 November - Kamis, 30 November 2023");
    mapsMonthHint.set(12, "Mulai Jum'at, 01 Desember - Minggu, 31 Desember 2023");
    return mapsMonthHint
}

function getTomorrowDateTime() {
    const daysOfWeek = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(now.getDate() + 1);

    const dayOfWeek = daysOfWeek[tomorrow.getDay()];
    const day = tomorrow.getDate();
    const month = months[tomorrow.getMonth()];
    const year = tomorrow.getFullYear();
    const hours = tomorrow.getHours().toString().padStart(2, "0");
    const minutes = tomorrow.getMinutes().toString().padStart(2, "0");

    return `${dayOfWeek}, ${day} ${month} ${year} pukul ${hours}:${minutes}`;
  }

module.exports = {formatDate,formatTime,DefaultDate, getCurrentMonth, getCurrentYear, hintFilterAccjur, getCurrentMonth3Digits,formatDateWith3DigitMonth,generateDateAgo,getTomorrowDateTime}
