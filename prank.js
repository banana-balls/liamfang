let time = 10;
const countdown = document.getElementById("countdown");

/* countdown timer */
const timer = setInterval(() => {
  time--;
  countdown.textContent = time;

  if (time <= 0) {
    clearInterval(timer);

    document.body.innerHTML = `
      <div class="final">
        💀 TOO LATE 💀<br>
        ALL YOUR FILES ARE GONE<br><br>
        这是网络女神对你的惩罚！！！<br><br>
        <button onclick="goBack()">只能灰头土脸地回去了</button>
      </div>
    `;
  }
}, 1000);

/* fake fix button */
function escapeAttempt() {
  alert("网络女神不会原谅你的！❌");
}

/* real escape back to index */
function goBack() {
  window.location.href = "index.html";
}
