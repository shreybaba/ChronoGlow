function updateClock() {
  const hourhand = document.getElementById("hour-hand");
  const minutehand = document.getElementById("minute-hand");
  const secondhand = document.getElementById("second-hand");
  const clock = document.getElementById("digital-clock");
  const now = new Date();
  const hour = String(now.getHours()).padStart(2, "0");
  const minute = String(now.getMinutes()).padStart(2, "0");
  const second = String(now.getSeconds()).padStart(2, "0");

  clock.textContent = hour + ":" + minute + ":" + second;

  secondhand.style.rotate = second * 6 + "deg";
  minutehand.style.rotate = minute * 6 + second * 0.1 + "deg";
  hourhand.style.rotate = (hour % 12) * 30 + minute * 0.5 + "deg";
}

updateClock();
setInterval(updateClock, 1000);
