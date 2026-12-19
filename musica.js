// The MP3 is mastered 10 dB lower, including on devices with hardware-only volume.
(() => {
  'use strict';
  const music = document.getElementById('musica');
  const controls = document.querySelectorAll('button.ascolta');
  const volume = 0.62;
  const gestures = ['click', 'touchend', 'keydown'];
  let attempt = 0;
  let started = false;
  let canRetryLoad = true;
  let resumeOnReturn = false;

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
  function updateControls() {
    const off = music.paused || !!music.error;
    const label = off ? 'Riattiva la musica' : 'Silenzia la musica';
    for (const button of controls) {
      button.dataset.state = off ? 'paused' : 'playing';
      button.setAttribute('aria-label', label);
      button.title = label;
      button.hidden = !started;
    }
  }

  // A blocked autoplay needs a real gesture. Stop listening after the first
  // successful start so browsing can never undo a visitor's choice of silence.
  function stopListening() {
    for (const type of gestures) document.removeEventListener(type, onGesture, true);
  }
  function onGesture(event) {
    if (event.type === 'keydown' && (event.repeat || event.ctrlKey || event.metaKey ||
        event.altKey || ['Shift', 'Escape', 'CapsLock'].includes(event.key))) return;
    start();
  }
  async function start() {
    stopListening();
    const id = ++attempt;
    if (music.error) music.load();
    setVolume(.04);
    try {
      await music.play();
      if (id !== attempt || music.paused) return;
      started = true;
      updateControls();
      fadeIn(id);
    } catch (error) {
      if (id !== attempt) return;
      const blocked = error.name === 'NotAllowedError';
      if (!started && (blocked || canRetryLoad)) {
        if (!blocked) canRetryLoad = false;
        for (const type of gestures) document.addEventListener(type, onGesture, true);
      }
      updateControls();
    }
  }
  function pause() {
    stopListening();
    ++attempt;
    music.pause();
    updateControls();
  }

  for (const button of controls) {
    button.addEventListener('click', () => {
      if (music.paused || music.error) start();
      else pause();
    });
  }
  music.addEventListener('pause', () => {
    if (music.paused) setVolume(volume);
    updateControls();
  });
  music.addEventListener('playing', updateControls);
  music.addEventListener('error', updateControls);
  window.addEventListener('pagehide', () => {
    resumeOnReturn = !started || !music.paused;
    pause();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted && resumeOnReturn) start();
  });
  start();
})();
