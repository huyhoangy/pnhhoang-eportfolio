(() => {
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.site-nav');

  function setMenu(open) {
    if (!menu || !navigation) return;
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? menu.dataset.closeLabel : menu.dataset.openLabel);
    navigation.classList.toggle('is-open', open);
  }

  if (menu && navigation) {
    menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menu.focus();
      }
    });
    document.addEventListener('click', (event) => {
      if (!menu.contains(event.target) && !navigation.contains(event.target)) setMenu(false);
    });
    matchMedia('(min-width: 981px)').addEventListener('change', () => setMenu(false));
  }

  const progress = document.querySelector('.reading-progress > div');
  const navEntries = [...document.querySelectorAll('.site-nav [data-section]')]
    .map(link => ({ link, section: document.getElementById(link.dataset.section) }))
    .filter(entry => entry.section);

  let scheduled = false;
  function updateProgress() {
    scheduled = false;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${scrollable > 0 ? Math.min(100, Math.max(0, window.scrollY / scrollable * 100)) : 0}%`;
    if (!navEntries.length) return;

    const cutoff = (document.querySelector('.site-header')?.offsetHeight || 76) + 75;
    let current = navEntries[0];
    let currentTop = -Infinity;
    const hash = window.location.hash.slice(1);
    for (const entry of navEntries) {
      const top = entry.section.getBoundingClientRect().top;
      if (top <= cutoff && (top > currentTop + 5 || (Math.abs(top - currentTop) <= 5 && entry.section.id === hash))) {
        current = entry;
        currentTop = top;
      }
    }

    for (const entry of navEntries) {
      const active = entry === current;
      entry.link.classList.toggle('is-current', active);
      if (active) entry.link.setAttribute('aria-current', 'location');
      else entry.link.removeAttribute('aria-current');
    }
  }

  function requestProgressUpdate() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateProgress);
    }
  }

  window.addEventListener('scroll', requestProgressUpdate, { passive: true });
  window.addEventListener('resize', requestProgressUpdate);
  window.addEventListener('hashchange', requestProgressUpdate);
  updateProgress();

  async function copyText(text) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Clipboard permission varies across HTTP previews and embedded browsers.
      }
    }

    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.append(field);
    field.select();
    let success = false;
    try { success = document.execCommand('copy'); }
    catch { /* The browser may block both clipboard methods. */ }
    field.remove();
    return success;
  }

  for (const button of document.querySelectorAll('.copy-button')) {
    const label = button.querySelector('span');
    const originalText = label.textContent;
    let resetTimer;
    button.addEventListener('click', async () => {
      const success = await copyText(button.dataset.copy);
      const message = success ? button.dataset.copied : button.dataset.copy;
      label.textContent = message;
      const status = document.getElementById('copy-status');
      if (status) status.textContent = message;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => { label.textContent = originalText; }, 2600);
    });
  }

  for (const card of document.querySelectorAll('.spotlight-card')) {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  }

  // Interactive chessboard on hero
  const board = document.querySelector('.chess-board');
  const statusText = document.getElementById('chess-status-text');
  const moveTag = document.querySelector('.chess-move-tag');
  const jumpLink = document.getElementById('chess-jump-link');
  if (board && statusText && moveTag && jumpLink) {
    let selectedSquare = null;
    let moveCount = 1;

    board.addEventListener('click', (event) => {
      const square = event.target.closest('.chess-sq');
      if (!square) return;
      const piece = square.querySelector('.chess-piece');
      const coord = square.dataset.coord;

      if (selectedSquare && selectedSquare !== square) {
        const movingPiece = selectedSquare.querySelector('.chess-piece');
        const isCapture = Boolean(piece);
        if (movingPiece) {
          if (piece) piece.remove();
          square.append(movingPiece);
          const glyph = movingPiece.dataset.piece || '';
          const note = movingPiece.dataset.note || '';
          const target = movingPiece.dataset.target || '#projects';
          moveCount += 1;
          moveTag.textContent = `${moveCount}. ${isCapture ? 'x' : ''}${coord}`;
          statusText.textContent = `${glyph} ${coord} · ${note}`;
          jumpLink.setAttribute('href', target);
          board.querySelectorAll('.is-last-move').forEach(el => el.classList.remove('is-last-move'));
          selectedSquare.classList.add('is-last-move');
          square.classList.add('is-last-move');
          selectedSquare.classList.remove('is-selected');
          selectedSquare = null;
          return;
        }
      }

      if (selectedSquare === square) {
        square.classList.remove('is-selected');
        selectedSquare = null;
        return;
      }

      if (piece) {
        if (selectedSquare) selectedSquare.classList.remove('is-selected');
        selectedSquare = square;
        square.classList.add('is-selected');
        moveTag.textContent = `${piece.dataset.piece} ${coord}`;
        statusText.textContent = piece.dataset.note || '';
        jumpLink.setAttribute('href', piece.dataset.target || '#projects');
      }
    });
  }
})();
