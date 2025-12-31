let noCount = 0;
let currentScreen = "emergency";
let noTerminal = false; // when true, NO flow ends permanently

const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");
const catImg = document.getElementById("catImg");

const funny = document.getElementById("funny");
const real = document.getElementById("real");

function fadeIn(audio, duration = 800) {
  audio.volume = 0;
  audio.play();
  let step = 0.05;
  let i = setInterval(() => {
    if (audio.volume < 0.3) audio.volume += step;
    else clearInterval(i);
  }, duration / 6);
}

function fadeOut(audio, duration = 800) {
  let i = setInterval(() => {
    if (audio.volume > 0) audio.volume -= 0.05;
    else {
      audio.pause();
      audio.currentTime = 0;
      clearInterval(i);
    }
  }, duration / 6);
}

function showPopup(text, img) {
  popupText.innerText = text;
  catImg.src = img;
  popup.classList.remove("hidden");
}

function handleNo() {
  if (noTerminal) return; // once terminal, do nothing

  noCount++;

  if (noCount <= 1) {
    showPopup(`Ignored me ${noCount} time.`, "./assets/images/cat/annoyed.png");
  } else if (noCount <= 3) {
    showPopup(`Ignored me ${noCount} times. Impressive.`, "./assets/images/cat/annoyed2.png");
  } else if (noCount <= 5) {
    showPopup(`Okay. ${noCount} times.\nI’ll stop asking.`, "./assets/images/cat/tired.png");
  }

  // Terminal after 5 NOs: respect choice and stop all prompts
  if (noCount >= 5) {
    noTerminal = true;
    // permanently hide popup and disable buttons
    popup.classList.add("hidden");
    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");
    if (yesBtn) yesBtn.disabled = true;
    if (noBtn) noBtn.disabled = true;
    // Replace emergency screen content with calm message
    const em = document.getElementById("emergency");
    if (em) {
      em.innerHTML = `<h1>Okay.</h1><p>I’ll stop asking.\nIf you ever feel curious, this will still be here.</p>`;
      em.classList.add("active");
    }
  }
}

function handleYes() {
  if (noTerminal) return; // if terminal NO, do not start surprise
  popup.classList.add("hidden");
  switchScreen("surprise");
}

function switchScreen(id) {
  document.getElementById(currentScreen).classList.remove("active");
  document.getElementById(id).classList.add("active");
  currentScreen = id;
}

function next(id) {
  switchScreen(id);
}

function playFunny() {
  // play funny immediately (no fade), then fade out and transition to real
  try { funny.pause(); funny.currentTime = 0; } catch (e) {}
  funny.volume = 0.25;
  funny.play().catch(() => {});

  // show laugh image immediately and transition text shortly after
  switchScreen("oops");
  const laugh = document.getElementById('laughImg');
  const oopsText = document.getElementById('oopsText');
  if (laugh) laugh.style.display = 'block';
  if (oopsText) oopsText.classList.remove('visible');

  // after a short delay, hide laugh and show the oops text with transition
  setTimeout(() => {
    if (laugh) laugh.style.display = 'none';
    if (oopsText) oopsText.classList.add('visible');
  }, 1200);

  // original flow: after the funny audio has played for ~2500ms, fade it out and continue
  setTimeout(() => {
    fadeOut(funny);
    // after fade, bring in the real audio and go to gift
    setTimeout(() => {
      fadeIn(real);
      switchScreen("gift");
    }, 1200);
  }, 2500);
}

function goToStars() {
  fadeOut(real);
  window.location.href = "stars.html";
}
