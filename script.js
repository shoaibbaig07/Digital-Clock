let time = document.getElementById("time")
let timestamp = document.getElementById("timestamp")
let themeBtn = document.getElementById("themeBtn");

document.addEventListener("DOMContentLoaded", () => {
    setInterval(showtime, 1000);
});

const showtime = () => {
    let date = new Date();

    let hour24 = date.getHours();
    let min = date.getMinutes();
    let sec = date.getSeconds();

    let hour12 = hour24 % 12 || 12;

    hour12 = String(hour12).padStart(2, "0");
    min = String(min).padStart(2, "0");
    sec = String(sec).padStart(2, "0");

    time.innerHTML = `${hour12}:${min}:${sec}`;
    timestamp.innerHTML = hour24 < 12 ? "AM" : "PM";

};

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeBtn.textContent = "Dark Mode";
    }
    else {
        themeBtn.textContent = "Light Mode";
    }

});

showtime();