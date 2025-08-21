let timerInterval;
let gsapAnim;
let timeLeft = 0;
let totalTime = 0;

// Timer function
function startTimer(seconds, onTick, onComplete) {
  timeLeft = seconds;
  totalTime = seconds;

  if (onTick) onTick(timeLeft);

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeLeft--;

    if (onTick) onTick(timeLeft);

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (onComplete) onComplete();
    }
  }, 1000);
}

// --- Progress Circle Setup ---
const circle = document.querySelector(".progress-ring__circle");
const radius = circle.r.baseVal.value;
const circumference = radius * 2 * Math.PI;

circle.style.strokeDasharray = `${circumference} ${circumference}`;
circle.style.strokeDashoffset = circumference;

function setProgress(percent) {
  const offset = circumference - (percent / 100) * circumference;
  circle.style.strokeDashoffset = offset;
}

// --- DOM Elements ---
const input = document.getElementById("secondsInput");
const display = document.getElementById("timerDisplay");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

// Start Timer
startBtn.addEventListener("click", () => {
  const seconds = parseInt(input.value);

  if (isNaN(seconds) || seconds <= 0) {
    alert("Enter a valid number");
    return;
  }

  circle.style.strokeDashoffset = circumference;

  if (gsapAnim) gsapAnim.kill();

  gsapAnim = gsap.to(circle, {
    strokeDashoffset: 0,
    duration: seconds,
    ease: "linear",
  });

  startTimer(
    seconds,
    (time) => {
      let mins = Math.floor(time / 60);
      let secs = time % 60;
      display.textContent =
        time > 0
          ? `${mins.toString().padStart(2, "0")}:${secs
              .toString()
              .padStart(2, "0")}`
          : "00:00";
    },
    () => {
      display.textContent = "✅ Finished!";
      //   document.body.style.background = "lightgreen";
    }
  );
});

stopBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  if (gsapAnim) gsapAnim.pause();
});

resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  if (gsapAnim) gsapAnim.kill();
  timeLeft = totalTime;
  display.textContent = "--";
  circle.style.strokeDashoffset = circumference;
});
