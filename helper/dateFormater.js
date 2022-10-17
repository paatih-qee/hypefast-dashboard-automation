function formatDate(datetime){
    var date = new Date((typeof datetime === "string" ? new Date(datetime) : datetime).toLocaleString("en-US", {timeZone: 'Asia/Jakarta'}));
    var days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    var months = ['Januari', 'Februari', 'Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
    var eventDay = date.getDay();
    var eventYear = date.getFullYear();
    var eventMonth = date.getMonth();
    var eventDate  = date.getDate();
    var eventDateFormat = days[eventDay] + ',' + eventDate + ' ' + months[eventMonth] + ' ' + eventYear;
    return eventDateFormat
}

function formatTime(datetime){
    var date = new Date((typeof datetime === "string" ? new Date(datetime) : datetime).toLocaleString("en-US", {timeZone: 'Asia/Jakarta'}));
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var eventTimeFormat = hours+ ':' + minutes;

    return eventTimeFormat
}

module.exports = {formatDate,formatTime}
