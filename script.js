/*
  =====================
  EASY CUSTOMIZATION ✨
  =====================
*/
const CONFIG = {
  personName: "Deepa...",
  mainQuestionText: "Do you love me?",
  fakeScreens: [
    {
      title: "Quick check… are you ready?",
      subtitle: "This is a very serious scientific survey.",
      reactionPool: ["🧪", "🌸", "🥺", "✨"],
      mascotUrl: "https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif",
    },
    {
      title: "Promise you won’t laugh?",
      subtitle: "Because I might explode into glitter.",
      reactionPool: ["😳", "💞", "🫶", "🌷"],
      mascotUrl: "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif",
    },
    {
      title: "One more tiny question…",
      subtitle: "If you say NO, the button may panic.",
      reactionPool: ["🙈", "💗", "🐣", "🍰"],
      mascotUrl: "https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif",
    },
  ],
  mainScreen: {
    title: "Okay… main question time 💖",
    subtitle: "Be gentle with my heart.",
    reactionPool: ["🥺", "💞", "🌸", "✨", "🫶"],
    mascotUrl: "https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif",
  },
  surprise: {
    titlePrefix: "Happy New Year, ",
    subtitle: "I saved something soft for you…",
    typingText:
      "This year might have been messy, noisy, or a little heavy…\n\nBut you? You were a bright, gentle thing in it.\n\nIn 2026, I hope you feel loved in ordinary moments,\nprotected in hard ones, and proud of yourself more often.\n\nAnd yes… this is a prank.\nBut also… I mean it.",
    galleryImages: [
      "https://images.unsplash.com/photo-1513151233558-d860c5398176",
      "https://images.unsplash.com/photo-1520975693411-95f33d1d1c06",
      "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff",
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef",
    ],
  },
  audio: {
    bgmUrl: "music.mp3",   // ← your file name
    bgmVolume: 0.25,       // adjust volume here
    yesClickSfxUrl: "click.mp3" // optional
  },

  shareMessage:
    "I just got a super cute New Year surprise 🥺✨",
};

/*
  =====================
  APP LOGIC
  =====================
*/
const $ = (s) => document.querySelector(s);

const screenEl = $("#screen");
const surpriseEl = $("#surprise");
const finalEl = $("#final");

const titleEl = $("#title");
const subtitleEl = $("#subtitle");
const reactionEl = $("#reaction");
const mascotImg = $("#mascotImg");

const yesBtn = $("#yesBtn");
const noBtn = $("#noBtn");

const confettiCanvas = $("#confetti");
const confettiCtx = confettiCanvas.getContext("2d");

const bgmEl = $("#bgm");
const audioToggle = $("#audioToggle");
const audioLabel = $("#audioLabel");

const toGarden = $("#toGarden");
const toFinal = $("#toFinal");
const replay = $("#replay");

const nameSlot = $("#nameSlot");
const typingText = $("#typingText");
const galleryImg = $("#galleryImg");
const prevImg = $("#prevImg");
const nextImg = $("#nextImg");
const galleryDots = $("#galleryDots");
const heartsEl = $("#hearts");

let currentStep = 0;
let noAttempts = 0;
let musicPlaying = false;
let galleryIndex = 0;

/* Utility */
const rand = (a) => a[Math.floor(Math.random() * a.length)];

/* Screen control */
function showScreen(el) {
  [screenEl, surpriseEl, finalEl].forEach((s) =>
    s.classList.add("hidden")
  );
  el.classList.remove("hidden");
}

/* Audio */
const yesSfx = new Audio(CONFIG.audio.yesClickSfxUrl);
yesSfx.volume = 0.6;

bgmEl.src = CONFIG.audio.bgmUrl;
bgmEl.loop = true;
bgmEl.volume = CONFIG.audio.bgmVolume;

audioToggle.addEventListener("click", async () => {
  if (!musicPlaying) {
    await bgmEl.play();
    musicPlaying = true;
    audioLabel.textContent = "Pause";
  } else {
    bgmEl.pause();
    musicPlaying = false;
    audioLabel.textContent = "Play";
  }
});

/* NO button prank */
function moveNo() {
  noAttempts++;
  noBtn.style.position = "absolute";
  noBtn.style.left = Math.random() * 70 + "%";
  noBtn.style.top = Math.random() * 40 + "%";
  yesBtn.style.transform = `scale(${1 + noAttempts * 0.08})`;
  reactionEl.textContent = rand(["🙈", "😏", "🥷", "💨"]);
}

noBtn.addEventListener("mouseenter", moveNo);
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNo();
});

/* Flow */
function setStep(i) {
  currentStep = i;
  const data =
    i < CONFIG.fakeScreens.length
      ? CONFIG.fakeScreens[i]
      : CONFIG.mainScreen;

  titleEl.textContent = data.title;
  subtitleEl.textContent = data.subtitle;
  reactionEl.textContent = rand(data.reactionPool);
  mascotImg.src = data.mascotUrl;
}

setStep(0);

yesBtn.addEventListener("click", () => {
  if (currentStep < CONFIG.fakeScreens.length) {
    setStep(currentStep + 1);
    return;
  }

  yesSfx.play();
  showSurprise();
});

function showSurprise() {
  showScreen(surpriseEl);
  nameSlot.textContent = CONFIG.personName;
  startTyping(CONFIG.surprise.typingText);
  showImage(0);
}

/* Typing */
function startTyping(text) {
  typingText.textContent = "";
  let i = 0;
  const t = setInterval(() => {
    typingText.textContent += text[i++];
    if (i >= text.length) clearInterval(t);
  }, 18);
}

/* Gallery */
function showImage(i) {
  const imgs = CONFIG.surprise.galleryImages;
  galleryIndex = (i + imgs.length) % imgs.length;
  galleryImg.src = imgs[galleryIndex];
  galleryDots.innerHTML = imgs
    .map((_, d) => `<span class="${d === galleryIndex ? "on" : ""}"></span>`)
    .join("");
}

prevImg.onclick = () => showImage(galleryIndex - 1);
nextImg.onclick = () => showImage(galleryIndex + 1);

/* Final */
toFinal.onclick = () => showScreen(finalEl);
replay.onclick = () => {
  noAttempts = 0;
  yesBtn.style.transform = "";
  showScreen(screenEl);
  setStep(0);
};

/* 🌙 GARDEN REDIRECT (FINAL, CLEAN) */
toGarden.addEventListener("click", () => {
  window.location.href = "garden.html";
});
