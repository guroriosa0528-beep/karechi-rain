 const rainBtn = document.getElementById("btnRain");
const rainLayer = document.getElementById("rainLayer");

// 降ってくる画像（変更後のURL）
const BF_IMG = "https://i.ibb.co/Mx9NTTDJ/IMG-3427.jpg";

let raining = false;

rainBtn.addEventListener("click", () => {
  if (raining) return;
  raining = true;

  const start = performance.now();
  const DURATION = 5000;     // 5秒
  const spawnInterval = 120; // 生成間隔
  const maxDrops = 40;       // 重くしない

  let spawned = 0;

  const timer = setInterval(() => {
    if (spawned >= maxDrops) return;
    spawnDrop();
    spawned++;
  }, spawnInterval);

  function spawnDrop(){
    const img = document.createElement("img");
    img.src = BF_IMG;
    img.alt = "";
    img.className = "rain__drop";

    // 縮小中心（画質劣化を避ける：無駄に拡大しない）
    const size = rand(56, 96);       // px
    const left = rand(0, 100);       // vw
    const dur  = rand(2200, 4200);   // ms

    img.style.width = `${size}px`;
    img.style.left = `${left}vw`;
    img.style.animationDuration = `${dur}ms`;

    rainLayer.appendChild(img);
    setTimeout(() => img.remove(), dur + 200);
  }

  const raf = (t) => {
    if (t - start >= DURATION) {
      clearInterval(timer);
      setTimeout(() => { raining = false; }, 600);
      return;
    }
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
});

function rand(min, max){
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
