window.addEventListener("DOMContentLoaded", () => {
  const heartContainer = document.getElementById("heartContainer");
  const popup = document.getElementById("popup");
  const adsContainer = document.querySelector(".ads");
  const danmaku = document.getElementById("danmaku");
  const videoAd = document.getElementById("videoAd");

  /* ================= SNOW ================= */
  /* ================= SNOW WITH PILE ================= */

const snowContainer = document.getElementById("snowContainer");
const snowGround = document.getElementById("snowGround");

let snowHeight = Number(localStorage.getItem("snowHeight")) || 0;
snowGround.style.height = snowHeight + "px";

function spawnSnow() {
  if (!snowContainer) return;

  const snow = document.createElement("div");
  snow.textContent = "❄";
  snow.className = "snowflake";

  snow.style.left = Math.random() * window.innerWidth + "px";
  snow.style.fontSize = 10 + Math.random() * 20 + "px";
  snow.style.animationDuration = 3 + Math.random() * 5 + "s";

  snowContainer.appendChild(snow);

  // when snow "lands"
  setTimeout(() => {
    snow.remove();

    if (snowHeight < 200) {
      snowHeight += 0.5;                 // ← piling amount
      snowGround.style.height = snowHeight + "px";
      localStorage.setItem("snowHeight", snowHeight);
    }
  }, 8000);
}

setInterval(spawnSnow, 200);
window.cleanSnow = function () {
  snowHeight = 0;
  snowGround.style.height = "0px";
  localStorage.removeItem("snowHeight");

  // also remove falling flakes currently on screen
  snowContainer.innerHTML = "";
};
  /* ================= HEARTS ================= */
  function spawnHeart(x = Math.random() * window.innerWidth) {
    if (!heartContainer) return;

    const heart = document.createElement("div");
    heart.textContent = "💖";
    heart.className = "heart";

    heart.style.left = x + "px";
    heart.style.animationDuration = 3 + Math.random() * 3 + "s";

    heartContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }

  setInterval(spawnHeart, 300);

  window.addEventListener("mousemove", (e) => {
    spawnHeart(e.clientX);
  });

  /* ================= FAKE ADS ================= */
  function createAd(
    x = Math.random() * (window.innerWidth - 180),
    y = Math.random() * (window.innerHeight - 150)
  ) {
    if (!adsContainer) return;

    const ad = document.createElement("div");
    ad.className = "ad";
    ad.style.left = x + "px";
    ad.style.top = y + "px";

    const images = ["ad1.jpg", "ad2.jpg", "ad3.jpg", "happy.jpg"];
    const randomImg = images[Math.floor(Math.random() * images.length)];

    ad.innerHTML = `
      <img src="${randomImg}" class="ad-img">
      <div style="color:red;">YOU WON FREE STUFF!!!</div>
      <span class="fake-close">✖</span>
    `;

    ad.querySelector(".fake-close").onclick = (e) => {
      e.stopPropagation();
      for (let i = 0; i < 3; i++) createAd();
      ad.remove();
    };

    ad.onclick = () => {
      window.location.href = "prank.html";
    };

    adsContainer.appendChild(ad);
  }

  for (let i = 0; i < 3; i++) createAd();

  /* ================= DANMAKU ================= */
  const texts = [
    "哈哈哈哈哈哈",
    "前方高能预警！！！",
    "谁还没睡？？",
    "别点广告！！",
    "你被选中了",
    "快跑！！！",
    "正在注视你",
    "已经停不下来了",
    "你是狗吗！"
  ];

  function spawnDanmaku(text) {
    if (!danmaku) return;

    const msg = document.createElement("div");
    msg.className = "bullet";
    msg.textContent = text;

    msg.style.top = Math.random() * window.innerHeight + "px";
    msg.style.animationDuration = 4 + Math.random() * 6 + "s";

    const colors = ["white", "cyan", "yellow", "pink", "lime"];
    msg.style.color = colors[Math.floor(Math.random() * colors.length)];
    msg.style.fontSize = 16 + Math.random() * 20 + "px";

    danmaku.appendChild(msg);
    setTimeout(() => msg.remove(), 10000);
  }

  setInterval(() => {
    const t = texts[Math.floor(Math.random() * texts.length)];
    spawnDanmaku(t);
  }, 600);

  /* ================= BOSS DANMAKU ================= */
  function spawnBossDanmaku() {
    if (!danmaku) return;

    const msg = document.createElement("div");
    msg.className = "bullet";
    msg.textContent = "⚠ 你已经停留太久了 ⚠";

    msg.style.top = Math.random() * window.innerHeight + "px";
    msg.style.fontSize = "60px";
    msg.style.color = "red";
    msg.style.animationDuration = "6s";
    msg.style.fontWeight = "bold";

    danmaku.appendChild(msg);
    setTimeout(() => msg.remove(), 8000);
  }

  setInterval(spawnBossDanmaku, 7000);

  /* ================= VIDEO AD ================= */
  function showVideoAd() {
    if (videoAd) videoAd.style.display = "flex";
  }

  window.closeVideo = function () {
    if (videoAd) videoAd.style.display = "none";
  };

  setTimeout(showVideoAd, 10000);
});

/* ================= MOUSE RAINBOW TRAIL ================= */
window.addEventListener("mousemove", (e) => {
  const trail = document.createElement("div");
  trail.className = "trail";

  const emojis = ["✨", "🌈", "💖", "⭐"];
  trail.textContent = emojis[Math.floor(Math.random() * emojis.length)];

  trail.style.left = e.clientX + "px";
  trail.style.top = e.clientY + "px";

  document.body.appendChild(trail);
  setTimeout(() => trail.remove(), 800);
});

// ===== POPUP =====
window.showPopup = function () {
  const popup = document.getElementById("popup");

  if (!popup) return; // safety check

  // show popup
  popup.style.display = "block";

  // hide after 2 seconds
  setTimeout(() => {
    popup.style.display = "none";
  }, 2000);

  // optional: crazy background effect
  document.body.style.background =
    "repeating-linear-gradient(90deg, red, blue 10px, yellow 20px)";
};

document.addEventListener("click", () => {
  const music = document.getElementById("bgMusic");
  music.play();
}, { once: true });