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
const timer = document.getElementById("timer");
let timeLeft = 25 * 60; // in seconds
let endTime;
let intervalId = null;

function showTimer() {
  const m = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const s = String(timeLeft % 60).padStart(2, "0");
  timer.textContent = m + ":" + s;
}

function tick() {
  timeLeft = Math.max(0, Math.round((endTime - Date.now()) / 1000));
  showTimer();
  if (timeLeft === 0) pauseTimer();
}

function startTimer() {
  if (intervalId !== null || timeLeft === 0) return; // already running or finished
  endTime = Date.now() + timeLeft * 1000;
  intervalId = setInterval(tick, 250);
}

function pauseTimer() {
  clearInterval(intervalId);
  intervalId = null;
}

function resetTimer() {
  pauseTimer();
  timeLeft = 25 * 60;
  showTimer();
}

document.getElementById("start").addEventListener("click", startTimer);
document.getElementById("pause").addEventListener("click", pauseTimer);
document.getElementById("reset").addEventListener("click", resetTimer);

document.getElementById("fullscreen").addEventListener("click", function () {
  if (document.fullscreenElement) {
    document.exitFullscreen();
  } else {
    document.documentElement.requestFullscreen();
  }
});
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
