function checkPassword() {
  const input = document.getElementById("password").value.trim();
  const error = document.getElementById("error");

  if (input === "19/12/2021") {
    document.getElementById("lockScreen").classList.add("hidden");
    document.getElementById("gameScreen").classList.remove("hidden");

    setTimeout(() => {
      startGame();
    }, 100);
  } else {
    error.innerText = "💋 Bir daha düşün...";
  }
}
const slides = [
  "💚 Bu bizim 4. yılımız",
  "🍀 4 senin uğurlu sayın",
  "✨ Umarım bizim için de çok uğurlu geçer",
  "🎧 En sevdiğimiz şarkı: Kalben – Sadece",
  "🎬 İlk buluşmamızda Spiderman izlemiştik",
  "💋 Ve birbirimizi ilk kez öptük"
];

let slideIndex = 0;

function startWrapped() {
  document.getElementById("gameScreen").classList.add("hidden");
  document.getElementById("wrappedScreen").classList.remove("hidden");
  document.getElementById("wrappedText").innerText = slides[0];
}

function nextSlide() {
  slideIndex++;

  if (slideIndex < slides.length) {
    document.getElementById("wrappedText").innerText = slides[slideIndex];
  } else {
    document.getElementById("wrappedScreen").classList.add("hidden");
    document.getElementById("finalScreen").classList.remove("hidden");
    startConfetti();
  }
function startConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = [
    "#00ff9c", // yeşil
    "#ff4d6d", // pembe
    "#ffd166", // sarı
    "#4dabf7", // mavi
    "#c77dff"  // mor
  ];

  let confettis = [];

  for (let i = 0; i < 180; i++) {
    confettis.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 150,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 5
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confettis.forEach(c => {
      ctx.beginPath();
      ctx.fillStyle = c.color;
      ctx.ellipse(c.x, c.y, c.r, c.r * 0.6, c.tilt, 0, Math.PI * 2);
      ctx.fill();
    });

    update();
  }

  function update() {
    confettis.forEach(c => {
      c.y += Math.cos(c.d) + 2;
      c.x += Math.sin(c.d);
      c.tilt += 0.05;

      if (c.y > canvas.height) {
        c.y = -10;
        c.x = Math.random() * canvas.width;
      }
    });
  }

  setInterval(draw, 30);
}


  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettis.forEach(c => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = c.color;
      ctx.fill();
    });
    update();
  }

  function update() {
    confettis.forEach(c => {
      c.y += Math.cos(c.d) + 1;
      if (c.y > canvas.height) {
        c.y = -10;
        c.x = Math.random() * canvas.width;
      }
    });
  }

  setInterval(draw, 30);
}
const finalMessage =
  "Seni bir yıl daha kalbimin en derinlerinde sakladım,\n" +
  "bin yıl daha orada tutarım.";

let charIndex = 0;

function startTypewriter() {
  const el = document.getElementById("typeText");
  el.innerText = "";
  charIndex = 0;

  const interval = setInterval(() => {
    el.innerText += finalMessage[charIndex];
    charIndex++;

    if (charIndex >= finalMessage.length) {
      clearInterval(interval);
    }
  }, 60);
}


