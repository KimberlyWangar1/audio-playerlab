const audio = document.getElementById('myAudio');
const playBtn = document.getElementById('playBtn');

function fmt(s) {
  if (isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, '0');
  return m + ':' + sec;
}

// --- play / pause  functions---
function togglePlay() {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = 'Pause';
  } else {
    audio.pause();
    playBtn.textContent = 'Play';
  }
}

// --- skip forward or backward ---
function skip(seconds) {
  audio.currentTime = Math.max(0,
    Math.min(audio.duration, audio.currentTime + seconds));
}

// --- volume slider ---
function setVolume(val) {
  audio.volume = val;
  document.getElementById('volDisplay').textContent =
    Math.round(val * 100) + '%';
}

// --- mute / unmute ---
function toggleMute() {
  audio.muted = !audio.muted;
  document.getElementById('muteBtn').textContent =
    audio.muted ? 'Unmute' : 'Mute';
}

// --- loop ---
function toggleLoop() {
  audio.loop = !audio.loop;
  document.getElementById('loopBtn').textContent =
    'Loop: ' + (audio.loop ? 'On' : 'Off');
}

// --- playback speed ---
function setSpeed(val) {
  audio.playbackRate = parseFloat(val);
}

audio.addEventListener('timeupdate', () => {
  document.getElementById('currentTime').textContent =
    fmt(audio.currentTime);
  document.getElementById('seekBar').value = audio.currentTime;
});

audio.addEventListener('loadedmetadata', () => {
  document.getElementById('seekBar').max = audio.duration;
  document.getElementById('duration').textContent =
    fmt(audio.duration);
});

document.getElementById('seekBar').addEventListener('input', function () {
  audio.currentTime = this.value;
});

audio.addEventListener('ended', () => {
  playBtn.textContent = 'Play';
});

document.addEventListener('keydown', (e) => {
  const tag = document.activeElement.tagName;
  if (tag === 'INPUT' || tag === 'SELECT') return;

  if (e.code === 'Space')      { e.preventDefault(); togglePlay(); }
  if (e.code === 'ArrowRight') { e.preventDefault(); skip(10); }
  if (e.code === 'ArrowLeft')  { e.preventDefault(); skip(-10); }
  if (e.code === 'ArrowUp')    { e.preventDefault(); changeVolume(0.1); }
  if (e.code === 'ArrowDown')  { e.preventDefault(); changeVolume(-0.1); }
  if (e.code === 'KeyM')       toggleMute();
});

function changeVolume(delta) {
  const slider = document.getElementById('volSlider');
  const newVol = Math.max(0, Math.min(1, audio.volume + delta));
  audio.volume = newVol;
  slider.value = newVol;
  document.getElementById('volDisplay').textContent =
    Math.round(newVol * 100) + '%';
}
