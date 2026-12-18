// Adapted from ocavue/astro-theme-toggle v0.7.0, lib/handle-toggle-click.ts.
// MIT license: see licenses/astro-theme-toggle-MIT.txt.
let activeTransition: ViewTransition | undefined;

export async function animateThemeChange(update: () => void, x: number, y: number) {
  activeTransition?.skipTransition();
  // Preserve the original immediate fallback and respect reduced motion.
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update();
    return;
  }

  const style = document.createElement('style');
  style.textContent = '::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }';
  document.head.appendChild(style);

  try {
    const transition = document.startViewTransition(update);
    activeTransition = transition;
    try {
      await transition.ready;

      const gradientOffset = 0.7;
      const maskSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><defs><radialGradient id="toggle-theme-gradient"><stop offset="${gradientOffset}"/><stop offset="1" stop-opacity="0"/></radialGradient></defs><circle cx="4" cy="4" r="4" fill="url(#toggle-theme-gradient)"/></svg>`;
      const maskUrl = `data:image/svg+xml;base64,${window.btoa(maskSvg)}`;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const maxRadius = Math.ceil(
        Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) / gradientOffset,
      );

      document.documentElement.animate(
        {
          maskImage: [`url('${maskUrl}')`, `url('${maskUrl}')`],
          maskRepeat: ['no-repeat', 'no-repeat'],
          maskPosition: [`${x}px ${y}px`, `${x - maxRadius}px ${y - maxRadius}px`],
          maskSize: ['0', `${2 * maxRadius}px`],
        },
        {
          duration: 500,
          easing: 'ease-in',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    } catch {
      transition.skipTransition();
    }
    await transition.finished;
    if (activeTransition === transition) activeTransition = undefined;
  } finally {
    style.remove();
  }
}
