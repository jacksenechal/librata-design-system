// Icon.jsx — inline SVG icon set for Librata.
//
// Why inline? Phosphor's CDN-loaded icon font has been flaky in some
// rendering environments — the pseudo-element `content` rules don't
// reliably apply. Inline SVG with the same thin-line visual language
// is more robust and self-contained.
//
// Visual rules: 24×24 viewBox, stroke-width 1, stroke="currentColor",
// fill="none", round joins/caps. Matches Phosphor Thin's weight.
//
// Usage:  <Icon name="list" size={24} />

const ICON_PATHS = {
  // 3 horizontal hairlines — menu
  list: (
    <g strokeLinecap="round">
      <line x1="4" y1="7"  x2="20" y2="7"/>
      <line x1="4" y1="12" x2="20" y2="12"/>
      <line x1="4" y1="17" x2="20" y2="17"/>
    </g>
  ),
  // Counter-clockwise arrow (undo)
  'arrow-counter-clockwise': (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M 5 12 A 7 7 0 1 0 8.5 6.1"/>
      <polyline points="3.5 4 5 8 9 7"/>
    </g>
  ),
  // Clockwise arrow (redo / new deal)
  'arrow-clockwise': (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M 19 12 A 7 7 0 1 1 15.5 6.1"/>
      <polyline points="20.5 4 19 8 15 7"/>
    </g>
  ),
  // Lightbulb
  lightbulb: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M 8.5 16.5 C 7 15.2 6 13.3 6 11 a 6 6 0 1 1 12 0 c 0 2.3 -1 4.2 -2.5 5.5 v 1.5 a 1 1 0 0 1 -1 1 h -3 a 1 1 0 0 1 -1 -1 z"/>
      <line x1="10" y1="22" x2="14" y2="22"/>
    </g>
  ),
  // Pause
  pause: (
    <g strokeLinecap="round">
      <line x1="9"  y1="5" x2="9"  y2="19"/>
      <line x1="15" y1="5" x2="15" y2="19"/>
    </g>
  ),
  // Play triangle
  play: (
    <g strokeLinejoin="round">
      <path d="M 7 5 L 19 12 L 7 19 Z"/>
    </g>
  ),
  // Trophy
  trophy: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M 7 4 L 17 4 L 17 9 a 5 5 0 0 1 -10 0 Z"/>
      <path d="M 7 6 H 4 V 8 A 3 3 0 0 0 7 11"/>
      <path d="M 17 6 H 20 V 8 A 3 3 0 0 1 17 11"/>
      <line x1="12" y1="14" x2="12" y2="18"/>
      <line x1="8" y1="20" x2="16" y2="20"/>
    </g>
  ),
  // Six-tooth gear
  'gear-six': (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M 12 2.6 L 13.4 5.4 L 16.5 5 L 17.4 7.9 L 20 9.6 L 19.2 12.6 L 20.6 15.3 L 18.2 17.4 L 17.4 20.4 L 14.5 20.2 L 12.4 22.4 L 9.9 21 L 7 21.1 L 5.7 18.4 L 3.4 16.6 L 4.4 13.8 L 3.6 10.9 L 5.9 8.9 L 6.7 6 L 9.6 6.1 Z"/>
      <circle cx="12" cy="12" r="3.2"/>
    </g>
  ),
  // Info — circle with i
  info: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9"/>
      <line x1="12" y1="11" x2="12" y2="17"/>
      <circle cx="12" cy="8" r="0.8" fill="currentColor"/>
    </g>
  ),
  // X close
  x: (
    <g strokeLinecap="round">
      <line x1="6" y1="6" x2="18" y2="18"/>
      <line x1="18" y1="6" x2="6" y2="18"/>
    </g>
  ),
  // Mountains — twin peaks with snow tips
  mountains: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M 2 19 L 8 9 L 12 14 L 16 7 L 22 19 Z"/>
      <path d="M 8 9 L 9.2 10.5"/>
      <path d="M 16 7 L 17.3 8.6"/>
      <circle cx="6" cy="6" r="0.8" fill="currentColor"/>
    </g>
  ),
  // Sparkle — 4-point star
  sparkle: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M 12 3 L 13.3 10.7 L 21 12 L 13.3 13.3 L 12 21 L 10.7 13.3 L 3 12 L 10.7 10.7 Z"/>
    </g>
  ),
};

function Icon({ name, size = 24, style = {}, ...rest }) {
  const path = ICON_PATHS[name];
  if (!path) {
    // eslint-disable-next-line no-console
    console.warn('[Icon] unknown name:', name);
    return null;
  }
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1"
      style={{ display: 'inline-block', verticalAlign: 'middle', ...style }}
      {...rest}
    >
      {path}
    </svg>
  );
}

Object.assign(window, { Icon, ICON_PATHS });
