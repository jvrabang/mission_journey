(() => {
  const player = document.getElementById('landing-music');
  const button = document.querySelector('[data-landing-music-toggle]');
  const label = button.querySelector('[data-music-label]');
  const status = document.getElementById('landing-music-status');

  function syncButton() {
    const playing = !player.paused && !player.ended;
    label.textContent = playing ? 'Pause' : 'Play';
    button.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
    button.toggleAttribute('data-playing', playing);
  }

  player.addEventListener('play', syncButton);
  player.addEventListener('pause', syncButton);
  player.addEventListener('ended', syncButton);
  syncButton();

  button.addEventListener('click', async () => {
    status.hidden = true;
    if (!player.paused && !player.ended) {
      player.pause();
      return;
    }
    try {
      await player.play();
    } catch (error) {
      if (error.name === 'AbortError') return;
      status.textContent = 'Music is unavailable right now.';
      status.hidden = false;
      syncButton();
    }
  });
})();
