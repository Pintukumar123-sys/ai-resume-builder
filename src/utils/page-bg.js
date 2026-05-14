/* ============================================
   Shared Page Background Component
   ============================================ */

/**
 * Generate the animated background HTML for inner pages.
 * Returns an HTML string to insert at the top of each page.
 */
export function renderPageBackground() {
  // Generate 8 random floating dots
  const dots = Array.from({ length: 8 }, (_, i) => {
    const left = Math.random() * 100;
    const size = Math.random() * 3 + 2;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 8;
    const hue = Math.random() > 0.5 ? 230 : 270;
    const opacity = Math.random() * 0.2 + 0.1;
    return `<div class="page-bg-dot" style="
      left:${left}%;
      width:${size}px;
      height:${size}px;
      bottom:-5px;
      background:hsla(${hue},90%,70%,${opacity});
      box-shadow:0 0 ${size*3}px hsla(${hue},90%,60%,${opacity*0.5});
      animation-duration:${duration}s;
      animation-delay:${delay}s;
    "></div>`;
  }).join('');

  return `
    <div class="page-bg">
      <div class="page-bg-orb page-bg-orb-1"></div>
      <div class="page-bg-orb page-bg-orb-2"></div>
      <div class="page-bg-orb page-bg-orb-3"></div>
      <div class="page-bg-grid"></div>
      <div class="page-bg-accent page-bg-accent-tl"></div>
      <div class="page-bg-accent page-bg-accent-br"></div>
      ${dots}
    </div>
  `;
}
