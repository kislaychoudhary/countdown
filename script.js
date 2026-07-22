// ======================================
// TARGET DATE
// ======================================

const targetDate = new Date("2026-08-04T13:00:00+05:30");


// ======================================
// ELEMENTS
// ======================================

const countdownScreen = document.getElementById("countdown-screen");
const revealScreen = document.getElementById("reveal-screen");

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const milliseconds = document.getElementById("milliseconds");


// ======================================
// UPDATE FUNCTION
// ======================================

function updateCountdown() {

    const now = new Date();

    let diff = targetDate - now;

    if (diff <= 0) {

        clearInterval(timer);

        countdownScreen.style.display = "none";

        revealScreen.classList.add("show");

        return;

    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));

    diff %= (1000 * 60 * 60 * 24);

    const h = Math.floor(diff / (1000 * 60 * 60));

    diff %= (1000 * 60 * 60);

    const m = Math.floor(diff / (1000 * 60));

    diff %= (1000 * 60);

    const s = Math.floor(diff / 1000);

    const ms = diff % 1000;


    days.textContent = d.toString();

    hours.textContent = h.toString().padStart(2, "0");

    minutes.textContent = m.toString().padStart(2, "0");

    seconds.textContent = s.toString().padStart(2, "0");

    milliseconds.textContent = ms.toString().padStart(3, "0");

}

updateCountdown();

const timer = setInterval(updateCountdown, 10);