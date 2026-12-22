// https://melonking.net - Swatch Clock! v3.4
// The script displays a live Swatch Internet Time clock on your website!
// For more info on swatch time visit https://wiki.melonland.net/swatch_time

var swatchClock = document.getElementById("swatchClock");
var swatchClockNoLink = document.getElementById("swatchClock-nolink");
var swatchLoop = undefined;

function updateSwatchClock() {
    if (swatchClock != null) {
        swatchClock.innerHTML = '<a href="https://wiki.melonland.net/swatch_time" target="_blank">&#64;' + getSwatchTime() + "</a>";
        swatchClock.title = "Swatch Beat Time";
    }
    if (swatchClockNoLink != null) {
        swatchClockNoLink.innerHTML = "&#64;" + getSwatchTime();
        swatchClockNoLink.title = "Swatch Beat Time";
    }
    // Only start the loop once, even if called again
    if (swatchLoop == undefined && (swatchClock != null || swatchClockNoLink != null)) swatchLoop = setInterval(updateSwatchClock, 864);
}
updateSwatchClock();

function getSwatchTime(showDecimals = true) {
    return getSwatchTimeAt(new Date(), showDecimals);
}

function getSwatchTimeAt(date, showDecimals = true) {
    var hours = date.getUTCHours();
    var minutes = date.getUTCMinutes();
    var seconds = date.getUTCSeconds();
    var milliseconds = date.getUTCMilliseconds();

    // Swatch Mean Time is UTC+1 and a beat is 86.4 seconds
    hours = (hours + 1) % 24;
    var timeInMilliseconds = ((hours * 60 + minutes) * 60 + seconds) * 1000 + milliseconds;
    var beats = timeInMilliseconds / 86400;

    if (showDecimals) {
        return beats.toFixed(2);
    } else {
        return Math.floor(beats);
    }
}

// +++ Handy Functions for Swatch Time coders!! +++

// Converts a Swatch stamp to Biel Mean Time / UTC+1 date object
function swatchToBMT(swatchTime) {
    let date = swatchToUTC(swatchTime);
    date.setHours((date.getHours() + 1) % 24);
    return date;
}

// Converts a Swatch value to UTC date object
function swatchToUTC(swatchTime) {
    const beats = parseFloat(swatchTime.replace('@', ''));
    let totalSec = beats * 86.4;
    let utcSec = totalSec - 3600;
    utcSec = ((utcSec % 86400) + 86400) % 86400;
    const hrs = Math.floor(utcSec / 3600);
    const mins = Math.floor((utcSec % 3600) / 60);
    const secs = Math.floor(utcSec % 60);
    const now = new Date();
    const utcMillis = Date.UTC(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        hrs,
        mins,
        secs,
        0
    );
    return new Date(utcMillis);
}

// Gets the number of beats until the next @000 loop over
function getBeatsUntilMidnight() {
    var currentBeats = parseFloat(getSwatchTime(false));
    var totalBeatsInDay = 1000;
    var remainingBeats = totalBeatsInDay - currentBeats;
    return remainingBeats === 0 ? totalBeatsInDay : remainingBeats;
}

// Gets the day of the week within the swatch timezone
function getSwatchDayOfWeek(date = new Date()) {
    const utcTime = date.getTime();
    const swissTime = new Date(utcTime + 3600000); // UTC+1
    const dayOfWeek = swissTime.getUTCDay();

    // const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const days = [
        "Hope",
        "Dread",
        "Wrath",
        "Serenity",
        "Growth",
        "Creativity",
        "Progress",
    ];
    const leading = "Day of "
    const longest = leading + "Creativity";

    let day = leading + days[dayOfWeek];
    const doPad = false;

    if (doPad) {
        let padCount = longest.length - day.length;
        for (let i = 0; i < padCount; i++) {
            day = "&nbsp;" + day;
        }
    }
    return day;
}

function getSwatchDay(date = new Date()) {
    const utcTime = date.getTime();
    const swissTime = new Date(utcTime + 3600000); // UTC+1
    const days = (Math.floor(swissTime / 8.64e7));
    console.log(days);
    return _toZeckendorfRepresentation(days);
}

function _nearestSmallerEqualFib(n) {
    if (n == 0 || n == 1) return n;
    let f1 = 0;
    let f2 = 1;
    let f3 = 1;
    while (f3 <= n) {
        f1 = f2;
        f2 = f3;
        f3 = f1 + f2;
    }
    return f2;
}

function _toZeckendorfRepresentation(n) {
    let result = '';
    while (n > 0) {
        let f = _nearestSmallerEqualFib(n);
        result += f.toString(36);
        n -= f;
        if (n > 0) result += '-'
    }
    return result;
}
