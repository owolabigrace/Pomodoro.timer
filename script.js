let settings = {
  work: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
  sessionsBeforeLongBreak: 4
};

let timeLeft = settings.work;
let timer = null;

let sessionCount = 0;
let isRunning = false;
let sessionType = "Work";

const timerDisplay = document.getElementById("timer");
const sessionDisplay = document.getElementById("sessionType");
const sessionCountDisplay = document.getElementById("sessionCount");
const alarm = document.getElementById("alarm");

const progressCircle = document.querySelector(".progress-ring-circle");

const radius = 100;
const circumference = 2 * Math.PI * radius;

if (progressCircle) {
  progressCircle.style.strokeDasharray = circumference;
  progressCircle.style.strokeDashoffset = 0;
}

function updateProgressRing() {
  if (!progressCircle) return;

  let totalTime;

  if (sessionType === "Work") {
    totalTime = settings.work;
  } else if (sessionType === "Short Break") {
    totalTime = settings.shortBreak;
  } else {
    totalTime = settings.longBreak;
  }

  const progress = timeLeft / totalTime;
  const offset = circumference - progress * circumference;

  progressCircle.style.strokeDashoffset = offset;
}

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  timerDisplay.textContent =
    `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

  sessionDisplay.textContent = sessionType;
  sessionCountDisplay.textContent = sessionCount;

  if (isRunning) {
    timerDisplay.classList.add("running");
    timerDisplay.classList.remove("paused");
  } else {
    timerDisplay.classList.add("paused");
    timerDisplay.classList.remove("running");
  }

  updateProgressRing();
}

function switchSession() {
  alarm.currentTime = 0;

  alarm.play().catch(() => {
    console.log("Sound blocked until user interacts with page");
  });

  if (sessionType === "Work") {
    sessionCount++;

    if (sessionCount % settings.sessionsBeforeLongBreak === 0) {
      sessionType = "Long Break";
      timeLeft = settings.longBreak;
    } else {
      sessionType = "Short Break";
      timeLeft = settings.shortBreak;
    }
  } else {
    sessionType = "Work";
    timeLeft = settings.work;
  }
}

function syncInputs() {
  document.getElementById("workInput").value = settings.work / 60;
  document.getElementById("shortBreakInput").value =
    settings.shortBreak / 60;
  document.getElementById("longBreakInput").value =
    settings.longBreak / 60;
}

function startTimer() {
  if (isRunning) return;

  isRunning = true;

  timer = setInterval(() => {
    timeLeft--;

    if (timeLeft <= 0) {
      clearInterval(timer);
      isRunning = false;

      switchSession();
      updateProgressRing();

      startTimer();

      return;
    }

    updateDisplay();
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;

  updateDisplay();
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;

  sessionType = "Work";
  timeLeft = settings.work;
  sessionCount = 0;

  updateDisplay();
}

function saveSettings() {
  const work = document.getElementById("workInput").value;
  const shortBreak = document.getElementById("shortBreakInput").value;
  const longBreak = document.getElementById("longBreakInput").value;

  settings.work = work * 60;
  settings.shortBreak = shortBreak * 60;
  settings.longBreak = longBreak * 60;

  localStorage.setItem(
    "pomodoroSettings",
    JSON.stringify(settings)
  );

  resetTimer();
}

function loadSettings() {
  const saved = localStorage.getItem("pomodoroSettings");

  if (saved) {
    settings = JSON.parse(saved);
  }

  syncInputs();
}

document
  .getElementById("saveSettingsBtn")
  .addEventListener("click", saveSettings);

document
  .getElementById("startBtn")
  .addEventListener("click", startTimer);

document
  .getElementById("pauseBtn")
  .addEventListener("click", pauseTimer);

document
  .getElementById("resetBtn")
  .addEventListener("click", resetTimer);

loadSettings();
updateDisplay();