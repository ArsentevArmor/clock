function addZero(value) {
    return String(value).padStart(2, "0");
}

function updateClock() {
    const now = new Date();

    const H = addZero(now.getHours());
    const M = addZero(now.getMinutes());
    const S = addZero(now.getSeconds());

    document.getElementById("CLOCK").textContent = `${H}:${M}:${S}`;

    setTimeout(updateClock, 1000 - now.getMilliseconds());
}

updateClock();