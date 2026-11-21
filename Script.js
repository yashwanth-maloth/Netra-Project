function updateClock() {
    const now = new Date();

    document.getElementById("clock-time").textContent =
        now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });
}

updateClock();
setInterval(updateClock, 1000);