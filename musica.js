// One audio element keeps the same position while visitors browse the paintings.
(() => {
  'use strict';
  const music = document.getElementById('musica');
  const controls = document.querySelectorAll('button.ascolta');
  let state = 'idle';
  let attempt = 0;
  const volume = 0.62;
  // Some devices allow volume changes only from their hardware controls.
  function setVolume(value) {
    try { music.volume = value; } catch { return false; }
    return Math.abs(music.volume - value) < .01;
  }
  function fadeIn(id) {
    const start = performance.now();
    function tick() {
      if (id !== attempt || music.paused) return;
      const progress = Math.min(1, (performance.now() - start) / 850);
      if (setVolume(.04 + (volume - .04) * progress) && progress < 1) {
        setTimeout(tick, 25);
      }
    }
    tick();
  }
  const labels = {
    idle: ['Ascolta', 'Ascolta Velature, sottofondo di archi'],
    waiting: ['Caricamento…', 'Interrompi il caricamento della musica'],
    playing: ['Pausa', 'Metti in pausa Velature'],
    paused: ['Riprendi', 'Riprendi Velature'],
    error: ['Riprova', 'Audio non disponibile. Riprova ad ascoltare Velature']
  };
  function show(next) {
    state = next;
    const [label, description] = labels[next];
    for (const button of controls) {
      button.dataset.state = next;
      button.setAttribute('aria-pressed', String(next === 'playing'));
      button.setAttribute('aria-label', description);
      button.title = description;
      button.querySelector('.testo-musica').textContent = label;
    }
  }
  function pause() {
    ++attempt;
    music.pause();
    show(music.currentTime > 0 ? 'paused' : 'idle');
  }
  async function toggle() {
    if (state === 'playing' || state === 'waiting') {
      pause();
      return;
    }
    const id = ++attempt;
    try {
      if (music.error) music.load();
      show('waiting');
      setVolume(.04);
      await music.play();
      if (id === attempt && !music.paused) {
        show('playing');
        fadeIn(id);
      }
    } catch (error) {
      if (id === attempt) show(error.name === 'AbortError' ? 'paused' : 'error');
    }
  }
  music.addEventListener('playing', () => { if (!music.paused) show('playing'); });
  music.addEventListener('pause', () => {
    if (music.paused && state !== 'error') {
      setVolume(volume);
      show(music.currentTime > 0 ? 'paused' : 'idle');
    }
  });
  music.addEventListener('error', () => show('error'));
  window.addEventListener('pagehide', pause);
  show('idle');
  for (const button of controls) {
    button.addEventListener('click', toggle);
    button.hidden = false;
  }
})();
