let clickedStars = new Set();
let currentAudio = null;

const starsContainer = document.getElementById("stars");
// list of images available in assets/images (collected earlier)
const galleryImages = [
  "./assets/images/WhatsApp Image 2025-12-30 at 10.52.36 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.52.38 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.53.57 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.03 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.16 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.21 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.27 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.28 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.29 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.30 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.31 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.34 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.36 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.38 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.39 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.40 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.41 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.43 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.46 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.48 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.49 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.50 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.51 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.53 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.54 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.56 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.57 PM.jpeg",
  "./assets/images/WhatsApp Image 2025-12-30 at 10.54.59 PM.jpeg"
];

// create a mapping of 30 star images; if fewer than 30 images available, repeat them
const starImages = new Array(30).fill(null).map((_, idx) => galleryImages[idx % galleryImages.length]);

// main audio that should play loudly in the stars section
const realAudio = new Audio("./assets/audio/real.mp3");
realAudio.loop = true;
realAudio.preload = "auto";
realAudio.volume = 0;
realAudio.load();

// generate 30 stars with random positions and visual sizes
for (let i = 1; i <= 30; i++) {
  const star = document.createElement("button");
  star.className = "star";
  star.setAttribute("aria-label", `star-${i}`);
  star.dataset.index = i;
  star.innerText = "✦";
  // random position (avoid edges padding)
  const left = Math.random() * 86 + 4; // percent
  const top = Math.random() * 86 + 4; // percent
  // visual font size random, but ensure touchable hit area via min box
  const fontSize = Math.floor(Math.random() * 22) + 14; // 14–35px
  const box = Math.max(44, Math.round(fontSize * 2));

  star.style.position = "absolute";
  star.style.left = left + "%";
  star.style.top = top + "%";
  star.style.fontSize = fontSize + "px";
  star.style.width = box + "px";
  star.style.height = box + "px";
  star.style.lineHeight = box + "px";
  star.style.borderRadius = Math.round(box / 2) + "px";
  star.style.padding = "0";
  star.style.display = "flex";
  star.style.alignItems = "center";
  star.style.justifyContent = "center";

  // apply twinkle animation with random duration/delay so stars glitter independently
  star.classList.add("twinkle");
  const dur = (Math.random() * 2.4 + 1.6).toFixed(2); // 1.6s - 4.0s
  const delay = (Math.random() * 2.5).toFixed(2);
  star.style.animationDuration = dur + "s";
  star.style.animationDelay = delay + "s";
  star.style.animationTimingFunction = "ease-in-out";

  // ensure large enough hit area on small screens (CSS min-width/min-height still applies)
  star.style.touchAction = "manipulation";

  star.onclick = () => openStar(i, star);
  starsContainer.appendChild(star);
}

function fadePlay(audio, targetVolume = 0.25, step = 0.05, interval = 80) {
  if (currentAudio && currentAudio !== audio) fadeStop(currentAudio);
  currentAudio = audio;
  audio.volume = 0;
  audio.play().catch(() => {});

  let id = setInterval(() => {
    if (audio.volume < targetVolume) audio.volume = Math.min(targetVolume, audio.volume + step);
    else clearInterval(id);
  }, interval);
}

function fadeStop(audio) {
  // never fully stop the background realAudio; keep it looping
  if (audio === realAudio) {
    let id = setInterval(() => {
      if (audio.volume > 0.05) audio.volume = Math.max(0.05, audio.volume - 0.05);
      else clearInterval(id);
    }, 80);
    return;
  }

  let id = setInterval(() => {
    if (audio.volume > 0.02) audio.volume = Math.max(0, audio.volume - 0.05);
    else {
      audio.pause();
      audio.currentTime = 0;
      clearInterval(id);
    }
  }, 80);
}

function openStar(i, el) {
  // only count first time per star
  if (!clickedStars.has(i)) {
    clickedStars.add(i);
  }

  // play the main "real.mp3" at high volume (user-requested)
  // use quick fade to reach loud volume
  fadePlay(realAudio, 1.0, 0.1, 40);

  // show the photo assigned to this star
  const photoSrc = starImages[(i - 1) % starImages.length];
  const viewer = document.getElementById("photo");
  if (viewer) {
    try { viewer.src = encodeURI(photoSrc); } catch (e) { viewer.src = photoSrc; }
    document.getElementById("photoPopup").classList.remove("hidden");
  }

  if (clickedStars.size >= 6) {
    document.getElementById("letter").classList.remove("hidden");
  }
}

function closePhoto() {
  document.getElementById("photoPopup").classList.add("hidden");
}

function openLetter() {
  document.getElementById("letterModal").classList.remove("hidden");
}

function closeLetter() {
  document.getElementById("letterModal").classList.add("hidden");
}

// Called when user clicks Enter on the intro splash
function enterGallery() {
  const splash = document.getElementById("introSplash");
  if (!splash) return;
  // animate splash fade
  splash.classList.add("hidden");
  // reveal stars with a smooth transition
  const stars = document.getElementById("stars");
  if (stars) {
    // allow CSS transition to handle the reveal
    stars.classList.add("revealed");
  }
  // remove splash from DOM after animation to avoid blocking interactions
  setTimeout(() => {
    if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
  }, 700);
}

// Toggle mute/unmute for the background audio and persist preference
function toggleAudio() {
  const btn = document.getElementById('audioToggle');
  if (!btn) return;
  realAudio.muted = !realAudio.muted;
  btn.innerText = realAudio.muted ? '🔇' : '🔊';
  btn.setAttribute('aria-pressed', realAudio.muted ? 'true' : 'false');
  try { localStorage.setItem('realAudioMuted', realAudio.muted ? '1' : '0'); } catch (e) {}
}

// Initialize audio toggle state (runs on load since script is deferred)
(function initAudioToggle() {
  const btn = document.getElementById('audioToggle');
  if (!btn) return;
  const muted = (function(){ try { return localStorage.getItem('realAudioMuted') === '1'; } catch(e){ return false; } })();
  realAudio.muted = !!muted;
  btn.innerText = realAudio.muted ? '🔇' : '🔊';
  btn.setAttribute('aria-pressed', realAudio.muted ? 'true' : 'false');
  btn.addEventListener('click', toggleAudio);
})();
