const FORMAT = document.getElementById("FORMAT");
const TIME = document.getElementById("TIME");
const PERIOD = document.getElementById("PERIOD");

function addZero(value) {
    return String(value).padStart(2, "0");
}

function render(now) {
    const is12 = FORMAT.checked;
    let hours = now.getHours();

    PERIOD.textContent = is12 ? (hours >= 12 ? "pm" : "am") : "";

    if (is12) {
        hours = hours % 12 || 12;
    }

    const H = addZero(hours);
    const M = addZero(now.getMinutes());
    const S = addZero(now.getSeconds());

    TIME.textContent = `${H}:${M}:${S}`;
}

function updateClock() {
    const now = new Date();

    render(now);

    setTimeout(updateClock, 1000 - now.getMilliseconds());
}

FORMAT.addEventListener("change", () => render(new Date()));

updateClock();