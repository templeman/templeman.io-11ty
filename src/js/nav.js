/**
 * Hide the nav bar on downward scroll, reveal it on upward scroll.
 *
 * Replaces headroom.js (and the jQuery it was loaded alongside). The class
 * contract is unchanged, so the existing CSS transforms still apply:
 *   .headroom--pinned    -> translateY(0)
 *   .headroom--unpinned  -> translateY(-100%)
 */
const nav = document.querySelector(".headroom");

if (nav) {
  const OFFSET = 100; // stay put until scrolled past the masthead
  const TOLERANCE = 5; // ignore sub-pixel and rubber-band jitter

  let lastY = window.scrollY;
  let ticking = false;

  function update() {
    const y = Math.max(window.scrollY, 0);
    const delta = y - lastY;

    if (Math.abs(delta) > TOLERANCE) {
      const scrollingDown = delta > 0;

      nav.classList.toggle("headroom--unpinned", scrollingDown && y > OFFSET);
      nav.classList.toggle("headroom--pinned", !scrollingDown || y <= OFFSET);

      lastY = y;
    }

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
}
