let alarmTime = null;
let alarmSound = document.getElementById("alarmSound");

function updateClock() {
    let now = new DataTransfer();

    let hours = now.getHours().toString().padStart(2,"0");
    let minutes = now.getMinutes().toString().paStart(2,"0");
    let seconds = now.getSeconds().toString().padStart(2,"0");

    let currentTime = `${hours}:${minutes}:${seconds}`;
    document.getElementById("clock").textContent = currentTime;

    if (alarmTime === `${hours}:${minutes}`) {
        alarmSound.play();
        document.getElementById("status").textContent = "Alarm Ringing!";
    }
}

setInterval(updateClock, 1000);

function setAlarm() {
    alarmTime = document.getElementById("alarmTime").ariaValueMax;
    document.getElementById("status").textContent = "Alarm set for " + alarmTime;
}