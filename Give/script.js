const openingScreen = document.getElementById('openingScreen');
const mainContent = document.getElementById('mainContent');
const gfNameInput = document.getElementById('gfName');
const startButton = document.getElementById('startButton');
const displayName = document.getElementById('displayName');
const messageContainer = document.getElementById('messageContainer');
const nextPageButton = document.getElementById('nextPageButton');
const loveEffect = document.querySelector('.love-effect');

const messages = [
    "Merry Christmass🎄❤️ dek ayu sayangg.",
    "Terima kasih sudah menemani mas sampai akhir tahun ini.",
    "Tetap disampingnya mass yaa sayaangg, kalo bbyyy sampe pergi mass sedih bangettt😔.",
    "Terima kasihh jugaakk karena bbyyy udah memberikan banyak perubahan dikehidupannya mas.",
    "Kalo suatu saatt bbyyy bosen atau apa bilang yaahh.",
    "Kita perbaiki bareng-bareng, endak pergi atau cari yang lain.",
    "Mas harap tahun depan nanti kita tetep bersama dalam suka atau duka.",
    "Kita Tetap menjadi pasangan yang saling support satu sama lain, tetap saling menyayangi jugakk.",
    "Terima kasihh sayaangg udahh hadirr dan memberikan warnaa baruu pada kehidupannya mass.",
    "I LOVE YOUUUUU SAYAANGKUUUUUU 💓💓💓"
    
];

let currentMessageIndex = 0;

function showMessageWithTypingAnimation (){
    if (currentMessageIndex < messages.length){
        const text = messages[currentMessageIndex];
        const messageElement = document.createElement('p');
        messageElement.classList.add('message');
        messageContainer.appendChild(messageElement);

        let charIndex = 0;
        const typingInterval = setInterval(() => {
            if (charIndex < text.length){
                messageElement.textContent += text.charAt(charIndex);
                charIndex++;
            }else{
                clearInterval(typingInterval);
                currentMessageIndex++;
                if(currentMessageIndex < messages.length){
                    setTimeout(showMessageWithTypingAnimation, 1000);
                }
            }
        }, 100);
    }
}

function createLoveEffect() {
    const emojis = ["💓", "❤️", "😘", "💖", "💝", "💗", "💞", "😍"];
    loveEffect.innerHTML = "";
    for (let i = 0; i < 50 ; i++){
        const span = document.createElement('span');
        span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        span.style.left = Math.random() * 100 + '%';
        span.style.animationDuration = (Math.random() * 3 + 2) + 's';
        span.style.animationDelay = (Math.random() * 1.5) + 's';
        loveEffect.appendChild(span);
    }
}

function createLoveBurst() {
  const burst = document.createElement('div');
  burst.className = 'burst';
  mainContent.appendChild(burst);

  const emojis = ["🎄", "✨", "💞", "❤️", "🎁", "😍"];

  for (let i = 0; i < 24; i++) {
    const s = document.createElement('span');
    s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.animationDelay = (Math.random() * 0.4) + 's';
    burst.appendChild(s);
  }

  setTimeout(() => burst.remove(), 1400);
}


function shakeButton() {
    startButton.classList.add('shake');
    setTimeout(() => {
        startButton.classList.remove('shake');
    }, 500);
}

startButton.addEventListener('click', () => {
  const name = gfNameInput.value.trim();
  if (!name) {
    shakeButton();
    alert("Enter Your Name!");
    return;
  }

  displayName.textContent = name;
  openingScreen.style.display = 'none';
  mainContent.style.display = 'block';

  currentMessageIndex = 0;
  messageContainer.innerHTML = '';
  showMessageWithTypingAnimation();
});

nextPageButton.addEventListener('click', () => {
  createLoveBurst();
  const heart = document.getElementById('heart');
  heart.classList.add('heart-boost');
  setTimeout(() => heart.classList.remove('heart-boost'), 600);
});

createLoveEffect();

