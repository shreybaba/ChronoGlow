function updateClock() {
  const clock = document.getElementById("digital-clock");
  const now = new Date();
  const hour = String(now.getHours()).padStart(2, "0");
  const minute = String(now.getMinutes()).padStart(2, "0");
  const second = String(now.getSeconds()).padStart(2, "0");

  clock.textContent = hour + ":" + minute + ":" + second;
}

updateClock();
setInterval(updateClock, 1000);
