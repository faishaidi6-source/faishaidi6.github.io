// Music player, mobile menu and section observer
const audio = document.getElementById('audio');
const player = document.querySelector('.player');
const playButton = document.getElementById('playButton');
const muteButton = document.getElementById('muteButton');
const timeLabel = document.getElementById('timeLabel');
const waveform = document.getElementById('waveform');

// Decorative waveform bars
for (let i = 0; i < 34; i++) {
  const bar = document.createElement('i');
  bar.style.setProperty('--h', `${5 + Math.abs(Math.sin(i * 1.7)) * 22}px`);
  bar.style.setProperty('--d', `${(i % 8) * -0.11}s`);
  waveform.appendChild(bar);
}

playButton.addEventListener('click', async () => {
  if (audio.paused) {
    try {
      await audio.play();
      player.classList.add('playing');
      playButton.textContent = 'Ⅱ';
      playButton.setAttribute('aria-label', 'Pause music');
    } catch (error) {
      alert('Could not play assets/Always.mp3. Check that the file is there.');
    }
  } else {
    audio.pause();
    player.classList.remove('playing');
    playButton.textContent = '▶';
    playButton.setAttribute('aria-label', 'Play music');
  }
});

audio.addEventListener('timeupdate', () => {
  const minutes = Math.floor(audio.currentTime / 60).toString().padStart(2, '0');
  const seconds = Math.floor(audio.currentTime % 60).toString().padStart(2, '0');
  timeLabel.textContent = `${minutes}:${seconds}`;
});
audio.addEventListener('ended', () => {
  player.classList.remove('playing');
  playButton.textContent = '▶';
});
muteButton.addEventListener('click', () => {
  audio.muted = !audio.muted;
  muteButton.textContent = audio.muted ? 'MUTED' : 'VOL';
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.topbar nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

// Reveal sections gently as they enter the viewport
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.section').forEach(section => observer.observe(section));