// ===== Surprise Flower Animation (Canvas) =====
(() => {
  const overlay = document.getElementById("flowerOverlay");
  const canvas = document.getElementById("flowerCanvas");
  const ctx = canvas.getContext("2d");

  const btnSurprise = document.getElementById("nextPageButton");
  const btnClose = document.getElementById("closeFlower");

  let W = 0, H = 0, DPR = 1;
  let raf = 0;
  let running = false;

  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp01 = (t) => Math.max(0, Math.min(1, t));
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  function resize() {
    DPR = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    W = Math.floor(window.innerWidth);
    H = Math.floor(window.innerHeight);

    canvas.width = Math.floor(W * DPR);
    canvas.height = Math.floor(H * DPR);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  // ===== Hearts particle =====
  class Heart {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.vx = rand(-0.25, 0.25);
      this.vy = rand(-1.2, -0.6);
      this.life = rand(90, 160);
      this.age = 0;
      this.size = rand(6, 12);
      this.rot = rand(-0.4, 0.4);
      this.spin = rand(-0.02, 0.02);
      this.alpha = 1;
      this.hue = rand(330, 360);
    }
    step() {
      this.age++;
      this.x += this.vx;
      this.y += this.vy;
      this.vy -= 0.003;
      this.rot += this.spin;
      const t = this.age / this.life;
      this.alpha = 1 - t;
      return this.age < this.life;
    }
    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rot);
      ctx.globalAlpha = this.alpha * 0.9;

      const s = this.size;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(s*0.55, -s*0.25, s*1.2, s*0.35, 0, s*1.1);
      ctx.bezierCurveTo(-s*1.2, s*0.35, -s*0.55, -s*0.25, 0, s*0.35);
      ctx.closePath();

      ctx.fillStyle = `hsla(${this.hue}, 90%, 65%, 1)`;
      ctx.fill();
      ctx.restore();
    }
  }

  class Flower {
    constructor(x, groundY) {
      this.x = x;
      this.groundY = groundY;

      this.stem = 0;
      this.stemTarget = rand(H * 0.22, H * 0.42);
      this.growSpeed = rand(1.2, 2.3);

      this.bloom = 0;
      this.bloomSpeed = rand(0.012, 0.02);

      this.sway = rand(0.6, 1.4);
      this.phase = rand(0, Math.PI * 2);

      this.leafAt = rand(0.45, 0.7);
      this.leafSize = rand(10, 18);

      this.petalCount = Math.floor(rand(5, 8));
      this.petalSize = rand(10, 16);

      this.hue = rand(55, 80);
      this.centerHue = rand(48, 58);
    }

    tipPos(time) {
      const swayX = Math.sin(time * 0.0018 * this.sway + this.phase) * 10;
      return { x: this.x + swayX, y: this.groundY - this.stem };
    }

    step(time, hearts) {
      if (this.stem < this.stemTarget) {
        this.stem = Math.min(this.stemTarget, this.stem + this.growSpeed);
      } else {
        this.bloom = clamp01(this.bloom + this.bloomSpeed);
        if (this.bloom > 0.35 && Math.random() < 0.07) {
          const tip = this.tipPos(time);
          hearts.push(new Heart(tip.x + rand(-6, 6), tip.y + rand(-6, 6)));
        }
      }
    }

    drawStem(ctx, time) {
      const tip = this.tipPos(time);

      ctx.save();
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(80, 180, 110, .95)";

      const midX = (this.x + tip.x) / 2 + Math.sin(time * 0.001 + this.phase) * 8;
      const midY = (this.groundY + tip.y) / 2;

      ctx.beginPath();
      ctx.moveTo(this.x, this.groundY);
      ctx.quadraticCurveTo(midX, midY, tip.x, tip.y);
      ctx.stroke();

      
      const leafT = this.leafAt;
      const leafX = this.x + (tip.x - this.x) * leafT;
      const leafY = this.groundY + (tip.y - this.groundY) * leafT;

      const a = Math.sin(time * 0.002 + this.phase) * 0.3;
      ctx.fillStyle = "rgba(60, 160, 95, .9)";
      ctx.beginPath();
      ctx.ellipse(leafX + 10, leafY, this.leafSize, this.leafSize * 0.55, a, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
      return tip;
    }

    drawBloom(ctx, tip) {
      const b = easeOutCubic(this.bloom);
      if (b <= 0) return;

      ctx.save();
      ctx.translate(tip.x, tip.y);

      
      ctx.globalAlpha = 0.25 * b;
      ctx.beginPath();
      ctx.arc(0, 0, 28, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 90%, 60%, 1)`;
      ctx.fill();

      
      ctx.globalAlpha = 0.95;
      for (let i = 0; i < this.petalCount; i++) {
        const ang = (i / this.petalCount) * Math.PI * 2;
        const r = 12 * b;
        const px = Math.cos(ang) * r;
        const py = Math.sin(ang) * r;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(ang);

        const ps = this.petalSize * (0.65 + 0.35 * b);
        ctx.beginPath();
        ctx.ellipse(0, 0, ps, ps * 0.6, 0, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.hue}, 95%, ${55 + 10*b}%, 1)`;
        ctx.fill();
        ctx.restore();
      }

    
      ctx.beginPath();
      ctx.arc(0, 0, 7 + 2 * b, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.centerHue}, 95%, 55%, 1)`;
      ctx.fill();

     
      ctx.globalAlpha = 0.7;
      for (let i = 0; i < 10; i++) {
        const a = Math.random() * Math.PI * 2;
        const rr = rand(0, 9) * b;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * rr, Math.sin(a) * rr, rand(0.8, 1.6), 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,.9)";
        ctx.fill();
      }

      ctx.restore();
    }

    draw(ctx, time) {
      const tip = this.drawStem(ctx, time);
      this.drawBloom(ctx, tip);
    }
  }

  let flowers = [];
  let hearts = [];

  function resetScene() {
    flowers = [];
    hearts = [];
    const groundY = H * 0.82;

    const count = Math.floor(rand(6, 10));
    for (let i = 0; i < count; i++) {
      const x = (W * 0.15) + (i / Math.max(1, count - 1)) * (W * 0.7) + rand(-25, 25);
      flowers.push(new Flower(x, groundY));
    }
  }

  function drawBackground(time) {
    ctx.save();

    
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(0, 0, W, H);

    
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = "rgba(0, 30, 20, 0.75)";
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.quadraticCurveTo(W*0.25, H*0.78, W*0.5, H*0.84);
    ctx.quadraticCurveTo(W*0.75, H*0.90, W, H*0.82);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

  
    ctx.globalAlpha = 0.25;
    for (let i = 0; i < 18; i++) {
      const x = (i * (W / 18)) + (Math.sin(time * 0.0006 + i) * 18);
      const y = H * 0.18 + (Math.cos(time * 0.0007 + i) * 10);
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, Math.PI*2);
      ctx.fillStyle = "rgba(200,255,220,.9)";
      ctx.fill();
    }

    ctx.restore();
  }

  function frame(time) {
    if (!running) return;

    ctx.clearRect(0, 0, W, H);
    drawBackground(time);

    for (const f of flowers) {
      f.step(time, hearts);
      f.draw(ctx, time);
    }

    hearts = hearts.filter(h => h.step());
    for (const h of hearts) h.draw(ctx);

    
    if (Math.random() < 0.05) {
      hearts.push(new Heart(rand(W*0.2, W*0.8), rand(H*0.35, H*0.7)));
    }

    raf = requestAnimationFrame(frame);
  }

  function start() {
    resize();
    resetScene();
    running = true;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
    raf = 0;
  }

  function openOverlay() {
    overlay.classList.add("show");
    overlay.setAttribute("aria-hidden", "false");
    start();
  }

  function closeOverlay() {
    overlay.classList.remove("show");
    overlay.setAttribute("aria-hidden", "true");
    stop();
  }

  window.addEventListener("resize", () => {
    if (!running) return;
    resize();
    resetScene();
  });

  btnSurprise?.addEventListener("click", openOverlay);
  btnClose?.addEventListener("click", closeOverlay);


  overlay?.addEventListener("click", (e) => {
    if (e.target === overlay) closeOverlay();
  });
})();
