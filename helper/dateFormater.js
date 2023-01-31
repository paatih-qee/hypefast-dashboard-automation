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

module.exports = {formatDate,formatTime,DefaultDate}
