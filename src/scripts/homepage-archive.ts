export function initHomepageArchive() {
  const candidateRail = document.querySelector<HTMLElement>('#mwe-archive');
  const wrap = document.querySelector<HTMLElement>('.mwe-controls');
  const candidatePlayback = wrap?.querySelector<HTMLButtonElement>('[data-playback]');
  if (!candidateRail || !wrap || !candidatePlayback || candidateRail.children.length < 2) return;
  const rail = candidateRail;
  const playback = candidatePlayback;
  const cards = [...rail.children];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = motion.matches, hovered = false, visible = !('IntersectionObserver' in window), timer: number | undefined;
  let start = Math.floor(Math.random() * cards.length);
  try {
    const prior = Number.parseInt(sessionStorage.getItem('mwe-archive-start') ?? '', 10);
    if (start === prior) start = (start + 1) % cards.length;
    sessionStorage.setItem('mwe-archive-start', String(start));
  } catch {}
  if (start) {
    rail.append(...cards.slice(0, start));
    rail.scrollLeft = 0;
  }
  wrap.hidden = false;
  function showPlayback() {
    playback.textContent = paused ? 'Play' : 'Pause';
    playback.setAttribute('aria-label', paused ? 'Start automatic rotation' : 'Pause automatic rotation');
  }
  function move(dir: number) {
    const rect = rail.getBoundingClientRect();
    const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
    if (!max) return;
    const x = rail.scrollLeft;
    const points = [...new Set([...rail.children].map(card =>
      Math.max(0, Math.min(max, Math.round(card.getBoundingClientRect().left - rect.left + x)))))];
    const next = dir > 0 ? (points.find(left => left > x + rect.width / 2 + 2) ?? (x < max - 4 ? max : 0))
      : (points.slice().reverse().find(left => left < x - rect.width / 2 - 2) ?? (x > 4 ? 0 : max));
    rail.scrollTo({left:next, behavior:motion.matches ? 'instant' : 'smooth'});
  }
  function schedule() {
    clearTimeout(timer);
    if (paused || hovered || !visible || document.hidden) return;
    timer = window.setTimeout(() => {move(1); schedule();}, 7500);
  }
  playback.addEventListener('click', () => {paused = !paused; showPlayback(); schedule();});
  for (const button of wrap.querySelectorAll<HTMLButtonElement>('[data-dir]')) button.addEventListener('click', () => {move(Number(button.dataset.dir)); schedule();});
  rail.addEventListener('keydown', e => {
    if (e.target !== rail || !['ArrowRight','ArrowLeft'].includes(e.key)) return;
    e.preventDefault(); move(e.key === 'ArrowRight' ? 1 : -1); schedule();
  });
  rail.addEventListener('mouseenter', () => {hovered = true; schedule();});
  rail.addEventListener('mouseleave', () => {hovered = false; schedule();});
  function pauseOnKeyboardFocus(event: FocusEvent) {
    // Mouse clicks must not change the playback state before their click handler.
    if (!(event.target instanceof Element) || !event.target.matches(':focus-visible')) return;
    paused = true;
    showPlayback();
    schedule();
  }
  rail.addEventListener('focusin', pauseOnKeyboardFocus);
  wrap.addEventListener('focusin', pauseOnKeyboardFocus);
  rail.addEventListener('scroll', schedule, {passive:true});
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => {if (motion.matches) paused = true; showPlayback(); schedule();});
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => {
    visible = entries[0]?.isIntersecting ?? false; schedule();
  }, {threshold:.5}).observe(rail);
  showPlayback(); schedule();
}
