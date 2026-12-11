// 1. 读取已保存的日期，若无则默认 2027-01-01
let savedDate = localStorage.getItem("customTargetDate") || "2027-01-01";
let targetDate = new Date(savedDate + "T00:00:00").getTime();
document.getElementById("dateInput").value = savedDate;

// 2. 点击按钮设定新的 YYYY-MM-DD 日期
function setNewDate() {
  const inputVal = document.getElementById("dateInput").value.trim();
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

  if (!dateRegex.test(inputVal) || isNaN(new Date(inputVal + "T00:00:00").getTime())) {
    alert("请输入正确的日期格式，例如：2027-05-01");
    return;
  }

  localStorage.setItem("customTargetDate", inputVal);
  targetDate = new Date(inputVal + "T00:00:00").getTime();
  updateCountdown();
}

// 3. 倒计时核心刷新逻辑
function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;
  const countdownEl = document.getElementById("countdown");

  if (distance <= 0) {
    countdownEl.innerHTML = "<h2 style='letter-spacing:2px;'>我们已正式上线！</h2>";
    return;
  }

  // 如果之前显示过“已上线”，重新设定未来日期时恢复四个方块
  if (!document.getElementById("days")) {
    countdownEl.innerHTML = `
      <div class="time-box"><span id="days">00</span><small>DAYS / 天</small></div>
      <div class="time-box"><span id="hours">00</span><small>HOURS / 时</small></div>
      <div class="time-box"><span id="minutes">00</span><small>MINS / 分</small></div>
      <div class="time-box"><span id="seconds">00</span><small>SECS / 秒</small></div>
    `;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = String(days).padStart(2, "0");
  document.getElementById("hours").innerText = String(hours).padStart(2, "0");
  document.getElementById("minutes").innerText = String(minutes).padStart(2, "0");
  document.getElementById("seconds").innerText = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

// 4. 北欧 & 日本双图自动轮播（每 6 秒切换一次）
const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

setInterval(() => {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}, 6000);
